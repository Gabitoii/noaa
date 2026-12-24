export const INSTITUTION = {
  name: 'Academia Ateneu da Comunicação',
  shortName: 'Academia Ateneu',
  subtitle: 'Instituição de Ensino e Formação em Comunicação',
  locationShort: 'Patrice Lumumba, Rua U, nr 32 · Maputo',
  locationFull: 'Bairro Patrice Lumumba, Rua U, nr 32, Maputo - Moçambique',
  phoneDisplay: '+258 83 385 8129',
  phoneHref: 'tel:+258833858129',
  whatsappHref: 'https://wa.me/258833858129',
  email: 'acatneudacomunicacao@yahoo.com',
  emailHref: 'mailto:acatneudacomunicacao@yahoo.com',
  socialLabel: 'Página oficial da Academia Ateneu da Comunicação',
  hours: 'Segunda a Sábado · 08h00 – 18h00',
  logoPath: '/assets/aistudio/Imagem_ChatGPT_22_12_2026__23_50_43_c21e41d4.png',
  cardPath: '/assets/aistudio/Gemini_Generated_Image_7b7eae4eeb1e8dd0_7fd3d192.jpeg',
} as const;

export interface FacilityPhoto {
  id: string;
  figure: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export const FACILITY_PHOTOS: FacilityPhoto[] = [
  {
    id: 'fachada-sede',
    figure: 'Fig. 01',
    title: 'Fachada Principal',
    caption:
      'Entrada da sede da Academia Ateneu da Comunicação no Bairro Patrice Lumumba, Rua U, nr 32, Maputo.',
    src: '/assets/aistudio/Gemini_Generated_Image_a403a4538bea0ec4_0d277e2d.jpeg',
    alt: 'Fachada exterior da Academia Ateneu da Comunicação em Maputo com estudantes à entrada',
  },
  {
    id: 'sala-de-aula',
    figure: 'Fig. 02',
    title: 'Sala de Formação',
    caption:
      'Ambiente amplo e bem iluminado preparado para aulas teóricas, oficinas de redacção e exercícios práticos.',
    src: '/assets/aistudio/Gemini_Generated_Image_9319db6ac2bbb245_6e68b72e.jpeg',
    alt: 'Sala de aula da Academia Ateneu da Comunicação com formandos em actividade de estudo',
  },
];

export type CourseCategory =
  | 'Todos'
  | 'Comunicação Social'
  | 'Oratória e Voz'
  | 'Digital e Imagem'
  | 'Empresarial'
  | 'Segurança e Saúde';

export interface CourseModule {
  index: string;
  title: string;
  topics: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  category: Exclude<CourseCategory, 'Todos'>;
  duration: string;
  workload: string;
  modality: string;
  scheduleOptions: string[];
  summary: string;
  objective: string;
  targetAudience: string;
  certification: string;
  modules: CourseModule[];
}

export const COURSE_CATEGORIES: CourseCategory[] = [
  'Todos',
  'Comunicação Social',
  'Oratória e Voz',
  'Digital e Imagem',
  'Empresarial',
  'Segurança e Saúde',
];

export const COURSES: Course[] = [
  {
    id: 'jornalismo-multimedia',
    code: '01',
    title: 'Jornalismo e Reportagem Multimédia',
    category: 'Comunicação Social',
    duration: '6 Meses',
    workload: '180 Horas',
    modality: 'Presencial',
    scheduleOptions: ['Laboral (09h00 – 12h00)', 'Pós-Laboral (17h30 – 20h00)'],
    summary:
      'Redacção noticiosa, apuramento de factos, entrevista, fotojornalismo e produção de reportagens para imprensa escrita, rádio e plataformas digitais.',
    objective:
      'Formar comunicadores capazes de investigar, redigir e editar conteúdos jornalísticos rigorosos em múltiplos formatos, com sólida base ética e deontológica.',
    targetAudience:
      'Estudantes, aspirantes a jornalistas, correspondentes locais e produtores de conteúdo informativo.',
    certification: 'Certificado de Formação Profissional emitido pela Academia Ateneu da Comunicação.',
    modules: [
      {
        index: 'I',
        title: 'Teoria da Notícia e Redacção Jornalística',
        topics: 'Lead, pirâmide invertida, géneros opinativos e rigor gramatical aplicado.',
      },
      {
        index: 'II',
        title: 'Ética, Deontologia e Direito da Comunicação',
        topics: 'Verificação de fontes, responsabilidade editorial e enquadramento legal em Moçambique.',
      },
      {
        index: 'III',
        title: 'Técnicas de Entrevista e Reportagem de Campo',
        topics: 'Escuta activa, construção de pauta e recolha de depoimentos em contexto real.',
      },
      {
        index: 'IV',
        title: 'Produção Multimédia e Projecto Final',
        topics: 'Edição básica de áudio e vídeo, publicação digital e defesa de reportagem completa.',
      },
    ],
  },
  {
    id: 'oratoria-retorica',
    code: '02',
    title: 'Oratória, Retórica e Falar em Público',
    category: 'Oratória e Voz',
    duration: '8 Semanas',
    workload: '48 Horas',
    modality: 'Presencial',
    scheduleOptions: ['Pós-Laboral (17h30 – 19h30)', 'Sábados (08h30 – 12h30)'],
    summary:
      'Domínio do palco, dicção, respiração diafragmática, estruturação de discursos e controlo emocional perante plateias, câmaras e reuniões decisivas.',
    objective:
      'Desenvolver segurança, clareza expressiva e capacidade de persuasão ética em apresentações académicas, profissionais, institucionais e cerimoniais.',
    targetAudience:
      'Líderes comunitários, gestores, docentes, estudantes universitários e mestres-de-cerimónia.',
    certification: 'Certificado de Aperfeiçoamento em Oratória e Expressão Oral.',
    modules: [
      {
        index: 'I',
        title: 'Voz, Dicção e Postura Corporal',
        topics: 'Projecção vocal, pausa estratégica, ritmo e presença visual em palco.',
      },
      {
        index: 'II',
        title: 'Arquitectura do Discurso Persuasivo',
        topics: 'Abertura de impacto, organização argumentativa e fecho memorável.',
      },
      {
        index: 'III',
        title: 'Gestão do Nervosismo e Improviso',
        topics: 'Respiração aplicada, reacção a perguntas difíceis e raciocínio rápido.',
      },
      {
        index: 'IV',
        title: 'Tribuna Prática e Avaliação em Vídeo',
        topics: 'Apresentações gravadas com feedback individualizado dos formadores.',
      },
    ],
  },
  {
    id: 'locucao-radio-tv',
    code: '03',
    title: 'Locução, Rádio e Apresentação de TV',
    category: 'Oratória e Voz',
    duration: '4 Meses',
    workload: '120 Horas',
    modality: 'Presencial',
    scheduleOptions: ['Laboral (14h00 – 16h30)', 'Sábados (08h30 – 13h00)'],
    summary:
      'Leitura interpretativa ao microfone, condução de programas de rádio, teleprompter, moderação de debates e linguagem audiovisual em estúdio.',
    objective:
      'Preparar locutores e apresentadores com domínio técnico do microfone, naturalidade diante das câmaras e precisão na transmissão ao vivo.',
    targetAudience:
      'Talentos vocais, animadores culturais, estudantes de comunicação e locutores em início de carreira.',
    certification: 'Certificado Prático em Locução e Apresentação Audiovisual.',
    modules: [
      {
        index: 'I',
        title: 'Linguagem Radiofónica e Trabalho de Microfone',
        topics: 'Modulação, entoação noticiosa, locução comercial e ritmo de antena.',
      },
      {
        index: 'II',
        title: 'Escrita para Ouvido e Guiões de Programa',
        topics: 'Síntese oral, escaleta, alinhamento de bloco e transições musicais.',
      },
      {
        index: 'III',
        title: 'Postura em Câmara e Teleprompter',
        topics: 'Enquadramento, contacto visual com a lente e fluidez em noticiário televisivo.',
      },
      {
        index: 'IV',
        title: 'Simulação de Emissão ao Vivo',
        topics: 'Gravação de portfólio em áudio e vídeo para apresentação profissional.',
      },
    ],
  },
  {
    id: 'comunicacao-digital',
    code: '04',
    title: 'Comunicação Digital e Gestão de Redes',
    category: 'Digital e Imagem',
    duration: '3 Meses',
    workload: '72 Horas',
    modality: 'Híbrido',
    scheduleOptions: ['Pós-Laboral (18h00 – 20h00)', 'Sábados (09h00 – 12h00)'],
    summary:
      'Estratégia editorial para redes sociais, redacção persuasiva, identidade institucional online e análise clara de métricas de alcance e interacção.',
    objective:
      'Capacitar profissionais a planear e gerir a presença digital de marcas, instituições públicas e projectos culturais com coerência visual e verbal.',
    targetAudience:
      'Empreendedores, técnicos de marketing, gestores de comunidade e criadores digitais.',
    certification: 'Certificado em Estratégia e Comunicação Digital.',
    modules: [
      {
        index: 'I',
        title: 'Estratégia Editorial e Posicionamento',
        topics: 'Tom de voz, definição de públicos, calendário editorial e consistência de marca.',
      },
      {
        index: 'II',
        title: 'Redacção Digital e Narrativa Visual',
        topics: 'Textos claros para ecrã, roteiros curtos e hierarquia de informação.',
      },
      {
        index: 'III',
        title: 'Gestão de Comunidade e Reputação',
        topics: 'Moderação de comentários, atendimento público e resposta em situações sensíveis.',
      },
      {
        index: 'IV',
        title: 'Relatórios e Mensuração de Resultados',
        topics: 'Indicadores de desempenho, leitura crítica de métricas e optimização mensal.',
      },
    ],
  },
  {
    id: 'relacoes-publicas-protocolo',
    code: '05',
    title: 'Relações Públicas e Protocolo Institucional',
    category: 'Empresarial',
    duration: '3 Meses',
    workload: '90 Horas',
    modality: 'Presencial',
    scheduleOptions: ['Laboral (09h00 – 12h00)', 'Pós-Laboral (17h30 – 19h30)'],
    summary:
      'Organização de eventos oficiais, precedências, etiqueta institucional, correspondência diplomática e gestão da imagem de organizações.',
    objective:
      'Dotar quadros técnicos e administrativos das competências essenciais para representar instituições com rigor protocolar e diplomacia comunicacional.',
    targetAudience:
      'Assistentes de direcção, equipas de protocolo, relações-públicas e quadros institucionais.',
    certification: 'Certificado em Relações Públicas e Protocolo de Estado e Empresarial.',
    modules: [
      {
        index: 'I',
        title: 'Fundamentos das Relações Públicas',
        topics: 'Mapeamento de públicos internos e externos, identidade e cultura organizacional.',
      },
      {
        index: 'II',
        title: 'Cerimonial, Precedências e Etiqueta',
        topics: 'Ordenação de mesas, símbolos oficiais, recepção de delegações e trajar institucional.',
      },
      {
        index: 'III',
        title: 'Planeamento e Produção de Eventos',
        topics: 'Roteiro cerimonial, logística de sala, convites e acompanhamento pós-evento.',
      },
      {
        index: 'IV',
        title: 'Redacção Oficial e Correspondência',
        topics: 'Notas de imprensa, ofícios, convites protocolares e atas executivas.',
      },
    ],
  },
  {
    id: 'assessoria-imprensa-crise',
    code: '06',
    title: 'Assessoria de Imprensa e Comunicação de Crise',
    category: 'Empresarial',
    duration: '6 Semanas',
    workload: '42 Horas',
    modality: 'Intensivo',
    scheduleOptions: ['Pós-Laboral (17h30 – 20h00)', 'Sábados (09h00 – 13h00)'],
    summary:
      'Relacionamento com órgãos de comunicação social, elaboração de comunicados, preparação de porta-vozes e gestão serena de crises de imagem.',
    objective:
      'Preparar equipas para antecipar riscos reputacionais, dialogar de forma transparente com a imprensa e manter a confiança pública sob pressão.',
    targetAudience:
      'Directores de comunicação, porta-vozes, consultores e responsáveis institucionais.',
    certification: 'Certificado Intensivo em Assessoria de Imprensa e Gestão de Crise.',
    modules: [
      {
        index: 'I',
        title: 'Dinâmica das Redacções e Kit de Imprensa',
        topics: 'Como construir relações profissionais com jornalistas e redigir press releases eficazes.',
      },
      {
        index: 'II',
        title: 'Treino de Porta-Vozes (Media Training)',
        topics: 'Mensagens-chave, respostas claras e postura diante de entrevistas exigentes.',
      },
      {
        index: 'III',
        title: 'Plano de Prevenção e Resposta a Crises',
        topics: 'Mapeamento de cenários, cadeia de aprovação e comunicação com públicos afectados.',
      },
    ],
  },
  {
    id: 'oratoria-summa',
    code: '07',
    title: 'Oratória Summa',
    category: 'Oratória e Voz',
    duration: '12 Semanas',
    workload: '72 Horas',
    modality: 'Presencial',
    scheduleOptions: ['Pós-Laboral (17h30 – 20h00)', 'Sábados (08h30 – 12h30)'],
    summary:
      'Programa avançado e integral de eloquência, retórica clássica, argumentação de alto nível, presença de tribuna e domínio vocal em grandes auditórios.',
    objective:
      'Elevar a expressão oral ao grau de excelência, preparando oradores, líderes e formadores para discursos solenes, debates exigentes, mediação e liderança pública.',
    targetAudience:
      'Executivos, docentes, advogados, líderes institucionais, pastores, estudantes finalistas e ex-formandos de oratória.',
    certification: 'Certificado de Excelência em Oratória Summa emitido pela Academia Ateneu da Comunicação.',
    modules: [
      {
        index: 'I',
        title: 'Retórica Clássica e Estrutura Magistral',
        topics: 'Ethos, pathos e logos aplicados a discursos institucionais, académicos e cerimoniais.',
      },
      {
        index: 'II',
        title: 'Domínio Vocal, Ritmo e Interpretação',
        topics: 'Respiração de apoio, colocação de voz, modulação expressiva e gestão do silêncio.',
      },
      {
        index: 'III',
        title: 'Argumentação, Dialéctica e Debate',
        topics: 'Defesa firme de ideias, identificação de falácias e réplicas serenas sob pressão.',
      },
      {
        index: 'IV',
        title: 'Oratória Solene e Apresentação Final',
        topics: 'Condução de palestras e cerimónias magnas com avaliação individual gravada em tribuna.',
      },
    ],
  },
  {
    id: 'higiene-seguranca-trabalho',
    code: '08',
    title: 'Higiene e Segurança no Trabalho',
    category: 'Segurança e Saúde',
    duration: '3 Meses',
    workload: '96 Horas',
    modality: 'Presencial',
    scheduleOptions: ['Laboral (09h00 – 12h00)', 'Pós-Laboral (17h30 – 20h00)', 'Sábados (08h30 – 13h00)'],
    summary:
      'Prevenção de acidentes laborais, identificação e avaliação de riscos profissionais, ergonomia, uso correcto de EPI, sinalização e planos de emergência.',
    objective:
      'Capacitar técnicos, supervisores e trabalhadores para promover ambientes laborais saudáveis, seguros e conformes às normas de segurança vigentes em Moçambique.',
    targetAudience:
      'Supervisores, técnicos operacionais, encarregados de obra, equipas industriais, recursos humanos e jovens à procura de qualificação profissional.',
    certification: 'Certificado de Formação Profissional em Higiene e Segurança no Trabalho.',
    modules: [
      {
        index: 'I',
        title: 'Legislação e Fundamentos da Prevenção',
        topics: 'Conceitos de perigo e risco, deveres do empregador e do trabalhador e cultura de prevenção.',
      },
      {
        index: 'II',
        title: 'Avaliação de Riscos e Ergonomia',
        topics: 'Riscos físicos, químicos, biológicos e ergonómicos em escritórios, fábricas e estaleiros.',
      },
      {
        index: 'III',
        title: 'Equipamentos de Protecção e Sinalização',
        topics: 'Selecção, utilização e conservação de EPI/EPC, cores e sinais obrigatórios de segurança.',
      },
      {
        index: 'IV',
        title: 'Emergência, Primeiros Socorros e Comunicação de Risco',
        topics: 'Planos de evacuação, prevenção de incêndios, actuação inicial e sensibilização eficaz das equipas.',
      },
    ],
  },
];

export interface Pillar {
  index: string;
  title: string;
  description: string;
}

export const PILLARS: Pillar[] = [
  {
    index: '01.',
    title: 'Rigor Ético e Editorial',
    description:
      'A palavra exige responsabilidade. Formamos comunicadores comprometidos com a exactidão dos factos, a clareza da língua portuguesa e a ética profissional.',
  },
  {
    index: '02.',
    title: 'Prática de Estúdio e Tribuna',
    description:
      'Cada módulo articula fundamentos teóricos com exercícios contínuos de leitura, escrita, entrevista, microfone e apresentação em público.',
  },
  {
    index: '03.',
    title: 'Liderança e Identidade Local',
    description:
      'Uma formação enraizada na realidade social, cultural e institucional de Maputo e de Moçambique, aberta às exigências globais da comunicação.',
  },
];

export interface MethodologyStep {
  index: string;
  title: string;
  detail: string;
}

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    index: '01',
    title: 'Fundamentos',
    detail: 'Conceitos essenciais de linguagem, retórica, ética e teoria da comunicação aplicados ao contexto profissional.',
  },
  {
    index: '02',
    title: 'Laboratório',
    detail: 'Oficinas orientadas de redacção, dicção, respiração vocal, guião e leitura crítica de notícias e discursos.',
  },
  {
    index: '03',
    title: 'Simulação',
    detail: 'Entrevistas, conferências de imprensa, moderação de painéis e gravações práticas avaliadas em grupo.',
  },
  {
    index: '04',
    title: 'Certificação',
    detail: 'Apresentação de trabalho final perante júri docente e emissão de certificado oficial pela Academia.',
  },
];

