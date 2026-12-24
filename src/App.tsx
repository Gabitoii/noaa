import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Copy,
  Check,
  Maximize2,
  Search,
  Mail,
  MessageSquare,
  Phone,
  MapPin,
  Globe,
  Clock,
} from 'lucide-react';
import {
  COURSE_CATEGORIES,
  COURSES,
  COHORT_SESSIONS,
  FACILITY_PHOTOS,
  FAQ_ITEMS,
  INSTITUTION,
  METHODOLOGY_STEPS,
  PILLARS,
  type Course,
  type CourseCategory,
  type CohortSession,
  type FacilityPhoto,
} from './data/academyData';
import { Header } from './components/Header';
import { AcousticDivider, DiamondRule } from './components/Ornaments';
import { EnrollmentForm } from './components/EnrollmentForm';
import {
  CourseDetailModal,
  EnrollmentModal,
  InstitutionalCardModal,
  PhotoLightboxModal,
} from './components/Modals';
import { CertificateVerificationView } from './components/CertificateVerificationView';
import { QrCodesPanel } from './components/QrCodesPanel';

type AppView =
  | { kind: 'home' }
  | { kind: 'verify'; code: string }
  | { kind: 'qr-admin' };

function readViewFromUrl(): AppView {
  if (typeof window === 'undefined') return { kind: 'home' };
  const params = new URLSearchParams(window.location.search);
  const shortCode = params.get('v');
  if (shortCode !== null) {
    return { kind: 'verify', code: shortCode.trim() || 'consulta' };
  }
  const validar = params.get('validar');
  if (validar !== null) {
    return { kind: 'verify', code: validar.trim() || 'consulta' };
  }
  if (params.has('qr-admin')) {
    return { kind: 'qr-admin' };
  }
  return { kind: 'home' };
}

type RegimeFilter = 'Todos' | CohortSession['regime'];

const REGIME_FILTERS: RegimeFilter[] = [
  'Todos',
  'Laboral',
  'Pós-Laboral',
  'Sábados',
];

