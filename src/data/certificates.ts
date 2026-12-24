import { INSTITUTION } from './academyData';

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