export interface CohortSession {
  id: string;
  courseId: string;
  courseTitle: string;
  regime: 'Laboral' | 'Pós-Laboral' | 'Sábados';
  schedule: string;
  startDate: string;
  duration: string;
  availability: 'Inscrições abertas' | 'Últimas vagas' | 'Lista de interesse';
}

export const COHORT_SESSIONS: CohortSession[] = [
  {
    id: 'turma-jor-pl',
    courseId: 'jornalismo-multimedia',
    courseTitle: 'Jornalismo e Reportagem Multimédia',
    regime: 'Pós-Laboral',
    schedule: 'Seg, Qua e Sex · 17h30 – 20h00',
    startDate: '18 Jan 2027',
    duration: '6 Meses',
    availability: 'Inscrições abertas',
  },
  {
    id: 'turma-ora-sab',
    courseId: 'oratoria-retorica',
    courseTitle: 'Oratória, Retórica e Falar em Público',
    regime: 'Sábados',
    schedule: 'Sábados · 08h30 – 12h30',
    startDate: '23 Jan 2027',
    duration: '8 Semanas',
    availability: 'Últimas vagas',
  },
  {
    id: 'turma-loc-lab',
    courseId: 'locucao-radio-tv',
    courseTitle: 'Locução, Rádio e Apresentação de TV',
    regime: 'Laboral',
    schedule: 'Ter e Qui · 14h00 – 16h30',
    startDate: '02 Fev 2027',
    duration: '4 Meses',
    availability: 'Inscrições abertas',
  },
  {
    id: 'turma-dig-pl',
    courseId: 'comunicacao-digital',
    courseTitle: 'Comunicação Digital e Gestão de Redes',
    regime: 'Pós-Laboral',
    schedule: 'Ter e Qui · 18h00 – 20h00',
    startDate: '09 Fev 2027',
    duration: '3 Meses',
    availability: 'Inscrições abertas',
  },
  {
    id: 'turma-rp-lab',
    courseId: 'relacoes-publicas-protocolo',
    courseTitle: 'Relações Públicas e Protocolo Institucional',
    regime: 'Laboral',
    schedule: 'Seg e Qua · 09h00 – 12h00',
    startDate: '15 Fev 2027',
    duration: '3 Meses',
    availability: 'Últimas vagas',
  },
  {
    id: 'turma-cri-sab',
    courseId: 'assessoria-imprensa-crise',
    courseTitle: 'Assessoria de Imprensa e Comunicação de Crise',
    regime: 'Sábados',
    schedule: 'Sábados · 09h00 – 13h00',
    startDate: '27 Fev 2027',
    duration: '6 Semanas',
    availability: 'Lista de interesse',
  },
  {
    id: 'turma-summa-pl',
    courseId: 'oratoria-summa',
    courseTitle: 'Oratória Summa',
    regime: 'Pós-Laboral',
    schedule: 'Ter e Qui · 17h30 – 20h00',
    startDate: '04 Fev 2027',
    duration: '12 Semanas',
    availability: 'Inscrições abertas',
  },
  {
    id: 'turma-hst-sab',
    courseId: 'higiene-seguranca-trabalho',
    courseTitle: 'Higiene e Segurança no Trabalho',
    regime: 'Sábados',
    schedule: 'Sábados · 08h30 – 13h00',
    startDate: '06 Fev 2027',
    duration: '3 Meses',
    availability: 'Inscrições abertas',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Quais são os documentos necessários para formalizar a matrícula?',
    answer:
      'Para concluir a inscrição presencial na secretaria, traga cópia do Bilhete de Identidade ou Passaporte, duas fotografias tipo passe e comprovativo de habilitações literárias. A pré-inscrição feita nesta página reserva a prioridade de contacto.',
  },
  {
    question: 'Os cursos destinam-se apenas a quem já trabalha em comunicação?',
    answer:
      'Não. As turmas acolhem tanto iniciantes e estudantes à procura da primeira base sólida quanto profissionais de outras áreas que pretendem melhorar a expressão oral, a escrita institucional ou a presença nos media.',
  },
  {
    question: 'É emitido certificado no final da formação?',
    answer:
      'Sim. Os formandos que concluam a carga horária mínima prevista e sejam aprovados na avaliação prática final recebem certificado emitido pela Academia Ateneu da Comunicação.',
  },
  {
    question: 'Como posso obter informações sobre propinas e modalidades de pagamento?',
    answer:
      'As condições financeiras e planos de pagamento variam conforme a duração e o regime do curso. Pode solicitá-los directamente na secretaria no Bairro Patrice Lumumba, Rua U, nr 32, pelo telefone +258 83 385 8129 ou através do e-mail acatneudacomunicacao@yahoo.com.',
  },
];

