import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Globe,
  RotateCcw,
  ScanLine,
  ShieldCheck,
  X,
} from 'lucide-react';
import { INSTITUTION } from '../data/academyData';
import {
  buildShortValidationUrl,
  CERTIFICATES,
  findCertificateByCode,
  isHolderPortfolioCode,
  PUBLIC_SITE_URL,
  QR_ENTRIES,
  type CertificateRecord,
  type QrEntry,
} from '../data/certificates';
import { DiamondRule } from './Ornaments';

interface QrCodesPanelProps {
  onBackHome: () => void;
  onOpenVerification: (queryCode: string) => void;
}

type QrMode = 'short-url' | 'code-only';

interface GeneratedQr {
  dataUrl: string;
  svgString: string;
  payload: string;
  version: number;
}

const SimulatedCertTable: React.FC<{ cert: CertificateRecord }> = ({ cert }) => (
  <div className="bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] overflow-hidden">
    <div className="bg-[#051933] text-[#FAF9F6] px-5 py-5 border-b border-[#B88728]/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="flex items-start gap-3">
        <ShieldCheck className="w-7 h-7 text-[#D9B566] shrink-0 mt-0.5" />
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#D9B566]">
            VERIFICAÇÃO DE CERTIFICADO
          </p>
          <h4 className="font-serif text-[1.65rem] leading-tight font-semibold text-[#FFFFFF]">
            CERTIFICADO VALIDADO
          </h4>
        </div>
      </div>
      <span className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1.5 border border-[#D9B566]/70 rounded-[4px] bg-[#0C2649] text-[#F5E6BF] text-[12.5px] font-semibold whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 text-[#D9B566]" />
        {cert.status}
      </span>
    </div>

    <div className="p-5 sm:p-6 space-y-5">
      <p className="text-[14px] text-[#374252]">
        Este certificado consta na base de dados oficial da instituição emissora.
      </p>

      <div>
        <h5 className="font-serif text-[1.25rem] font-semibold text-[#051933] mb-2">
          Dados do titular
        </h5>
        <div className="border border-[#DDD6C9] rounded-[4px] overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-[#F6F3EC] border-b border-[#DDD6C9] text-[11.5px] font-semibold uppercase tracking-[0.05em] text-[#525D6D]">
                <th className="py-2.5 px-3.5 w-[42%]">Campo</th>
                <th className="py-2.5 px-3.5">Informação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE5DC]">
              <tr>
                <td className="py-2.5 px-3.5 text-[#525D6D]">Nome completo</td>
                <td className="py-2.5 px-3.5 font-semibold text-[#051933]">{cert.holderName}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3.5 text-[#525D6D]">Código do certificado</td>
                <td className="py-2.5 px-3.5 font-semibold text-[#8C6416] tabular-nums">{cert.code}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3.5 text-[#525D6D]">Curso</td>
                <td className="py-2.5 px-3.5 font-semibold text-[#051933]">{cert.course}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3.5 text-[#525D6D]">Carga horária</td>
                <td className="py-2.5 px-3.5 text-[#17202D] tabular-nums">{cert.workload}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3.5 text-[#525D6D]">Data de início</td>
                <td className="py-2.5 px-3.5 text-[#17202D] tabular-nums">{cert.startDate}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3.5 text-[#525D6D]">Data de conclusão</td>
                <td className="py-2.5 px-3.5 text-[#17202D] tabular-nums">{cert.endDate}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3.5 text-[#525D6D]">Data de emissão</td>
                <td className="py-2.5 px-3.5 text-[#17202D] tabular-nums">{cert.issueDate}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h5 className="font-serif text-[1.25rem] font-semibold text-[#051933] mb-2">
          Instituição emissora
        </h5>
        <div className="border border-[#DDD6C9] rounded-[4px] overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-[#F6F3EC] border-b border-[#DDD6C9] text-[11.5px] font-semibold uppercase tracking-[0.05em] text-[#525D6D]">
                <th className="py-2.5 px-3.5 w-[42%]">Campo</th>
                <th className="py-2.5 px-3.5">Informação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE5DC]">
              <tr>
                <td className="py-2.5 px-3.5 text-[#525D6D]">Instituição</td>
                <td className="py-2.5 px-3.5 font-semibold text-[#051933]">{cert.institution.name}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3.5 text-[#525D6D]">Localização</td>
                <td className="py-2.5 px-3.5 text-[#17202D]">{cert.institution.location}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3.5 text-[#525D6D]">Contacto</td>
                <td className="py-2.5 px-3.5 text-[#17202D] tabular-nums">{cert.institution.contact}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3.5 text-[#525D6D]">E-mail</td>
                <td className="py-2.5 px-3.5 text-[#17202D] break-all">{cert.institution.email}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);

export const QrCodesPanel: React.FC<QrCodesPanelProps> = ({
  onBackHome,
  onOpenVerification,
}) => {
  const defaultOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'https://academiaateneu.mz';

  const [mode, setMode] = useState<QrMode>('short-url');
  const [baseUrl, setBaseUrl] = useState<string>(PUBLIC_SITE_URL);
  const [generated, setGenerated] = useState<Record<string, GeneratedQr>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [simulatedEntry, setSimulatedEntry] = useState<QrEntry | null>(null);

  useEffect(() => {
    let active = true;

    async function buildAll() {
      try {
        setErrorMsg(null);
        const next: Record<string, GeneratedQr> = {};

        for (const entry of QR_ENTRIES) {
          const payload =
            mode === 'code-only'
              ? entry.code
              : buildShortValidationUrl(baseUrl || PUBLIC_SITE_URL, entry.shortKey);

          // Low error correction ('L') + short payload produces large, bold, easy-to-scan squares
          const qrMatrix = QRCode.create(payload, { errorCorrectionLevel: 'L' });
          const dataUrl = await QRCode.toDataURL(payload, {
            width: 1024,
            margin: 3,
            errorCorrectionLevel: 'L',
            color: {
              dark: '#051933',
              light: '#FFFFFF',
            },
          });
          const svgString = await QRCode.toString(payload, {
            type: 'svg',
            margin: 3,
            errorCorrectionLevel: 'L',
            color: {
              dark: '#051933',
              light: '#FFFFFF',
            },
          });

          next[entry.id] = {
            dataUrl,
            svgString,
            payload,
            version: qrMatrix.version,
          };
        }

        if (active) setGenerated(next);
      } catch {
        if (active) {
          setErrorMsg('Não foi possível gerar os códigos QR para este conteúdo.');
        }
      }
    }

    buildAll();
    return () => {
      active = false;
    };
  }, [mode, baseUrl, defaultOrigin]);

  useEffect(() => {
    if (!simulatedEntry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSimulatedEntry(null);
    };
    const orig = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = orig;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [simulatedEntry]);

  const handleDownloadPng = (entryId: string, code: string) => {
    const item = generated[entryId];
    if (!item) return;
    const link = document.createElement('a');
    link.href = item.dataUrl;
    link.download = `QR-Simples-${code.replace(/\s+/g, '-')}.png`;
    link.click();
  };

  const handleDownloadSvg = (entryId: string, code: string) => {
    const item = generated[entryId];
    if (!item) return;
    const blob = new Blob([item.svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `QR-Simples-${code.replace(/\s+/g, '-')}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyPayload = async (entryId: string, payload: string) => {
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedId(entryId);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === entryId ? null : curr));
      }, 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const simulatedIsPortfolio = simulatedEntry
    ? isHolderPortfolioCode(simulatedEntry.shortKey) ||
      isHolderPortfolioCode(simulatedEntry.queryCode)
    : false;
  const simulatedSingleCert =
    simulatedEntry && !simulatedIsPortfolio
      ? findCertificateByCode(simulatedEntry.queryCode)
      : null;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#17202D] flex flex-col">
      <header className="bg-[#FFFFFF] border-b border-[#DDD6C9]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#374252] hover:text-[#051933] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao site
          </button>
          <p className="font-serif text-[1.3rem] font-semibold text-[#051933] whitespace-nowrap">
            {INSTITUTION.shortName}
          </p>
          <span className="w-[96px]" aria-hidden="true" />
        </div>
      </header>

      <main className="flex-1 max-w-[1160px] w-full mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="max-w-3xl">
          <p className="ateneu-rule-left text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#8C6416]">
            Certificação Institucional
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,3rem)] leading-[1.1] font-semibold text-[#051933]">
            Códigos QR
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#4C5766]">
            Códigos QR em <strong>baixa densidade</strong> (nível L e identificador curto)
            para leitura rápida e descarregamento em PNG ou SVG. Clique em{' '}
            <strong>Simular leitura no site</strong> para validar o certificado.
          </p>
        </div>

        {/* Controls: QR Mode & Short Base Domain */}
        <div className="mt-8 bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[13px] font-semibold text-[#051933]">
                Formato do código QR
              </p>
              <p className="text-[13px] text-[#525D6D]">
                O modo <strong>Apenas código</strong> tem o mínimo absoluto de pontos (ideal para leitura rápida).
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 bg-[#EFECE4] border border-[#DDD6C9] rounded-[6px] w-fit">
              <button
                type="button"
                onClick={() => setMode('short-url')}
                className={`px-3.5 py-2 text-[13px] font-medium rounded-[4px] transition-colors whitespace-nowrap ${
                  mode === 'short-url'
                    ? 'bg-[#051933] text-[#FAF9F6]'
                    : 'text-[#374252] hover:text-[#051933]'
                }`}
              >
                Link curto (?v=1)
              </button>
              <button
                type="button"
                onClick={() => setMode('code-only')}
                className={`px-3.5 py-2 text-[13px] font-medium rounded-[4px] transition-colors whitespace-nowrap ${
                  mode === 'code-only'
                    ? 'bg-[#051933] text-[#FAF9F6]'
                    : 'text-[#374252] hover:text-[#051933]'
                }`}
              >
                Apenas código
              </button>
            </div>
          </div>

          {mode === 'short-url' && (
            <div className="pt-4 border-t border-[#EAE5DC]">
              <label
                htmlFor="qr-base-url"
                className="flex items-center gap-2 text-[13px] font-semibold text-[#051933]"
              >
                <Globe className="w-4 h-4 text-[#8C6416]" />
                Domínio curto gravado nos QR Codes
              </label>
              <p className="mt-1 text-[13px] text-[#525D6D]">
                Quanto mais curto for o endereço (ex.: <span className="font-medium text-[#051933]">https://ateneu.mz</span> ou o link da Vercel), menos pontos terá o QR Code.
              </p>
              <div className="mt-3 flex flex-col sm:flex-row gap-3">
                <input
                  id="qr-base-url"
                  type="url"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  placeholder="https://academia-ateneu.vercel.app"
                  className="flex-1 bg-[#FAF9F6] border border-[#CFC7B7] focus:border-[#051933] rounded-[4px] px-3.5 py-2.5 text-[14px] text-[#17202D] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setBaseUrl(defaultOrigin)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-medium text-[#051933] border border-[#DDD6C9] hover:border-[#051933] rounded-[4px] transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Usar endereço actual
                </button>
              </div>
            </div>
          )}

          {errorMsg && <p className="text-[13px] text-[#9A2C2C]">{errorMsg}</p>}
        </div>

        {/* 3 Clean Low-Density QR Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {QR_ENTRIES.map((entry) => {
            const item = generated[entry.id];
            return (
              <article
                key={entry.id}
                className="flex flex-col bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] p-6"
              >
                <div className="flex items-center justify-between gap-2 text-[12px] text-[#525D6D]">
                  <span className="font-semibold text-[#8C6416] tabular-nums">
                    QR {entry.index}
                  </span>
                  <span className="tabular-nums font-medium text-[#051933]">
                    {entry.code}
                    {item ? ` · v${item.version}` : ''}
                  </span>
                </div>

                <h2 className="mt-2 font-serif text-[1.55rem] leading-tight font-semibold text-[#051933]">
                  {entry.title}
                </h2>
                <p className="mt-1 text-[13.5px] text-[#525D6D] tabular-nums">
                  {entry.period}
                </p>

                {/* Clicking the QR simulates scanning inside the website */}
                <button
                  type="button"
                  onClick={() => setSimulatedEntry(entry)}
                  title="Clique para simular a leitura deste QR dentro do site"
                  className="group relative mt-5 p-4 bg-[#FFFFFF] border border-[#DDD6C9] hover:border-[#B88728] rounded-[6px] flex items-center justify-center aspect-square transition-colors"
                >
                  {item ? (
                    <img
                      src={item.dataUrl}
                      alt={`Código QR simples para validar ${entry.title} (${entry.code})`}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <span className="text-[13px] text-[#525D6D]">A gerar código QR...</span>
                  )}
                  <span className="sr-only">Simular leitura de {entry.title}</span>
                </button>

                <p className="mt-4 text-[13.5px] leading-relaxed text-[#4C5766]">
                  {entry.note}
                </p>

                {item && (
                  <p
                    className="mt-3 px-2.5 py-2 bg-[#F6F3EC] border border-[#E5DFD2] rounded-[4px] text-[11.5px] text-[#525D6D] break-all tabular-nums"
                    title={item.payload}
                  >
                    {item.payload}
                  </p>
                )}

                <div className="mt-5 pt-4 border-t border-[#EAE5DC] space-y-2.5 mt-auto">
                  <button
                    type="button"
                    onClick={() => setSimulatedEntry(entry)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-semibold text-[#FAF9F6] bg-[#051933] hover:bg-[#0C2649] rounded-[4px] transition-colors whitespace-nowrap"
                  >
                    <ScanLine className="w-4 h-4" />
                    Simular leitura no site
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      disabled={!item}
                      onClick={() => handleDownloadPng(entry.id, entry.code)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[12.5px] font-semibold text-[#051933] border border-[#051933] hover:bg-[#F2EFE8] disabled:opacity-50 rounded-[4px] transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      PNG
                    </button>
                    <button
                      type="button"
                      disabled={!item}
                      onClick={() => handleDownloadSvg(entry.id, entry.code)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[12.5px] font-semibold text-[#051933] border border-[#051933] hover:bg-[#F2EFE8] disabled:opacity-50 rounded-[4px] transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      SVG
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={!item}
                    onClick={() => item && handleCopyPayload(entry.id, item.payload)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[12.5px] font-medium text-[#374252] bg-[#F2EFE8] hover:bg-[#E7E2D7] rounded-[4px] transition-colors whitespace-nowrap"
                  >
                    {copiedId === entry.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#8C6416]" />
                        Conteúdo copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar conteúdo do QR
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <DiamondRule className="mt-14 mb-6" />
        <p className="text-[13.5px] text-[#525D6D] text-center max-w-2xl mx-auto">
          Pode clicar directamente em qualquer código QR acima ou no botão{' '}
          <strong>Simular leitura no site</strong> para apresentar imediatamente o certificado
          validado sem sair desta página.
        </p>
      </main>

      {/* In-Website Simulated Validation Modal */}
      {simulatedEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Validação simulada — ${simulatedEntry.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#051933]/75 backdrop-blur-[2px]"
          onClick={() => setSimulatedEntry(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF9F6] border border-[#DDD6C9] rounded-[6px] shadow-2xl p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSimulatedEntry(null)}
              aria-label="Fechar simulação"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-[4px] text-[#374252] hover:text-[#051933] hover:bg-[#EAE5DC] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-10 mb-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#8C6416]">
                Leitura simulada · {simulatedEntry.code}
              </p>
              <h3 className="font-serif text-[1.6rem] font-semibold text-[#051933]">
                Resultado da verificação
              </h3>
            </div>

            {simulatedIsPortfolio ? (
              <div className="space-y-6">
                {CERTIFICATES.map((cert) => (
                  <SimulatedCertTable key={cert.id} cert={cert} />
                ))}
              </div>
            ) : simulatedSingleCert ? (
              <SimulatedCertTable cert={simulatedSingleCert} />
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#DDD6C9]">
              <button
                type="button"
                onClick={() => {
                  const target = simulatedEntry.shortKey;
                  setSimulatedEntry(null);
                  onOpenVerification(target);
                }}
                className="text-[13.5px] font-semibold text-[#051933] hover:text-[#8C6416] underline decoration-[#B88728]/70 underline-offset-4 transition-colors"
              >
                Abrir em página inteira (para imprimir)
              </button>
              <button
                type="button"
                onClick={() => setSimulatedEntry(null)}
                className="px-5 py-2 text-[13.5px] font-semibold text-[#FAF9F6] bg-[#051933] hover:bg-[#0C2649] rounded-[4px] transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
