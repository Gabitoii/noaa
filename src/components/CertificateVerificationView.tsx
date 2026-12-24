import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Printer,
  Search,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { INSTITUTION } from '../data/academyData';
import {
  CERTIFICATES,
  findCertificateByCode,
  HOLDER_PORTFOLIO_CODE,
  isHolderPortfolioCode,
  type CertificateRecord,
} from '../data/certificates';
import { DiamondRule } from './Ornaments';

interface CertificateVerificationViewProps {
  code: string;
  onNavigateCode: (newCode: string) => void;
  onBackHome: () => void;
}

const VerificationTableCard: React.FC<{ cert: CertificateRecord }> = ({ cert }) => (
  <article className="bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] overflow-hidden">
    {/* Authenticity Header Band */}
    <div className="bg-[#051933] text-[#FAF9F6] px-6 py-6 sm:px-8 sm:py-7 border-b border-[#B88728]/60">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <ShieldCheck className="w-8 h-8 text-[#D9B566] shrink-0 mt-0.5" />
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.09em] text-[#D9B566]">
              VERIFICAÇÃO DE CERTIFICADO
            </p>
            <h2 className="mt-1 font-serif text-[1.95rem] sm:text-[2.25rem] leading-[1.1] font-semibold text-[#FFFFFF]">
              CERTIFICADO VALIDADO
            </h2>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 self-start sm:self-center px-3.5 py-2 border border-[#D9B566]/70 rounded-[4px] bg-[#0C2649] text-[#F5E6BF] text-[13px] font-semibold whitespace-nowrap">
          <CheckCircle2 className="w-4 h-4 text-[#D9B566]" />
          <span>{cert.status}</span>
        </div>
      </div>
      <p className="mt-4 text-[14.5px] leading-relaxed text-[#D7DFEA]">
        Este certificado consta na base de dados oficial da instituição emissora.
      </p>
    </div>

    <div className="p-6 sm:p-8 space-y-8">
      {/* Dados do titular */}
      <div>
        <h3 className="font-serif text-[1.45rem] font-semibold text-[#051933] mb-3">
          Dados do titular
        </h3>
        <div className="border border-[#DDD6C9] rounded-[4px] overflow-x-auto">
          <table className="w-full text-left border-collapse text-[14.5px]">
            <thead>
              <tr className="bg-[#F6F3EC] border-b border-[#DDD6C9] text-[12px] font-semibold uppercase tracking-[0.05em] text-[#525D6D]">
                <th className="py-3 px-4 w-[42%] sm:w-[38%]">Campo</th>
                <th className="py-3 px-4">Informação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE5DC]">
              <tr>
                <td className="py-3 px-4 font-medium text-[#525D6D]">Nome completo</td>
                <td className="py-3 px-4 font-semibold text-[#051933]">{cert.holderName}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[#525D6D]">
                  Código do certificado
                </td>
                <td className="py-3 px-4 font-semibold text-[#8C6416] tabular-nums">
                  {cert.code}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[#525D6D]">Curso</td>
                <td className="py-3 px-4 font-semibold text-[#051933]">{cert.course}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[#525D6D]">Carga horária</td>
                <td className="py-3 px-4 text-[#17202D] tabular-nums">{cert.workload}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[#525D6D]">Data de início</td>
                <td className="py-3 px-4 text-[#17202D] tabular-nums">{cert.startDate}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[#525D6D]">Data de conclusão</td>
                <td className="py-3 px-4 text-[#17202D] tabular-nums">{cert.endDate}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[#525D6D]">Data de emissão</td>
                <td className="py-3 px-4 text-[#17202D] tabular-nums">{cert.issueDate}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Instituição emissora */}
      <div>
        <h3 className="font-serif text-[1.45rem] font-semibold text-[#051933] mb-3">
          Instituição emissora
        </h3>
        <div className="border border-[#DDD6C9] rounded-[4px] overflow-x-auto">
          <table className="w-full text-left border-collapse text-[14.5px]">
            <thead>
              <tr className="bg-[#F6F3EC] border-b border-[#DDD6C9] text-[12px] font-semibold uppercase tracking-[0.05em] text-[#525D6D]">
                <th className="py-3 px-4 w-[42%] sm:w-[38%]">Campo</th>
                <th className="py-3 px-4">Informação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE5DC]">
              <tr>
                <td className="py-3 px-4 font-medium text-[#525D6D]">Instituição</td>
                <td className="py-3 px-4 font-semibold text-[#051933]">
                  {cert.institution.name}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[#525D6D]">Localização</td>
                <td className="py-3 px-4 text-[#17202D]">{cert.institution.location}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[#525D6D]">Contacto</td>
                <td className="py-3 px-4 text-[#17202D] tabular-nums">
                  <a
                    href={INSTITUTION.phoneHref}
                    className="hover:text-[#8C6416] transition-colors"
                  >
                    {cert.institution.contact}
                  </a>
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[#525D6D]">E-mail</td>
                <td className="py-3 px-4 text-[#17202D] break-all">
                  <a
                    href={INSTITUTION.emailHref}
                    className="hover:text-[#8C6416] transition-colors"
                  >
                    {cert.institution.email}
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </article>
);

export const CertificateVerificationView: React.FC<CertificateVerificationViewProps> = ({
  code,
  onNavigateCode,
  onBackHome,
}) => {
  const [inputCode, setInputCode] = useState(
    code === 'consulta' || !code ? '' : code
  );
  const [logoError, setLogoError] = useState(false);

  const isBlankLookup = !code || code === 'consulta';
  const isPortfolio = !isBlankLookup && isHolderPortfolioCode(code);
  const singleCertificate =
    !isBlankLookup && !isPortfolio ? findCertificateByCode(code) : null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputCode.trim();
    if (!cleaned) return;
    onNavigateCode(cleaned);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#17202D] flex flex-col">
      {/* Top Institutional Bar (hidden in print clutter) */}
      <header className="bg-[#FFFFFF] border-b border-[#DDD6C9] print:border-b-2 print:border-[#051933]">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#374252] hover:text-[#051933] transition-colors print:hidden whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao site
          </button>

          <p className="font-serif text-[1.3rem] font-semibold text-[#051933] whitespace-nowrap">
            {INSTITUTION.shortName}
          </p>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold text-[#051933] border border-[#DDD6C9] hover:border-[#051933] rounded-[4px] transition-colors print:hidden whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            Imprimir
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-[960px] w-full mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-8">
        {/* Institutional Identity Header */}
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-7 pb-6 border-b border-[#DDD6C9]">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] p-2 shrink-0 flex items-center justify-center">
            {!logoError ? (
              <img
                src={INSTITUTION.logoPath}
                alt={`Emblema de ${INSTITUTION.name}`}
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="font-serif text-[1.6rem] font-bold text-[#051933]">A</span>
            )}
          </div>
          <div className="text-center sm:text-left">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8C6416]">
              Registo Oficial de Autenticidade
            </p>
            <h1 className="mt-1 font-serif text-[2rem] sm:text-[2.45rem] leading-[1.1] font-semibold text-[#051933]">
              {INSTITUTION.name}
            </h1>
            <p className="mt-1 text-[14px] text-[#525D6D]">
              {INSTITUTION.subtitle} · Maputo, Moçambique
            </p>
          </div>
        </div>

        {/* Result: Single Certificate Validated */}
        {singleCertificate && <VerificationTableCard cert={singleCertificate} />}

        {/* Result: Consolidated Student Record (3rd QR Code) */}
        {isPortfolio && (
          <div className="space-y-8">
            <div className="bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] p-6 sm:p-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8C6416]">
                Registo Consolidado · <span className="tabular-nums">{HOLDER_PORTFOLIO_CODE}</span>
              </p>
              <h2 className="mt-1 font-serif text-[2rem] leading-tight font-semibold text-[#051933]">
                Comiche dos Santos Gabriel
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#525D6D]">
                Foram encontrados <strong className="text-[#051933] tabular-nums">{CERTIFICATES.length}</strong> certificados
                autênticos emitidos em nome deste titular pela {INSTITUTION.name}.
              </p>
            </div>

            {CERTIFICATES.map((cert) => (
              <VerificationTableCard key={cert.id} cert={cert} />
            ))}
          </div>
        )}

        {/* Invalid Code State */}
        {!isBlankLookup && !isPortfolio && !singleCertificate && (
          <div className="bg-[#FFFFFF] border border-[#D8B4B4] rounded-[6px] p-6 sm:p-8">
            <div className="flex items-start gap-3.5">
              <AlertCircle className="w-7 h-7 text-[#9A2C2C] shrink-0 mt-0.5" />
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#9A2C2C]">
                  VERIFICAÇÃO DE CERTIFICADO
                </p>
                <h2 className="mt-1 font-serif text-[1.9rem] leading-tight font-semibold text-[#051933]">
                  Certificado não encontrado
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#525D6D]">
                  Não foi localizado nenhum registo oficial para o código{' '}
                  <strong className="text-[#051933] tabular-nums">{code}</strong>. Confirme se
                  o código foi introduzido exactamente como consta no documento ou contacte a
                  secretaria pelo telefone{' '}
                  <a
                    href={INSTITUTION.phoneHref}
                    className="font-semibold text-[#051933] hover:text-[#8C6416] tabular-nums"
                  >
                    {INSTITUTION.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Consultation timestamp shown quietly on validated certificates */}
        {(singleCertificate || isPortfolio) && (
          <p className="text-[13px] text-[#525D6D] text-center">
            Verificação consultada em{' '}
            <span className="tabular-nums">
              {new Date().toLocaleDateString('pt-MZ')}
            </span>
            .
          </p>
        )}

        {/* Manual Code Lookup Form (shown only on blank/not-found routes) */}
        {!singleCertificate && !isPortfolio && (
          <section className="bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] p-6 sm:p-7 print:hidden">
            <h3 className="font-serif text-[1.4rem] font-semibold text-[#051933]">
              Consultar código de certificado
            </h3>
            <p className="mt-1 text-[13.5px] text-[#525D6D]">
              Introduza o código impresso no certificado para consultar a sua autenticidade.
            </p>
            <form onSubmit={handleSearch} className="mt-4 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#6B7686] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="Ex.: ABCD 0000"
                  aria-label="Código do certificado"
                  className="w-full bg-[#FAF9F6] border border-[#CFC7B7] focus:border-[#051933] rounded-[4px] pl-10 pr-4 py-2.5 text-[14.5px] text-[#17202D] outline-none tabular-nums"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 text-[14px] font-semibold text-[#FAF9F6] bg-[#051933] hover:bg-[#0C2649] rounded-[4px] transition-colors whitespace-nowrap"
              >
                Validar código
              </button>
            </form>
          </section>
        )}

        <DiamondRule className="pt-2" />
      </main>

      <footer className="py-6 px-5 text-center text-[12.5px] text-[#525D6D]">
        © 2026 {INSTITUTION.name} · {INSTITUTION.locationFull}
      </footer>
    </div>
  );
};