export interface CertificateRecord {
  id: string;
  shortKey: string;
  queryCode: string;
  code: string;
  holderName: string;
  course: string;
  workload: string;
  startDate: string;
  endDate: string;
  issueDate: string;
  status: 'Autêntico';
  institution: {
    name: string;
    location: string;
    contact: string;
    email: string;
  };
}

export interface QrEntry {
  id: string;
  index: string;
  shortKey: string;
  title: string;
  subtitle: string;
  code: string;
  queryCode: string;
  period: string;
  note: string;
}

export const PUBLIC_SITE_URL =
  'https://academia-ateneu-da-comunicacao-d519ripez-gabriel3-bb52.vercel.app';
export const HOLDER_PORTFOLIO_CODE = 'CSG2026';
export const HOLDER_PORTFOLIO_SHORT_KEY = '3';

export const CERTIFICATES: CertificateRecord[] = [
  {
    id: 'cert-osmm-0099',
    shortKey: '1',
    queryCode: 'OSMM0099',
    code: 'OSMM 0099',
    holderName: 'Comiche dos Santos Gabriel',
    course: 'Oratória Summa',
    workload: '92 horas',
    startDate: '06/01/2026',
    endDate: '27/01/2026',
    issueDate: '25/02/2026',
    status: 'Autêntico',
    institution: {
      name: INSTITUTION.name,
      location: INSTITUTION.locationFull,
      contact: INSTITUTION.phoneDisplay,
      email: INSTITUTION.email,
    },
  },
  {
    id: 'cert-hst-0321',
    shortKey: '2',
    queryCode: 'HST0321',
    code: 'HST0321',
    holderName: 'Comiche dos Santos Gabriel',
    course: 'Higiene e Segurança no Trabalho',
    workload: '92 horas',
    startDate: '03/02/2026',
    endDate: '24/02/2026',
    issueDate: '25/02/2026',
    status: 'Autêntico',
    institution: {
      name: INSTITUTION.name,
      location: INSTITUTION.locationFull,
      contact: INSTITUTION.phoneDisplay,
      email: INSTITUTION.email,
    },
  },
];

