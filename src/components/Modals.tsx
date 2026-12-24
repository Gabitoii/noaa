import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Globe,
  Printer,
  RotateCcw,
  ScanLine,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  buildShortValidationUrl,
  CERTIFICATES,
  Course,
  FacilityPhoto,
  findCertificateByCode,
  HOLDER_PORTFOLIO_CODE,
  INSTITUTION,
  isHolderPortfolioCode,
  PUBLIC_SITE_URL,
  QR_ENTRIES,
  type CertificateRecord,
  type QrEntry,
} from '../data/academyData';
import { EnrollmentForm } from './EnrollmentForm';
import { DiamondRule } from './Ornaments';

interface BaseModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
  label: string;
}

const ModalFrame: React.FC<BaseModalProps> = ({
  open,
  onClose,
  children,
  maxWidth = 'max-w-2xl',
  label,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#051933]/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto bg-[#FAF9F6] border border-[#DDD6C9] rounded-[6px] shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-[4px] text-[#374252] hover:text-[#051933] hover:bg-[#EAE5DC] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        {children}
      </div>
    </div>
  );
};

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
  onEnroll: (course: Course) => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  onClose,
  onEnroll,
}) => (
  <ModalFrame
    open={Boolean(course)}
    onClose={onClose}
    maxWidth="max-w-3xl"
    label={course ? `Programa do curso ${course.title}` : 'Programa do curso'}
  >
    {course && (
      <div className="p-6 sm:p-10">
        <div className="pr-10">
          <p className="text-[12.5px] font-medium text-[#8C6416] flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{course.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{course.duration}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{course.workload}</span>
            <span aria-hidden="true">·</span>
            <span>{course.modality}</span>
          </p>
          <h2 className="mt-2 font-serif text-[2rem] sm:text-[2.4rem] leading-[1.12] font-semibold text-[#051933]">
            {course.title}
          </h2>
        </div>

        <DiamondRule className="my-6" />

        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-[1.25rem] font-semibold text-[#051933]">
              Objectivo da Formação
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#374252] max-w-[68ch]">
              {course.objective}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-[1.25rem] font-semibold text-[#051933] mb-3">
              Plano Curricular
            </h3>
            <div className="divide-y divide-[#DDD6C9] border-y border-[#DDD6C9]">
              {course.modules.map((mod) => (
                <div
                  key={mod.index}
                  className="py-3.5 grid grid-cols-[2.25rem_1fr] gap-3 items-baseline"
                >
                  <span className="font-serif text-[1.1rem] font-semibold text-[#8C6416]">
                    {mod.index}.
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold text-[#17202D]">
                      {mod.title}
                    </p>
                    <p className="mt-0.5 text-[13.5px] leading-relaxed text-[#525D6D]">
                      {mod.topics}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1 text-[14px]">
            <div>
              <p className="font-semibold text-[#051933] mb-1">Público-alvo</p>
              <p className="text-[#525D6D] leading-relaxed">{course.targetAudience}</p>
            </div>
            <div>
              <p className="font-semibold text-[#051933] mb-1">Certificação</p>
              <p className="text-[#525D6D] leading-relaxed">{course.certification}</p>
            </div>
          </div>

          <div className="pt-2">
            <p className="text-[13px] font-semibold text-[#051933] mb-1.5">
              Horários disponíveis
            </p>
            <p className="text-[14px] text-[#525D6D] tabular-nums">
              {course.scheduleOptions.join(' · ')}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#DDD6C9] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-[13px] text-[#525D6D]">
            Dúvidas? Ligue{' '}
            <a
              href={INSTITUTION.phoneHref}
              className="font-semibold text-[#051933] hover:text-[#8C6416] tabular-nums"
            >
              {INSTITUTION.phoneDisplay}
            </a>
          </p>
          <button
            type="button"
            onClick={() => onEnroll(course)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-semibold text-[#FAF9F6] bg-[#051933] hover:bg-[#0C2649] rounded-[4px] transition-colors whitespace-nowrap"
          >
            Pré-inscrever neste curso
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    )}
  </ModalFrame>
);

interface EnrollmentModalProps {
  open: boolean;
  onClose: () => void;
  courseId?: string;
  schedule?: string;
}

export const EnrollmentModal: React.FC<EnrollmentModalProps> = ({
  open,
  onClose,
  courseId,
  schedule,
}) => (
  <ModalFrame
    open={open}
    onClose={onClose}
    maxWidth="max-w-xl"
    label="Formulário de Pré-Inscrição"
  >
    <div className="p-6 sm:p-9">
      <div className="pr-10">
        <p className="text-[12.5px] font-semibold text-[#8C6416]">
          {INSTITUTION.name}
        </p>
        <h2 className="mt-1 font-serif text-[2rem] leading-tight font-semibold text-[#051933]">
          Pré-Inscrição e Pedido de Informações
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-[#525D6D]">
          Preencha os seus dados abaixo para preparar o seu pedido de matrícula ou visita à
          secretaria em Maputo.
        </p>
      </div>

      <div className="mt-6">
        <EnrollmentForm
          initialCourseId={courseId}
          initialSchedule={schedule}
          compact
        />
      </div>
    </div>
  </ModalFrame>
);

interface InstitutionalCardModalProps {
  open: boolean;
  onClose: () => void;
}

export const InstitutionalCardModal: React.FC<InstitutionalCardModalProps> = ({
  open,
  onClose,
}) => (
  <ModalFrame
    open={open}
    onClose={onClose}
    maxWidth="max-w-4xl"
    label="Cartão Institucional Oficial da Academia Ateneu da Comunicação"
  >
    <div className="p-5 sm:p-7 bg-[#FFFFFF]">
      <div className="pr-10 mb-4">
        <h3 className="font-serif text-[1.5rem] font-semibold text-[#051933]">
          Cartão Institucional Oficial
        </h3>
        <p className="text-[13.5px] text-[#525D6D]">
          {INSTITUTION.locationFull} · {INSTITUTION.phoneDisplay}
        </p>
      </div>
      <div className="border border-[#DDD6C9] rounded-[4px] overflow-hidden bg-[#FFFFFF]">
        <img
          src={INSTITUTION.cardPath}
          alt="Cartão oficial da Academia Ateneu da Comunicação com contactos em Maputo"
          referrerPolicy="no-referrer"
          className="w-full h-auto block"
        />
      </div>
    </div>
  </ModalFrame>
);

interface PhotoLightboxModalProps {
  photo: FacilityPhoto | null;
  onClose: () => void;
}

export const PhotoLightboxModal: React.FC<PhotoLightboxModalProps> = ({
  photo,
  onClose,
}) => (
  <ModalFrame
    open={Boolean(photo)}
    onClose={onClose}
    maxWidth="max-w-4xl"
    label={photo ? `${photo.title} — ${INSTITUTION.name}` : 'Fotografia das instalações'}
  >
    {photo && (
      <div className="p-5 sm:p-7 bg-[#FFFFFF]">
        <div className="pr-10 mb-4">
          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#8C6416]">
            {photo.figure}
          </p>
          <h3 className="font-serif text-[1.6rem] leading-tight font-semibold text-[#051933]">
            {photo.title}
          </h3>
          <p className="mt-1 text-[14px] text-[#525D6D]">{photo.caption}</p>
        </div>
        <div className="border border-[#DDD6C9] rounded-[4px] overflow-hidden bg-[#F2EFE8]">
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            className="w-full h-auto block"
          />
        </div>
      </div>
    )}
  </ModalFrame>
);

const VerificationTableCard: React.FC<{ cert: CertificateRecord; compact?: boolean }> = ({
  cert,
  compact = false,
}) => (
  <article className="bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] overflow-hidden">
    <div
      className={`bg-[#051933] text-[#FAF9F6] border-b border-[#B88728]/60 ${
        compact ? 'px-5 py-5' : 'px-6 py-6 sm:px-8 sm:py-7'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-3">
          <ShieldCheck
            className={`${compact ? 'w-7 h-7' : 'w-8 h-8'} text-[#D9B566] shrink-0 mt-0.5`}
          />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#D9B566]">
              VERIFICAÇÃO DE CERTIFICADO
            </p>
            <h2
              className={`mt-1 font-serif leading-[1.1] font-semibold text-[#FFFFFF] ${
                compact ? 'text-[1.65rem]' : 'text-[1.95rem] sm:text-[2.25rem]'
              }`}
            >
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

    <div className={compact ? 'p-5 sm:p-6 space-y-6' : 'p-6 sm:p-8 space-y-8'}>
      <div>
        <h3 className="font-serif text-[1.4rem] font-semibold text-[#051933] mb-3">
          Dados do titular
        </h3>
        <div className="border border-[#DDD6C9] rounded-[4px] overflow-x-auto">
          <table className="w-full text-left border-collapse text-[14px]">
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
                <td className="py-3 px-4 font-medium text-[#525D6D]">Código do certificado</td>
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

      <div>
        <h3 className="font-serif text-[1.4rem] font-semibold text-[#051933] mb-3">
          Instituição emissora
        </h3>
        <div className="border border-[#DDD6C9] rounded-[4px] overflow-x-auto">
          <table className="w-full text-left border-collapse text-[14px]">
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

interface CertificateVerificationViewProps {
  code: string;
  onNavigateCode: (newCode: string) => void;
  onBackHome: () => void;
}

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

        {singleCertificate && <VerificationTableCard cert={singleCertificate} />}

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
                Foram encontrados{' '}
                <strong className="text-[#051933] tabular-nums">{CERTIFICATES.length}</strong>{' '}
                certificados autênticos emitidos em nome deste titular pela {INSTITUTION.name}.
              </p>
            </div>

            {CERTIFICATES.map((cert) => (
              <VerificationTableCard key={cert.id} cert={cert} />
            ))}
          </div>
        )}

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

        {(singleCertificate || isPortfolio) && (
          <p className="text-[13px] text-[#525D6D] text-center">
            Verificação consultada em{' '}
            <span className="tabular-nums">{new Date().toLocaleDateString('pt-MZ')}</span>.
          </p>
        )}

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

export const QrCodesPanel: React.FC<QrCodesPanelProps> = ({
  onBackHome,
  onOpenVerification,
}) => {
  const defaultOrigin =
    typeof window !== 'undefined' ? window.location.origin : PUBLIC_SITE_URL;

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
  }, [mode, baseUrl]);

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
                Quanto mais curto for o endereço (ex.:{' '}
                <span className="font-medium text-[#051933]">https://ateneu.mz</span> ou o link da
                Vercel), menos pontos terá o QR Code.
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
                <p className="mt-1 text-[13.5px] text-[#525D6D] tabular-nums">{entry.period}</p>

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

                <p className="mt-4 text-[13.5px] leading-relaxed text-[#4C5766]">{entry.note}</p>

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
                  <VerificationTableCard key={cert.id} cert={cert} compact />
                ))}
              </div>
            ) : simulatedSingleCert ? (
              <VerificationTableCard cert={simulatedSingleCert} compact />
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