export default function App() {
  const [view, setView] = useState<AppView>(() => readViewFromUrl());
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [regimeFilter, setRegimeFilter] = useState<RegimeFilter>('Todos');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [detailCourse, setDetailCourse] = useState<Course | null>(null);
  const [enrollModal, setEnrollModal] = useState<{
    open: boolean;
    courseId?: string;
    schedule?: string;
  }>({ open: false });
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<FacilityPhoto | null>(null);
  const [failedPhotoIds, setFailedPhotoIds] = useState<Record<string, boolean>>({});

  const [logoError, setLogoError] = useState(false);
  const [cardError, setCardError] = useState(false);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | 'address' | null>(null);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesCategory =
        selectedCategory === 'Todos' || course.category === selectedCategory;
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const filteredCohorts = useMemo(() => {
    if (regimeFilter === 'Todos') return COHORT_SESSIONS;
    return COHORT_SESSIONS.filter((session) => session.regime === regimeFilter);
  }, [regimeFilter]);

  const handleOpenEnroll = (courseId?: string, schedule?: string) => {
    setDetailCourse(null);
    setEnrollModal({ open: true, courseId, schedule });
  };

  const handleCopy = async (text: string, field: 'phone' | 'email' | 'address') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((curr) => (curr === field ? null : curr));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  useEffect(() => {
    const onPopState = () => setView(readViewFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (next: AppView) => {
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = '';
    if (next.kind === 'verify') {
      url.searchParams.set('v', next.code);
    } else if (next.kind === 'qr-admin') {
      url.searchParams.set('qr-admin', '1');
    }
    window.history.pushState({}, '', `${url.pathname}${url.search}`);
    setView(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (view.kind === 'verify') {
    return (
      <CertificateVerificationView
        code={view.code}
        onNavigateCode={(newCode) => navigateTo({ kind: 'verify', code: newCode })}
        onBackHome={() => navigateTo({ kind: 'home' })}
      />
    );
  }

  if (view.kind === 'qr-admin') {
    return (
      <QrCodesPanel
        onBackHome={() => navigateTo({ kind: 'home' })}
        onOpenVerification={(queryCode) =>
          navigateTo({ kind: 'verify', code: queryCode })
        }
      />
    );
  }

  return (
    <div id="inicio" className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#17202D]">
      <Header onOpenEnroll={() => handleOpenEnroll()} />

      <main className="flex-1">
        {/* 1. HERO & OPERATIONAL UTILITY RIBBON */}
        <section className="relative bg-[#FAF9F6] border-b border-[#DDD6C9]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-12 lg:pt-20 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Editorial Proposition */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="ateneu-rule-left text-[12.5px] font-semibold tracking-[0.06em] uppercase text-[#8C6416]">
                  Maputo · Moçambique
                </p>

                <h1 className="mt-5 font-serif text-[clamp(2.55rem,4.7vw,4.35rem)] leading-[1.06] font-semibold tracking-[-0.015em] text-[#051933]">
                  A arte da palavra, da voz e da comunicação com rigor.
                </h1>

                <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.7] text-[#3F4A59] max-w-[60ch]">
                  A <strong className="font-semibold text-[#051933]">{INSTITUTION.name}</strong> é
                  uma instituição de ensino e formação dedicada ao jornalismo, à oratória, à
                  locução e à comunicação institucional. Preparamos vozes seguras e éticas para
                  os desafios reais dos media e das organizações.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#cursos"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-[#FAF9F6] bg-[#051933] hover:bg-[#0C2649] rounded-[4px] transition-colors whitespace-nowrap"
                  >
                    Explorar Cursos
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleOpenEnroll()}
                    className="inline-flex items-center py-2 text-[14px] font-semibold text-[#051933] border-b border-[#B88728] hover:text-[#8C6416] transition-colors whitespace-nowrap"
                  >
                    Solicitar Pré-Inscrição
                  </button>
                </div>

                <p className="mt-9 text-[13px] text-[#525D6D] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span>{INSTITUTION.subtitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>Formação presencial e híbrida</span>
                </p>
              </div>

              {/* Right Official Emblem Plate */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="relative flex-1 min-h-[340px] sm:min-h-[380px] bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] p-8 sm:p-10 flex flex-col items-center justify-center">
                  {/* Subtle classical brass corner ticks */}
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 left-3.5 w-4 h-4 border-t border-l border-[#B88728]/70"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 w-4 h-4 border-t border-r border-[#B88728]/70"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3.5 left-3.5 w-4 h-4 border-b border-l border-[#B88728]/70"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3.5 right-3.5 w-4 h-4 border-b border-r border-[#B88728]/70"
                  />

                  {!logoError ? (
                    <img
                      src={INSTITUTION.logoPath}
                      alt="Emblema oficial da Academia Ateneu da Comunicação"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="w-full max-w-[300px] sm:max-w-[330px] h-auto object-contain select-none"
                    />
                  ) : (
                    <div className="text-center px-4 py-10">
                      <p className="font-serif text-[2rem] font-semibold text-[#051933] leading-tight">
                        Academia Ateneu da Comunicação
                      </p>
                      <DiamondRule className="my-4" />
                      <p className="text-[13px] text-[#525D6D]">{INSTITUTION.subtitle}</p>
                    </div>
                  )}

                  <div className="mt-6 w-full max-w-[260px]">
                    <DiamondRule />
                  </div>
                  <p className="mt-3 text-[12px] tracking-[0.04em] text-[#525D6D] text-center">
                    Emblema Oficial · Maputo, Moçambique
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Operational Utility Ribbon (Full-width row below hero split) */}
          <div className="border-t border-[#DDD6C9] bg-[#F2EFE8]">
            <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DDD6C9]">
              <div className="py-5 sm:pr-6">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#8C6416]">
                  Localização
                </p>
                <p className="mt-1 text-[13.5px] font-medium text-[#17202D] leading-snug">
                  {INSTITUTION.locationShort}
                </p>
              </div>
              <div className="py-5 sm:px-6">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#8C6416]">
                  Telefone
                </p>
                <a
                  href={INSTITUTION.phoneHref}
                  className="mt-1 inline-block text-[14px] font-semibold text-[#051933] hover:text-[#8C6416] transition-colors tabular-nums"
                >
                  {INSTITUTION.phoneDisplay}
                </a>
              </div>
              <div className="py-5 sm:pr-6 lg:px-6 sm:border-t lg:border-t-0 border-[#DDD6C9]">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#8C6416]">
                  Correio Electrónico
                </p>
                <a
                  href={INSTITUTION.emailHref}
                  className="mt-1 block text-[13.5px] font-medium text-[#051933] hover:text-[#8C6416] transition-colors truncate"
                  title={INSTITUTION.email}
                >
                  {INSTITUTION.email}
                </a>
              </div>
              <div className="py-5 sm:pl-6 sm:border-t lg:border-t-0 border-[#DDD6C9]">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#8C6416]">
                  Atendimento
                </p>
                <p className="mt-1 text-[13.5px] font-medium text-[#17202D] tabular-nums">
                  {INSTITUTION.hours}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. A INSTITUIÇÃO (Missão & Pilares) */}
        <section id="instituicao" className="bg-[#FFFFFF] border-b border-[#DDD6C9]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Editorial Narrative & Pull Quote */}
              <div className="lg:col-span-7">
                <p className="ateneu-rule-left text-[12.5px] font-semibold tracking-[0.06em] uppercase text-[#8C6416]">
                  A Instituição
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] font-semibold text-[#051933]">
                  Formação clássica aliada à prática contemporânea dos media.
                </h2>

                <p className="mt-6 text-[16px] leading-[1.8] text-[#374252] max-w-[65ch] first-letter:font-serif first-letter:text-[3.4rem] first-letter:leading-[0.86] first-letter:font-semibold first-letter:text-[#051933] first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                  Comunicar bem não é apenas falar em voz alta ou publicar texto: é estruturar
                  pensamento claro, escutar com atenção e assumir responsabilidade perante o
                  público. A Academia Ateneu da Comunicação nasceu em Maputo para cultivar essas
                  competências num ambiente próximo, disciplinado e orientado para a prática.
                </p>

                <p className="mt-4 text-[15.5px] leading-[1.78] text-[#4C5766] max-w-[65ch]">
                  Seja na redacção de uma notícia, na condução de um programa radiofónico, na
                  apresentação de uma palestra ou na gestão da imagem de uma instituição, o nosso
                  ensino valoriza a dicção cuidada, a solidez argumentativa e o domínio dos
                  novos canais digitais.
                </p>

                <figure className="mt-10 py-6 border-y border-[#DDD6C9]">
                  <blockquote className="font-serif italic text-[1.5rem] sm:text-[1.75rem] leading-[1.35] text-[#051933]">
                    “Quem domina a clareza da palavra abre caminhos para o diálogo, a liderança
                    e a confiança pública.”
                  </blockquote>
                  <figcaption className="mt-3 text-[13px] text-[#525D6D]">
                    Princípio pedagógico · {INSTITUTION.name}
                  </figcaption>
                </figure>
              </div>

              {/* Right Pillars List (no card-inside-card boxes) */}
              <div className="lg:col-span-5 lg:pt-8">
                <h3 className="font-serif text-[1.5rem] font-semibold text-[#051933]">
                  Os nossos três pilares
                </h3>
                <p className="mt-1.5 text-[14px] text-[#525D6D]">
                  Directrizes que orientam cada aula, oficina e avaliação final.
                </p>

                <div className="mt-6 divide-y divide-[#DDD6C9] border-t border-[#DDD6C9]">
                  {PILLARS.map((pillar) => (
                    <div key={pillar.index} className="py-6">
                      <p className="font-serif text-[1.15rem] font-semibold text-[#8C6416] tabular-nums">
                        {pillar.index}
                      </p>
                      <h4 className="mt-1 font-serif text-[1.4rem] leading-snug font-semibold text-[#051933]">
                        {pillar.title}
                      </h4>
                      <p className="mt-2 text-[14.5px] leading-[1.68] text-[#4C5766]">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Facility Photographs Gallery */}
            <div className="mt-16 pt-14 border-t border-[#DDD6C9]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-[12.5px] font-semibold tracking-[0.06em] uppercase text-[#8C6416]">
                    As Nossas Instalações
                  </p>
                  <h3 className="mt-1.5 font-serif text-[1.95rem] sm:text-[2.2rem] leading-tight font-semibold text-[#051933]">
                    Conheça o espaço onde formamos em Maputo
                  </h3>
                </div>
                <p className="text-[13.5px] text-[#525D6D] sm:text-right">
                  {INSTITUTION.locationShort}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {FACILITY_PHOTOS.map((photo) => (
                  <figure key={photo.id} className="group flex flex-col">
                    <button
                      type="button"
                      onClick={() => setSelectedPhoto(photo)}
                      className="relative block w-full aspect-[4/3] bg-[#F2EFE8] border border-[#DDD6C9] hover:border-[#B88728] rounded-[6px] overflow-hidden text-left transition-colors"
                    >
                      {!failedPhotoIds[photo.id] ? (
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedPhotoIds((prev) => ({ ...prev, [photo.id]: true }))
                          }
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                          <p className="font-serif text-[1.5rem] font-semibold text-[#051933]">
                            {photo.title}
                          </p>
                          <p className="mt-2 text-[13.5px] text-[#525D6D] max-w-xs">
                            {photo.caption}
                          </p>
                        </div>
                      )}
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#051933]/90 text-[#FAF9F6] text-[12px] font-medium rounded-[4px] opacity-95 group-hover:bg-[#051933] transition-colors">
                        <Maximize2 className="w-3.5 h-3.5" />
                        Ampliar
                      </span>
                    </button>
                    <figcaption className="mt-3">
                      <p className="text-[13px] font-semibold text-[#051933]">
                        <span className="text-[#8C6416] mr-2 tabular-nums">{photo.figure}</span>
                        {photo.title}
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#525D6D]">
                        {photo.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. OFERTA FORMATIVA (Catálogo Interativo de Cursos) */}
        <section id="cursos" className="bg-[#FAF9F6] border-b border-[#DDD6C9]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="ateneu-rule-left text-[12.5px] font-semibold tracking-[0.06em] uppercase text-[#8C6416]">
                  Oferta Formativa
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] font-semibold text-[#051933]">
                  Cursos e formações especializadas
                </h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-[#4C5766]">
                  Explore os programas estruturados por área de atuação. Clique em qualquer curso
                  para consultar o plano curricular completo ou iniciar a sua pré-inscrição.
                </p>
              </div>

              {/* Search input */}
              <div className="w-full lg:w-[290px] shrink-0">
                <label htmlFor="course-search" className="sr-only">
                  Pesquisar cursos
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#6B7686] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="course-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Pesquisar curso ou tema..."
                    className="w-full bg-[#FFFFFF] border border-[#CFC7B7] focus:border-[#051933] rounded-[4px] pl-10 pr-3.5 py-2.5 text-[14px] text-[#17202D] placeholder:text-[#7A8494] outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Interactive Category Filter Bar */}
            <div
              role="tablist"
              aria-label="Filtrar cursos por área"
              className="mt-8 flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFECE4] border border-[#DDD6C9] rounded-[6px] w-fit max-w-full"
            >
              {COURSE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 text-[13px] font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#051933] text-[#FAF9F6]'
                        : 'text-[#374252] hover:text-[#051933] hover:bg-[#FAF9F6]/70'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Course Grid (Single-level elevation, zero-pill metadata) */}
            {filteredCourses.length > 0 ? (
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course, idx) => {
                  const isFeatured =
                    selectedCategory === 'Todos' && !searchQuery.trim() && idx === 0;
                  return (
                    <article
                      key={course.id}
                      className={`group flex flex-col justify-between bg-[#FFFFFF] border border-[#DDD6C9] hover:border-[#B88728]/80 rounded-[6px] p-6 sm:p-7 transition-colors ${
                        isFeatured ? 'md:col-span-2 lg:col-span-2 bg-[#FFFFFF]' : ''
                      }`}
                    >
                      <div>
                        {/* Quiet unboxed metadata row */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-[#525D6D]">
                          <span className="font-semibold text-[#8C6416] tabular-nums">
                            {course.code}.
                          </span>
                          <span>{course.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{course.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span>{course.modality}</span>
                        </div>

                        <h3
                          className={`mt-3 font-serif font-semibold text-[#051933] leading-[1.18] ${
                            isFeatured
                              ? 'text-[1.95rem] sm:text-[2.2rem]'
                              : 'text-[1.6rem]'
                          }`}
                        >
                          {course.title}
                        </h3>

                        <p
                          className={`mt-3 text-[14.5px] leading-[1.68] text-[#4C5766] ${
                            isFeatured ? 'max-w-[65ch]' : ''
                          }`}
                        >
                          {course.summary}
                        </p>

                        {isFeatured && (
                          <div className="mt-5 pt-4 border-t border-[#EAE5DC] grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13.5px] text-[#374252]">
                            <p>
                              <span className="font-semibold text-[#051933]">Carga horária:</span>{' '}
                              <span className="tabular-nums">{course.workload}</span>
                            </p>
                            <p>
                              <span className="font-semibold text-[#051933]">Horários:</span>{' '}
                              <span className="tabular-nums">
                                {course.scheduleOptions.join(' / ')}
                              </span>
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="mt-7 pt-4 border-t border-[#EAE5DC] flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setDetailCourse(course)}
                          className="text-[13.5px] font-semibold text-[#051933] hover:text-[#8C6416] underline decoration-[#B88728]/70 underline-offset-4 transition-colors whitespace-nowrap"
                        >
                          Ver programa
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEnroll(course.id)}
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#8C6416] hover:text-[#051933] transition-colors whitespace-nowrap"
                        >
                          Pré-inscrever
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="mt-10 py-14 px-6 bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] text-center">
                <p className="font-serif text-[1.5rem] font-semibold text-[#051933]">
                  Nenhum curso encontrado para “{searchQuery}”
                </p>
                <p className="mt-2 text-[14.5px] text-[#525D6D]">
                  Experimente outro termo ou limpe os filtros para ver toda a oferta formativa.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Todos');
                  }}
                  className="mt-5 px-5 py-2.5 text-[13.5px] font-semibold text-[#FAF9F6] bg-[#051933] hover:bg-[#0C2649] rounded-[4px] transition-colors"
                >
                  Mostrar todos os cursos
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 4. METODOLOGIA (Dark Academic Navy Contrast Band) */}
        <section id="metodologia" className="bg-[#051933] text-[#FAF9F6]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-[12.5px] font-semibold tracking-[0.06em] uppercase text-[#D9B566]">
                  Metodologia de Ensino
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] font-semibold text-[#FFFFFF]">
                  Do primeiro conceito à segurança diante do microfone e da plateia.
                </h2>
              </div>
              <AcousticDivider className="shrink-0 hidden md:block" />
            </div>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {METHODOLOGY_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="pt-6 border-t border-[#D9B566]/45 flex flex-col"
                >
                  <span className="font-serif text-[1.9rem] font-semibold text-[#D9B566] tabular-nums leading-none">
                    {step.index}
                  </span>
                  <h3 className="mt-4 font-serif text-[1.55rem] font-semibold text-[#FFFFFF]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#C8D1DC] tracking-[0.005em]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CALENDÁRIO DE TURMAS & PERGUNTAS FREQUENTES */}
        <section id="calendario" className="bg-[#FAF9F6] border-b border-[#DDD6C9]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="ateneu-rule-left text-[12.5px] font-semibold tracking-[0.06em] uppercase text-[#8C6416]">
                  Calendário Académico
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.12] font-semibold text-[#051933]">
                  Próximas turmas previstas
                </h2>
                <p className="mt-2 text-[15px] text-[#4C5766]">
                  Datas de referência para o primeiro trimestre de 2027. Confirme disponibilidade
                  com a secretaria.
                </p>
              </div>

              <div
                className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE4] border border-[#DDD6C9] rounded-[6px] w-fit"
                aria-label="Filtrar turmas por regime"
              >
                {REGIME_FILTERS.map((regime) => {
                  const active = regimeFilter === regime;
                  return (
                    <button
                      key={regime}
                      type="button"
                      onClick={() => setRegimeFilter(regime)}
                      className={`px-3.5 py-1.5 text-[13px] font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#051933] text-[#FAF9F6]'
                          : 'text-[#374252] hover:text-[#051933]'
                      }`}
                    >
                      {regime}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Hairline Table (tabular numerals, text availability — no dots) */}
            <div className="mt-8 bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] overflow-x-auto">
              <table className="w-full min-w-[720px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#DDD6C9] bg-[#F6F3EC] text-[12px] font-semibold uppercase tracking-[0.05em] text-[#525D6D]">
                    <th className="py-3.5 px-5">Curso</th>
                    <th className="py-3.5 px-4">Regime e Horário</th>
                    <th className="py-3.5 px-4">Início Previsto</th>
                    <th className="py-3.5 px-4">Estado</th>
                    <th className="py-3.5 px-5 text-right">Acção</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE5DC] text-[14px]">
                  {filteredCohorts.map((session) => (
                    <tr
                      key={session.id}
                      className="hover:bg-[#FAF9F6] transition-colors"
                    >
                      <td className="py-4 px-5">
                        <p className="font-semibold text-[#051933]">{session.courseTitle}</p>
                        <p className="text-[12.5px] text-[#525D6D] tabular-nums">
                          {session.duration}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-medium text-[#17202D]">{session.regime}</p>
                        <p className="text-[12.5px] text-[#525D6D] tabular-nums">
                          {session.schedule}
                        </p>
                      </td>
                      <td className="py-4 px-4 font-medium text-[#17202D] tabular-nums whitespace-nowrap">
                        {session.startDate}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span
                          className={`text-[13px] font-medium ${
                            session.availability === 'Últimas vagas'
                              ? 'text-[#8C6416]'
                              : session.availability === 'Inscrições abertas'
                              ? 'text-[#051933]'
                              : 'text-[#525D6D]'
                          }`}
                        >
                          {session.availability}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() =>
                            handleOpenEnroll(
                              session.courseId,
                              `${session.regime} (${session.schedule.split('·')[1]?.trim() ?? session.schedule})`
                            )
                          }
                          className="text-[13.5px] font-semibold text-[#051933] hover:text-[#8C6416] underline decoration-[#B88728]/70 underline-offset-4 transition-colors"
                        >
                          Reservar vaga
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* FAQ Accordion */}
            <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4">
                <h3 className="font-serif text-[2rem] leading-[1.15] font-semibold text-[#051933]">
                  Perguntas frequentes
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#525D6D]">
                  Esclarecimentos essenciais sobre matrículas, certificação e funcionamento das
                  turmas em Maputo.
                </p>
              </div>
              <div className="lg:col-span-8 divide-y divide-[#DDD6C9] border-y border-[#DDD6C9]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                      >
                        <span className="font-serif text-[1.35rem] leading-snug font-semibold text-[#051933] group-hover:text-[#8C6416] transition-colors">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#8C6416] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-5 pr-8 text-[15px] leading-[1.7] text-[#4C5766] max-w-[65ch]">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6. CONTACTOS, CARTÃO INSTITUCIONAL & PRÉ-INSCRIÇÃO */}
        <section id="contactos" className="bg-[#F2EFE8]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Official Contacts & Institutional Card */}
              <div className="lg:col-span-6 space-y-8">
                <div>
                  <p className="ateneu-rule-left text-[12.5px] font-semibold tracking-[0.06em] uppercase text-[#8C6416]">
                    Contactos Oficiais
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.12] font-semibold text-[#051933]">
                    Visite a nossa secretaria ou fale connosco
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#4C5766] max-w-[54ch]">
                    Estamos disponíveis para apresentar as instalações, orientar na escolha do
                    curso adequado e esclarecer todas as dúvidas sobre propinas e horários.
                  </p>
                </div>

                {/* Structured Contact List with Copy Actions */}
                <dl className="divide-y divide-[#D6CEBE] border-y border-[#D6CEBE]">
                  <div className="py-4 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#8C6416] mt-1 shrink-0" aria-hidden="true" />
                      <div>
                        <dt className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#525D6D]">
                          Localização
                        </dt>
                        <dd className="mt-0.5 text-[15px] font-medium text-[#051933]">
                          {INSTITUTION.locationFull}
                        </dd>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(INSTITUTION.locationFull, 'address')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] font-medium text-[#374252] hover:text-[#051933] hover:bg-[#E7E2D7] rounded-[4px] transition-colors shrink-0"
                    >
                      {copiedField === 'address' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#8C6416]" />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-4 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#8C6416] mt-1 shrink-0" aria-hidden="true" />
                      <div>
                        <dt className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#525D6D]">
                          Telefone
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={INSTITUTION.phoneHref}
                            className="text-[15.5px] font-semibold text-[#051933] hover:text-[#8C6416] tabular-nums transition-colors"
                          >
                            {INSTITUTION.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(INSTITUTION.phoneDisplay, 'phone')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] font-medium text-[#374252] hover:text-[#051933] hover:bg-[#E7E2D7] rounded-[4px] transition-colors shrink-0"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#8C6416]" />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-4 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                      <Mail className="w-4 h-4 text-[#8C6416] mt-1 shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <dt className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#525D6D]">
                          E-mail
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={INSTITUTION.emailHref}
                            className="text-[15px] font-medium text-[#051933] hover:text-[#8C6416] break-all transition-colors"
                          >
                            {INSTITUTION.email}
                          </a>
                        </dd>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(INSTITUTION.email, 'email')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] font-medium text-[#374252] hover:text-[#051933] hover:bg-[#E7E2D7] rounded-[4px] transition-colors shrink-0"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#8C6416]" />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-4 flex items-start gap-3">
                    <Globe className="w-4 h-4 text-[#8C6416] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#525D6D]">
                        Website / Redes
                      </dt>
                      <dd className="mt-0.5 text-[15px] font-medium text-[#051933]">
                        {INSTITUTION.socialLabel}
                      </dd>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#8C6416] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#525D6D]">
                        Horário de Atendimento
                      </dt>
                      <dd className="mt-0.5 text-[15px] font-medium text-[#17202D] tabular-nums">
                        {INSTITUTION.hours}
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Quick Direct Channel Buttons */}
                <div className="flex flex-wrap gap-3">
                  <a
                    href={INSTITUTION.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold text-[#FAF9F6] bg-[#051933] hover:bg-[#0C2649] rounded-[4px] transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Conversar no WhatsApp
                  </a>
                  <a
                    href={INSTITUTION.emailHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold text-[#051933] border border-[#051933] hover:bg-[#E7E2D7] rounded-[4px] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    Enviar E-mail
                  </a>
                </div>

                {/* Official Institutional Card Preview (clickable to zoom) */}
                {!cardError && (
                  <figure className="pt-2">
                    <button
                      type="button"
                      onClick={() => setCardModalOpen(true)}
                      className="group relative block w-full bg-[#FFFFFF] border border-[#D6CEBE] hover:border-[#B88728] rounded-[6px] overflow-hidden text-left transition-colors"
                    >
                      <img
                        src={INSTITUTION.cardPath}
                        alt="Cartão de contacto oficial da Academia Ateneu da Comunicação"
                        referrerPolicy="no-referrer"
                        onError={() => setCardError(true)}
                        className="w-full h-auto block"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#051933]/90 text-[#FAF9F6] text-[12px] font-medium rounded-[4px] opacity-95 group-hover:bg-[#051933] transition-colors">
                        <Maximize2 className="w-3.5 h-3.5" />
                        Ampliar cartão
                      </span>
                    </button>
                    <figcaption className="mt-2 text-[12.5px] text-[#525D6D]">
                      Cartão Institucional Oficial · {INSTITUTION.name}
                    </figcaption>
                  </figure>
                )}
              </div>

              {/* Right Column: Validated Inline Enrollment Form */}
              <div
                id="inscricao"
                className="lg:col-span-6 bg-[#FFFFFF] border border-[#DDD6C9] rounded-[6px] p-6 sm:p-9"
              >
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#8C6416]">
                  Pré-Inscrição Online
                </p>
                <h3 className="mt-1.5 font-serif text-[2rem] leading-tight font-semibold text-[#051933]">
                  Manifeste o seu interesse
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#525D6D]">
                  Preencha o formulário para preparar a sua ficha de pré-inscrição e enviá-la
                  directamente à secretaria da Academia.
                </p>

                <div className="mt-6">
                  <EnrollmentForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET INSTITUTIONAL FOOTER */}
      <footer className="bg-[#051933] text-[#C8D1DC] border-t border-[#D9B566]/30">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <p className="font-serif text-[1.85rem] font-semibold text-[#FFFFFF] leading-tight">
                {INSTITUTION.name}
              </p>
              <p className="mt-2 text-[14px] text-[#C8D1DC]/90">{INSTITUTION.subtitle}</p>
              <p className="mt-4 text-[13.5px] leading-relaxed text-[#AEB9C8] max-w-sm">
                {INSTITUTION.locationFull}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#D9B566]">
                Navegação
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a href="#instituicao" className="hover:text-[#FFFFFF] transition-colors">
                    A Instituição
                  </a>
                </li>
                <li>
                  <a href="#cursos" className="hover:text-[#FFFFFF] transition-colors">
                    Oferta Formativa
                  </a>
                </li>
                <li>
                  <a href="#metodologia" className="hover:text-[#FFFFFF] transition-colors">
                    Metodologia
                  </a>
                </li>
                <li>
                  <a href="#calendario" className="hover:text-[#FFFFFF] transition-colors">
                    Calendário de Turmas
                  </a>
                </li>
                <li>
                  <a href="#contactos" className="hover:text-[#FFFFFF] transition-colors">
                    Contactos
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#D9B566]">
                Contactos
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a
                    href={INSTITUTION.phoneHref}
                    className="hover:text-[#FFFFFF] transition-colors tabular-nums"
                  >
                    {INSTITUTION.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={INSTITUTION.emailHref}
                    className="hover:text-[#FFFFFF] transition-colors break-all"
                  >
                    {INSTITUTION.email}
                  </a>
                </li>
                <li className="text-[#AEB9C8] tabular-nums">{INSTITUTION.hours}</li>
              </ul>
            </div>
          </div>

          <DiamondRule className="my-10 opacity-75" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#9BA8BA]">
            <p>© 2026 {INSTITUTION.name}. Todos os direitos reservados.</p>
            <p>Maputo · Moçambique</p>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <CourseDetailModal
        course={detailCourse}
        onClose={() => setDetailCourse(null)}
        onEnroll={(course) => handleOpenEnroll(course.id)}
      />

      <EnrollmentModal
        open={enrollModal.open}
        onClose={() => setEnrollModal({ open: false })}
        courseId={enrollModal.courseId}
        schedule={enrollModal.schedule}
      />

      <InstitutionalCardModal
        open={cardModalOpen}
        onClose={() => setCardModalOpen(false)}
      />

      <PhotoLightboxModal
        photo={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
}