export const QR_ENTRIES: QrEntry[] = [
  {
    id: 'qr-osmm-0099',
    index: '01',
    shortKey: '1',
    title: 'Oratória Summa',
    subtitle: 'Comiche dos Santos Gabriel',
    code: 'OSMM 0099',
    queryCode: 'OSMM0099',
    period: '06/01/2026 – 27/01/2026',
    note: 'Valida o certificado individual do curso de Oratória Summa.',
  },
  {
    id: 'qr-hst-0321',
    index: '02',
    shortKey: '2',
    title: 'Higiene e Segurança no Trabalho',
    subtitle: 'Comiche dos Santos Gabriel',
    code: 'HST0321',
    queryCode: 'HST0321',
    period: '03/02/2026 – 24/02/2026',
    note: 'Valida o certificado individual do curso de Higiene e Segurança no Trabalho.',
  },
  {
    id: 'qr-csg-2026',
    index: '03',
    shortKey: HOLDER_PORTFOLIO_SHORT_KEY,
    title: 'Registo Académico Completo',
    subtitle: 'Comiche dos Santos Gabriel',
    code: HOLDER_PORTFOLIO_CODE,
    queryCode: HOLDER_PORTFOLIO_CODE,
    period: 'Emissão: 25/02/2026',
    note: 'Abre a verificação consolidada com ambos os certificados emitidos ao titular.',
  },
];

export function normalizeCode(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
}

export function findCertificateByCode(raw: string): CertificateRecord | null {
  const normalized = normalizeCode(raw);
  if (!normalized) return null;
  return (
    CERTIFICATES.find(
      (cert) =>
        normalizeCode(cert.code) === normalized ||
        normalizeCode(cert.queryCode) === normalized ||
        cert.shortKey === normalized
    ) ?? null
  );
}

export function isHolderPortfolioCode(raw: string): boolean {
  const normalized = normalizeCode(raw);
  return (
    normalized === normalizeCode(HOLDER_PORTFOLIO_CODE) ||
    normalized === HOLDER_PORTFOLIO_SHORT_KEY
  );
}

export function buildShortValidationUrl(baseUrl: string, shortKey: string): string {
  const cleanBase = baseUrl.trim().replace(/\/+$/, '');
  return `${cleanBase}/?v=${encodeURIComponent(shortKey)}`;
}

