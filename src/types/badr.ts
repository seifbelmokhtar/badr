export type RouteId =
  | 'home'
  | 'about'
  | 'individuals'
  | 'agriculture'
  | 'businesses'
  | 'cards'
  | 'digital'
  | 'simulations'
  | 'client'
  | 'news'
  | 'publications'
  | 'branches'
  | 'contact'
  | 'careers'
  | 'brand'
  | 'admin-login'
  | 'admin'
  | 'admin-editor';

export type Language = 'ar' | 'fr' | 'en';

export type ContentStatus = 'published' | 'draft' | 'review' | 'open';

export type EditorEntityType = 'news' | 'branch' | 'publication' | 'career';

export type EnquiryStatus = 'new' | 'reviewed';

export type ApplicationStatus = 'new' | 'reviewed' | 'shortlisted';

export type SimulationKind = 'agricultural' | 'housing' | 'savings' | 'business';

export interface NewsArticle {
  id: string;
  titleAr: string;
  titleFr: string;
  titleEn: string;
  category: 'بيانات صحفية' | 'تمويل فلاحي' | 'خدمات رقمية' | 'مؤسسات' | 'حوكمة';
  date: string;
  displayDateAr: string;
  summaryAr: string;
  summaryFr: string;
  summaryEn: string;
  bodyAr: string;
  bodyFr?: string;
  bodyEn?: string;
  image: string;
  status: ContentStatus;
  featured?: boolean;
}

export interface PublicationItem {
  id: string;
  titleAr: string;
  titleFr?: string;
  titleEn?: string;
  category: 'تقارير سنوية' | 'بيانات مالية' | 'أدلة وكتيبات';
  year: string;
  badgeLabel: string;
  summaryAr: string;
  summaryFr?: string;
  summaryEn?: string;
  fileSize: string;
  pages: number;
  status: ContentStatus;
  updatedAt: string;
}

export interface BranchItem {
  id: string;
  code: string;
  wilayaCode: string;
  wilayaName: string;
  nameAr: string;
  nameFr?: string;
  nameEn?: string;
  addressAr: string;
  phone: string;
  hoursAr: string;
  type: 'open' | 'agri';
  typeLabelAr: string;
  mapX: number;
  mapY: number;
  status: ContentStatus;
  updatedAt: string;
}

export interface CareerItem {
  id: string;
  ref: string;
  locationAr: string;
  titleAr: string;
  titleFr?: string;
  titleEn?: string;
  requirementsAr: string;
  descriptionAr: string;
  contractType: string;
  deadline: string;
  status: ContentStatus;
  updatedAt: string;
}

export interface EnquiryItem {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  category: string;
  message: string;
  createdAt: string;
  status: EnquiryStatus;
}

export interface JobApplicationItem {
  id: string;
  jobId: string;
  jobRef: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  note: string;
  submittedAt: string;
  status: ApplicationStatus;
}

export interface SimulationRecord {
  id: string;
  kind: SimulationKind;
  title: string;
  amount: number;
  years: number;
  ratePct: number;
  monthlyValue: number;
  totalValue: number;
  interestOrGain: number;
  meta: string;
  createdAt: string;
}

export interface ClientProfile {
  fullName: string;
  email: string;
  phone: string;
  clientId: string;
  wilayaName: string;
  branchCode: string;
  branchName: string;
}

export interface ClientAccount {
  id: string;
  labelAr: string;
  labelFr: string;
  labelEn: string;
  rib: string;
  balance: number;
  currency: 'DA';
  type: 'checking' | 'savings' | 'agri';
}

export interface ClientTransaction {
  id: string;
  accountId: string;
  label: string;
  category: 'transfer' | 'card' | 'income' | 'agri' | 'bill';
  amount: number;
  date: string;
  reference?: string;
  status?: 'settled' | 'pending';
  counterparty?: string;
}

export interface ClientCardState {
  id: string;
  brand: string;
  tier: string;
  masked: string;
  holderName?: string;
  expiry?: string;
  monthlySpend?: number;
  weeklyLimit: number;
  frozen: boolean;
  onlineEnabled: boolean;
  smsAlerts: boolean;
  contactlessEnabled?: boolean;
  internationalEnabled?: boolean;
}

export interface ClientBeneficiary {
  id: string;
  name: string;
  bankName: string;
  rib: string;
  alias: string;
  addedAt: string;
}

export interface ClientSecurityState {
  twoFactorEnabled: boolean;
  loginAlerts: boolean;
  lastLogin: string;
}

export interface EditorTarget {
  type: EditorEntityType;
  id?: string;
}

export interface ContactPreset {
  category?: string;
  message?: string;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'success' | 'info' | 'error';
}
