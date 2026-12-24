import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { Course, FacilityPhoto, INSTITUTION } from '../data/academyData';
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
