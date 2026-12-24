import React, { useState, useEffect } from 'react';
import { CheckCircle2, Mail, MessageSquare, RotateCcw } from 'lucide-react';
import { COURSES, INSTITUTION } from '../data/academyData';

interface EnrollmentFormProps {
  initialCourseId?: string;
  initialSchedule?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  courseId: string;
  schedule: string;
  message: string;
}

interface SubmissionReceipt {
  reference: string;
  fullName: string;
  phone: string;
  email: string;
  courseTitle: string;
  schedule: string;
  message: string;
  submittedAt: string;
}

export const EnrollmentForm: React.FC<EnrollmentFormProps> = ({
  initialCourseId,
  initialSchedule,
  compact = false,
}) => {
  const defaultCourse =
    COURSES.find((c) => c.id === initialCourseId) ?? COURSES[0];

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    courseId: defaultCourse.id,
    schedule: initialSchedule || defaultCourse.scheduleOptions[0],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (initialCourseId) {
      const match = COURSES.find((c) => c.id === initialCourseId);
      if (match) {
        setForm((prev) => ({
          ...prev,
          courseId: match.id,
          schedule: initialSchedule || match.scheduleOptions[0],
        }));
      }
    } else if (initialSchedule) {
      setForm((prev) => ({ ...prev, schedule: initialSchedule }));
    }
  }, [initialCourseId, initialSchedule]);

  const selectedCourse =
    COURSES.find((c) => c.id === form.courseId) ?? COURSES[0];

  const handleCourseChange = (newId: string) => {
    const course = COURSES.find((c) => c.id === newId) ?? COURSES[0];
    setForm((prev) => ({
      ...prev,
      courseId: course.id,
      schedule: course.scheduleOptions[0],
    }));
    setErrors((prev) => ({ ...prev, courseId: undefined }));
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (form.fullName.trim().length < 4) {
      nextErrors.fullName = 'Indique o seu nome completo.';
    }

    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 9) {
      nextErrors.phone = 'Indique um contacto telefónico válido (ex.: +258 84 000 0000).';
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'O endereço de e-mail não parece válido.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `ATN-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date();
    const formattedDate = now.toLocaleDateString('pt-MZ', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    setReceipt({
      reference: code,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      courseTitle: selectedCourse.title,
      schedule: form.schedule,
      message: form.message.trim(),
      submittedAt: formattedDate,
    });
  };

  const handleReset = () => {
    setReceipt(null);
    setForm({
      fullName: '',
      phone: '',
      email: '',
      courseId: selectedCourse.id,
      schedule: selectedCourse.scheduleOptions[0],
      message: '',
    });
    setErrors({});
  };

  if (receipt) {
    const textBody = [
      `Pedido de Pré-Inscrição — ${INSTITUTION.name}`,
      `Referência: ${receipt.reference}`,
      `Nome: ${receipt.fullName}`,
      `Telefone: ${receipt.phone}`,
      receipt.email ? `E-mail: ${receipt.email}` : null,
      `Curso: ${receipt.courseTitle}`,
      `Regime/Horário: ${receipt.schedule}`,
      receipt.message ? `Observações: ${receipt.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoUrl = `mailto:${INSTITUTION.email}?subject=${encodeURIComponent(
      `Pré-Inscrição (${receipt.reference}) — ${receipt.courseTitle}`
    )}&body=${encodeURIComponent(textBody)}`;

    const whatsappUrl = `${INSTITUTION.whatsappHref}?text=${encodeURIComponent(textBody)}`;

    return (
      <div className="bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#8C6416] shrink-0 mt-0.5" />
          <div>
            <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#8C6416]">
              Registo concluído · <span className="tabular-nums">{receipt.reference}</span>
            </p>
            <h3 className="mt-1 font-serif text-[1.75rem] leading-tight font-semibold text-[#051933]">
              Pré-inscrição preparada com sucesso
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#525D6D]">
              Como esta página funciona exclusivamente no navegador, finalize o envio dos seus dados
              directamente para a secretaria através de e-mail ou WhatsApp abaixo.
            </p>
          </div>
        </div>

        <dl className="mt-6 divide-y divide-[#DDD6C9]/80 border-y border-[#DDD6C9]/80 text-[14px]">
          <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt className="text-[#525D6D]">Nome completo</dt>
            <dd className="font-medium text-[#17202D]">{receipt.fullName}</dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt className="text-[#525D6D]">Curso pretendido</dt>
            <dd className="font-medium text-[#051933]">{receipt.courseTitle}</dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt className="text-[#525D6D]">Regime / Horário</dt>
            <dd className="font-medium text-[#17202D] tabular-nums">{receipt.schedule}</dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt className="text-[#525D6D]">Telefone</dt>
            <dd className="font-medium text-[#17202D] tabular-nums">{receipt.phone}</dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt className="text-[#525D6D]">Data</dt>
            <dd className="font-medium text-[#17202D]">{receipt.submittedAt}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-semibold text-[#FAF9F6] bg-[#051933] hover:bg-[#0C2649] rounded-[4px] transition-colors whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4" />
            Enviar por WhatsApp
          </a>
          <a
            href={mailtoUrl}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-semibold text-[#051933] border border-[#051933] hover:bg-[#F2EFE8] rounded-[4px] transition-colors whitespace-nowrap"
          >
            <Mail className="w-4 h-4" />
            Enviar por E-mail
          </a>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-[#525D6D] hover:text-[#051933] transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Fazer nova pré-inscrição
        </button>
      </div>
    );
  }

  const inputBase =
    'w-full bg-[#FAF9F6] border border-[#CFC7B7] focus:border-[#051933] focus:bg-[#FFFFFF] rounded-[4px] px-3.5 py-2.5 text-[14.5px] text-[#17202D] placeholder:text-[#7A8494] transition-colors outline-none';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-4' : 'space-y-5'}
    >
      <div>
        <label
          htmlFor={`fullname-${compact ? 'm' : 'p'}`}
          className="block text-[13px] font-semibold text-[#17202D] mb-1.5"
        >
          Nome completo *
        </label>
        <input
          id={`fullname-${compact ? 'm' : 'p'}`}
          type="text"
          value={form.fullName}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, fullName: e.target.value }));
            if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
          }}
          placeholder="Ex.: António Matsinhe"
          className={inputBase}
          required
        />
        {errors.fullName && (
          <p className="mt-1 text-[12.5px] text-[#9A2C2C]">{errors.fullName}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`phone-${compact ? 'm' : 'p'}`}
            className="block text-[13px] font-semibold text-[#17202D] mb-1.5"
          >
            Telefone / WhatsApp *
          </label>
          <input
            id={`phone-${compact ? 'm' : 'p'}`}
            type="tel"
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="+258 84 000 0000"
            className={`${inputBase} tabular-nums`}
            required
          />
          {errors.phone && (
            <p className="mt-1 text-[12.5px] text-[#9A2C2C]">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`email-${compact ? 'm' : 'p'}`}
            className="block text-[13px] font-semibold text-[#17202D] mb-1.5"
          >
            E-mail (opcional)
          </label>
          <input
            id={`email-${compact ? 'm' : 'p'}`}
            type="email"
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="nome@exemplo.co.mz"
            className={inputBase}
          />
          {errors.email && (
            <p className="mt-1 text-[12.5px] text-[#9A2C2C]">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`course-${compact ? 'm' : 'p'}`}
          className="block text-[13px] font-semibold text-[#17202D] mb-1.5"
        >
          Curso pretendido *
        </label>
        <select
          id={`course-${compact ? 'm' : 'p'}`}
          value={form.courseId}
          onChange={(e) => handleCourseChange(e.target.value)}
          className={inputBase}
        >
          {COURSES.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title} ({course.duration})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor={`schedule-${compact ? 'm' : 'p'}`}
          className="block text-[13px] font-semibold text-[#17202D] mb-1.5"
        >
          Regime / Horário preferencial
        </label>
        <select
          id={`schedule-${compact ? 'm' : 'p'}`}
          value={form.schedule}
          onChange={(e) => setForm((prev) => ({ ...prev, schedule: e.target.value }))}
          className={inputBase}
        >
          {selectedCourse.scheduleOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor={`message-${compact ? 'm' : 'p'}`}
          className="block text-[13px] font-semibold text-[#17202D] mb-1.5"
        >
          Mensagem ou dúvida (opcional)
        </label>
        <textarea
          id={`message-${compact ? 'm' : 'p'}`}
          rows={compact ? 2 : 3}
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          placeholder="Ex.: Gostaria de saber o valor das propinas e a data da próxima visita guiada."
          className={`${inputBase} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="w-full py-3.5 px-6 text-[14px] font-semibold tracking-[0.01em] text-[#FAF9F6] bg-[#051933] hover:bg-[#0C2649] rounded-[4px] transition-colors"
      >
        Submeter Pré-Inscrição
      </button>

      <p className="text-[12.5px] leading-relaxed text-[#525D6D]">
        A pré-inscrição não envolve pagamento online. Os seus dados são preparados localmente para
        envio directo à secretaria da Academia.
      </p>
    </form>
  );
};
