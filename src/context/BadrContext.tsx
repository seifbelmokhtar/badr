import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  BADR_IMAGES,
  INITIAL_APPLICATIONS,
  INITIAL_BRANCHES,
  INITIAL_CAREERS,
  INITIAL_ENQUIRIES,
  INITIAL_NEWS,
  INITIAL_PUBLICATIONS,
  UI_COPY,
} from '../data/seedData';
import {
  ApplicationStatus,
  BranchItem,
  CareerItem,
  ClientAccount,
  ClientBeneficiary,
  ClientCardState,
  ClientProfile,
  ClientSecurityState,
  ClientTransaction,
  ContactPreset,
  EditorTarget,
  EnquiryItem,
  JobApplicationItem,
  Language,
  NewsArticle,
  PublicationItem,
  RouteId,
  SimulationKind,
  SimulationRecord,
  ToastItem,
} from '../types/badr';

const STORAGE_KEY = 'badr_portal_state_v5';

const VALID_ROUTES: RouteId[] = [
  'home',
  'about',
  'individuals',
  'agriculture',
  'businesses',
  'cards',
  'digital',
  'simulations',
  'client',
  'news',
  'publications',
  'branches',
  'contact',
  'careers',
  'brand',
  'admin-login',
  'admin',
  'admin-editor',
];

const INITIAL_CLIENT_PROFILE: ClientProfile = {
  fullName: 'نادية بن يوسف',
  email: 'n.benyoucef@badr-client.dz',
  phone: '0550 24 18 90',
  clientId: 'CL-27-048291',
  wilayaName: 'مستغانم (27)',
  branchCode: 'AG-866',
  branchName: 'وكالة مستغانم الرئيسية — ساحة الثقافة',
};

const INITIAL_CLIENT_ACCOUNTS: ClientAccount[] = [
  {
    id: 'acc-chk',
    labelAr: 'الحساب الجاري (Chèque)',
    labelFr: 'Compte Chèque',
    labelEn: 'Checking Account',
    rib: '003 00866 0004829104 72',
    balance: 485600,
    currency: 'DA',
    type: 'checking',
  },
  {
    id: 'acc-sav',
    labelAr: 'دفتر الادخار (Épargne)',
    labelFr: 'Livret d’Épargne',
    labelEn: 'Savings Account',
    rib: '003 00866 0004829108 41',
    balance: 1240000,
    currency: 'DA',
    type: 'savings',
  },
  {
    id: 'acc-agri',
    labelAr: 'حساب الاستغلال الفلاحي (سيدي لخضر)',
    labelFr: 'Compte Exploitation Agricole (Sidi Lakhdar)',
    labelEn: 'Agricultural Account (Sidi Lakhdar)',
    rib: '003 00867 0004829112 19',
    balance: 730000,
    currency: 'DA',
    type: 'agri',
  },
];

const INITIAL_CLIENT_TRANSACTIONS: ClientTransaction[] = [
  {
    id: 'tx-1',
    accountId: 'acc-chk',
    label: 'تحويل الراتب الشهري',
    category: 'income',
    amount: 145000,
    date: '2026-12-20',
    reference: 'VIR-20261220-8412',
    status: 'settled',
    counterparty: 'الشركة الوطنية للتجهيز',
  },
  {
    id: 'tx-2',
    accountId: 'acc-chk',
    label: 'دفع إلكتروني — سونلغاز',
    category: 'bill',
    amount: -8400,
    date: '2026-12-18',
    reference: 'EPM-20261218-3091',
    status: 'settled',
    counterparty: 'SONELGAZ E-Paiement',
  },
  {
    id: 'tx-3',
    accountId: 'acc-chk',
    label: 'سحب موزع آلي DAB — مستغانم (866)',
    category: 'card',
    amount: -20000,
    date: '2026-12-15',
    reference: 'DAB-20261215-1184',
    status: 'settled',
    counterparty: 'DAB BADR Mostaganem 866',
  },
  {
    id: 'tx-7',
    accountId: 'acc-chk',
    label: 'اقتطاع اشتراك اتصالات الجزائر — مستغانم',
    category: 'bill',
    amount: -3200,
    date: '2026-12-22',
    reference: 'PRE-20261222-5509',
    status: 'pending',
    counterparty: 'Algérie Télécom — 27',
  },
  {
    id: 'tx-4',
    accountId: 'acc-sav',
    label: 'إيداع ادخار شهري منتظم',
    category: 'transfer',
    amount: 40000,
    date: '2026-12-12',
    reference: 'INT-20261212-7740',
    status: 'settled',
    counterparty: 'Compte Chèque',
  },
  {
    id: 'tx-5',
    accountId: 'acc-agri',
    label: 'تمويل مستلزمات السقي والأسمدة',
    category: 'agri',
    amount: -95000,
    date: '2026-12-09',
    reference: 'AGR-20261209-6023',
    status: 'settled',
    counterparty: 'تعاونية الفلاحة — عين تادلس',
  },
  {
    id: 'tx-6',
    accountId: 'acc-agri',
    label: 'عائد مبيعات موسم الحمضيات — ماسرة',
    category: 'income',
    amount: 260000,
    date: '2026-12-02',
    reference: 'VIR-20261202-4918',
    status: 'settled',
    counterparty: 'بساتين الحمضيات — ماسرة (27)',
  },
];

const INITIAL_CLIENT_CARDS: ClientCardState[] = [
  {
    id: 'cc-1',
    brand: 'BADR CIB GOLD',
    tier: 'Gold',
    masked: '•••• •••• •••• 8821',
    holderName: 'NADIA BENYOUCEF',
    expiry: '09/29',
    monthlySpend: 38400,
    weeklyLimit: 100000,
    frozen: false,
    onlineEnabled: true,
    smsAlerts: true,
    contactlessEnabled: true,
    internationalEnabled: false,
  },
  {
    id: 'cc-2',
    brand: 'BADR BUSINESS',
    tier: 'Business',
    masked: '•••• •••• •••• 3390',
    holderName: 'NADIA BENYOUCEF',
    expiry: '11/28',
    monthlySpend: 92000,
    weeklyLimit: 200000,
    frozen: false,
    onlineEnabled: true,
    smsAlerts: true,
    contactlessEnabled: true,
    internationalEnabled: true,
  },
];

const INITIAL_CLIENT_BENEFICIARIES: ClientBeneficiary[] = [
  {
    id: 'ben-1',
    name: 'مراد بن علي',
    bankName: 'CPA — القرض الشعبي الجزائري',
    rib: '00400112000914281533',
    alias: 'الممون الرئيسي',
    addedAt: '2026-11-12',
  },
  {
    id: 'ben-2',
    name: 'سارة حداد',
    bankName: 'BADR — بنك الفلاحة والتنمية الريفية (مستغانم)',
    rib: '00300867000419283761',
    alias: 'شريك استثماري — سيدي لخضر',
    addedAt: '2026-10-28',
  },
  {
    id: 'ben-3',
    name: 'شركة أطلس للتجهيز الفلاحي',
    bankName: 'BNA — البنك الوطني الجزائري',
    rib: '00100604000283719204',
    alias: 'معدات السقي — عين تادلس',
    addedAt: '2026-09-14',
  },
];

const INITIAL_CLIENT_SECURITY: ClientSecurityState = {
  twoFactorEnabled: true,
  loginAlerts: true,
  lastLogin: '2026-12-23 · 08:42',
};

const INITIAL_SIMULATIONS: SimulationRecord[] = [
  {
    id: 'sim-1',
    kind: 'agricultural',
    title: 'تمويل مشروع سقي حديث (التحدي)',
    amount: 5000000,
    years: 5,
    ratePct: 4,
    monthlyValue: 92083,
    totalValue: 5524957,
    interestOrGain: 524957,
    meta: 'Ettahadi · 4.0% · 5 years',
    createdAt: '2026-12-19',
  },
  {
    id: 'sim-2',
    kind: 'savings',
    title: 'خطة ادخار عائلية لـ 4 سنوات',
    amount: 200000,
    years: 4,
    ratePct: 3.5,
    monthlyValue: 25000,
    totalValue: 1511620,
    interestOrGain: 111620,
    meta: 'Savings · 3.5% · +25,000 DA/month',
    createdAt: '2026-12-14',
  },
];

function parseHashRoute(): RouteId {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0] as RouteId;
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

function sanitizeImage(src: string | undefined, fallback: string): string {
  if (!src || src.includes('googleusercontent.com/aida/')) return fallback;
  return src;
}

interface PersistedState {
  news: NewsArticle[];
  publications: PublicationItem[];
  branches: BranchItem[];
  careers: CareerItem[];
  enquiries: EnquiryItem[];
  applications: JobApplicationItem[];
  adminAuthenticated: boolean;
  language: Language;
  clientAuthenticated: boolean;
  clientProfile: ClientProfile;
  clientAccounts: ClientAccount[];
  clientTransactions: ClientTransaction[];
  clientCards: ClientCardState[];
  clientBeneficiaries: ClientBeneficiary[];
  clientSecurity: ClientSecurityState;
  savedSimulations: SimulationRecord[];
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        news: parsed.news?.length
          ? parsed.news.map((n) => ({
              ...n,
              image: sanitizeImage(n.image, BADR_IMAGES.agriModernIrrigation),
            }))
          : INITIAL_NEWS,
        publications: parsed.publications?.length ? parsed.publications : INITIAL_PUBLICATIONS,
        branches: parsed.branches?.length ? parsed.branches : INITIAL_BRANCHES,
        careers: parsed.careers?.length ? parsed.careers : INITIAL_CAREERS,
        enquiries: parsed.enquiries ?? INITIAL_ENQUIRIES,
        applications: parsed.applications ?? INITIAL_APPLICATIONS,
        adminAuthenticated: Boolean(parsed.adminAuthenticated),
        language: parsed.language ?? 'ar',
        clientAuthenticated: Boolean(parsed.clientAuthenticated),
        clientProfile: parsed.clientProfile ?? INITIAL_CLIENT_PROFILE,
        clientAccounts: parsed.clientAccounts?.length ? parsed.clientAccounts : INITIAL_CLIENT_ACCOUNTS,
        clientTransactions: (parsed.clientTransactions ?? INITIAL_CLIENT_TRANSACTIONS).map((t, i) => ({
          ...t,
          reference: t.reference ?? `TXN-${t.date.replace(/-/g, '')}-${1000 + i}`,
          status: t.status ?? 'settled',
        })),
        clientCards: (parsed.clientCards?.length ? parsed.clientCards : INITIAL_CLIENT_CARDS).map((c) => ({
          ...c,
          holderName: c.holderName ?? (parsed.clientProfile?.fullName || 'NADIA BENYOUCEF').toUpperCase(),
          expiry: c.expiry ?? '09/29',
          monthlySpend: c.monthlySpend ?? 32000,
          contactlessEnabled: c.contactlessEnabled ?? true,
          internationalEnabled: c.internationalEnabled ?? false,
        })),
        clientBeneficiaries: parsed.clientBeneficiaries?.length
          ? parsed.clientBeneficiaries
          : INITIAL_CLIENT_BENEFICIARIES,
        clientSecurity: parsed.clientSecurity ?? INITIAL_CLIENT_SECURITY,
        savedSimulations: parsed.savedSimulations ?? INITIAL_SIMULATIONS,
      };
    }
  } catch {
    // ignore corrupted storage
  }
  return {
    news: INITIAL_NEWS,
    publications: INITIAL_PUBLICATIONS,
    branches: INITIAL_BRANCHES,
    careers: INITIAL_CAREERS,
    enquiries: INITIAL_ENQUIRIES,
    applications: INITIAL_APPLICATIONS,
    adminAuthenticated: false,
    language: 'ar',
    clientAuthenticated: false,
    clientProfile: INITIAL_CLIENT_PROFILE,
    clientAccounts: INITIAL_CLIENT_ACCOUNTS,
    clientTransactions: INITIAL_CLIENT_TRANSACTIONS,
    clientCards: INITIAL_CLIENT_CARDS,
    clientBeneficiaries: INITIAL_CLIENT_BENEFICIARIES,
    clientSecurity: INITIAL_CLIENT_SECURITY,
    savedSimulations: INITIAL_SIMULATIONS,
  };
}

interface NavigateOptions {
  branchQuery?: string;
  branchType?: 'all' | 'open' | 'agri';
  newsId?: string;
  contactPreset?: ContactPreset;
  simulationKind?: SimulationKind;
}

interface BadrContextValue {
  route: RouteId;
  navigate: (to: RouteId, options?: NavigateOptions) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  tr: (ar: string, fr: string, en: string) => string;
  copy: (typeof UI_COPY)['ar'];
  news: NewsArticle[];
  publications: PublicationItem[];
  branches: BranchItem[];
  careers: CareerItem[];
  enquiries: EnquiryItem[];
  applications: JobApplicationItem[];
  branchSearchPreset: string;
  setBranchSearchPreset: (q: string) => void;
  branchTypePreset: 'all' | 'open' | 'agri' | null;
  clearBranchTypePreset: () => void;
  selectedNewsId: string | null;
  clearSelectedNewsId: () => void;
  contactPreset: ContactPreset | null;
  clearContactPreset: () => void;
  simulationKindPreset: SimulationKind | null;
  clearSimulationKindPreset: () => void;
  adminAuthenticated: boolean;
  loginAdmin: () => void;
  logoutAdmin: () => void;
  editorTarget: EditorTarget;
  openEditor: (target: EditorTarget) => void;
  upsertNews: (item: NewsArticle) => void;
  deleteNews: (id: string) => void;
  upsertBranch: (item: BranchItem) => void;
  deleteBranch: (id: string) => void;
  upsertPublication: (item: PublicationItem) => void;
  deletePublication: (id: string) => void;
  upsertCareer: (item: CareerItem) => void;
  deleteCareer: (id: string) => void;
  addEnquiry: (entry: Omit<EnquiryItem, 'id' | 'createdAt' | 'status'>) => void;
  markEnquiryReviewed: (id: string) => void;
  deleteEnquiry: (id: string) => void;
  addJobApplication: (app: Omit<JobApplicationItem, 'id' | 'submittedAt' | 'status'>) => void;
  updateApplicationStatus: (id: string, status: ApplicationStatus) => void;
  deleteApplication: (id: string) => void;
  // Client space state & actions
  clientAuthenticated: boolean;
  clientProfile: ClientProfile;
  clientAccounts: ClientAccount[];
  clientTransactions: ClientTransaction[];
  clientCards: ClientCardState[];
  clientBeneficiaries: ClientBeneficiary[];
  clientSecurity: ClientSecurityState;
  savedSimulations: SimulationRecord[];
  loginClient: (profilePatch?: Partial<ClientProfile>) => void;
  logoutClient: () => void;
  updateClientProfile: (profilePatch: Partial<ClientProfile>) => void;
  updateClientSecurity: (patch: Partial<ClientSecurityState>) => void;
  saveSimulation: (sim: Omit<SimulationRecord, 'id' | 'createdAt'>) => void;
  deleteSimulation: (id: string) => void;
  transferBetweenClientAccounts: (fromId: string, toId: string, amount: number, label: string) => string | null;
  executeExternalTransfer: (
    fromId: string,
    beneficiaryId: string,
    amount: number,
    label: string
  ) => string | null;
  addBeneficiary: (entry: Omit<ClientBeneficiary, 'id' | 'addedAt'>) => void;
  deleteBeneficiary: (id: string) => void;
  toggleClientCardSetting: (
    cardId: string,
    field: 'frozen' | 'onlineEnabled' | 'smsAlerts' | 'contactlessEnabled' | 'internationalEnabled'
  ) => void;
  updateClientCardLimit: (cardId: string, newLimit: number) => void;
  resetDemoData: () => void;
  showToast: (message: string, tone?: ToastItem['tone']) => void;
}

const BadrContext = createContext<BadrContextValue | null>(null);

export const BadrProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [initial] = useState<PersistedState>(() => loadState());
  const [route, setRoute] = useState<RouteId>(() => parseHashRoute());
  const [language, setLanguageState] = useState<Language>(initial.language);
  const [news, setNews] = useState<NewsArticle[]>(initial.news);
  const [publications, setPublications] = useState<PublicationItem[]>(initial.publications);
  const [branches, setBranches] = useState<BranchItem[]>(initial.branches);
  const [careers, setCareers] = useState<CareerItem[]>(initial.careers);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(initial.enquiries);
  const [applications, setApplications] = useState<JobApplicationItem[]>(initial.applications);
  const [adminAuthenticated, setAdminAuthenticated] = useState<boolean>(initial.adminAuthenticated);
  const [clientAuthenticated, setClientAuthenticated] = useState<boolean>(initial.clientAuthenticated);
  const [clientProfile, setClientProfile] = useState<ClientProfile>(initial.clientProfile);
  const [clientAccounts, setClientAccounts] = useState<ClientAccount[]>(initial.clientAccounts);
  const [clientTransactions, setClientTransactions] = useState<ClientTransaction[]>(initial.clientTransactions);
  const [clientCards, setClientCards] = useState<ClientCardState[]>(initial.clientCards);
  const [clientBeneficiaries, setClientBeneficiaries] = useState<ClientBeneficiary[]>(
    initial.clientBeneficiaries
  );
  const [clientSecurity, setClientSecurity] = useState<ClientSecurityState>(initial.clientSecurity);
  const [savedSimulations, setSavedSimulations] = useState<SimulationRecord[]>(initial.savedSimulations);

  const [branchSearchPreset, setBranchSearchPreset] = useState<string>('');
  const [branchTypePreset, setBranchTypePreset] = useState<'all' | 'open' | 'agri' | null>(null);
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  const [contactPreset, setContactPreset] = useState<ContactPreset | null>(null);
  const [simulationKindPreset, setSimulationKindPreset] = useState<SimulationKind | null>(null);
  const [editorTarget, setEditorTarget] = useState<EditorTarget>({ type: 'news' });
  const [toast, setToast] = useState<ToastItem | null>(null);

  const showToast = useCallback((message: string, tone: ToastItem['tone'] = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToast({ id, message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((curr) => (curr?.id === toast.id ? null : curr));
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const dir = UI_COPY[language].dir;
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language]);

  useEffect(() => {
    try {
      const state: PersistedState = {
        news,
        publications,
        branches,
        careers,
        enquiries,
        applications,
        adminAuthenticated,
        language,
        clientAuthenticated,
        clientProfile,
        clientAccounts,
        clientTransactions,
        clientCards,
        clientBeneficiaries,
        clientSecurity,
        savedSimulations,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [
    news,
    publications,
    branches,
    careers,
    enquiries,
    applications,
    adminAuthenticated,
    language,
    clientAuthenticated,
    clientProfile,
    clientAccounts,
    clientTransactions,
    clientCards,
    clientBeneficiaries,
    clientSecurity,
    savedSimulations,
  ]);

  useEffect(() => {
    const onHash = () => {
      const next = parseHashRoute();
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const tr = useCallback(
    (ar: string, fr: string, en: string) => (language === 'fr' ? fr : language === 'en' ? en : ar),
    [language]
  );

  const navigate = useCallback(
    (to: RouteId, options?: NavigateOptions) => {
      if (options?.branchQuery !== undefined) setBranchSearchPreset(options.branchQuery);
      if (options?.branchType !== undefined) setBranchTypePreset(options.branchType);
      if (options?.newsId !== undefined) setSelectedNewsId(options.newsId);
      if (options?.contactPreset !== undefined) setContactPreset(options.contactPreset);
      if (options?.simulationKind !== undefined) setSimulationKindPreset(options.simulationKind);

      if ((to === 'admin' || to === 'admin-editor') && !adminAuthenticated) {
        setRoute('admin-login');
        window.location.hash = '#/admin-login';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setRoute(to);
      window.location.hash = `#/${to}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [adminAuthenticated]
  );

  const setLanguage = (lang: Language) => setLanguageState(lang);

  const loginAdmin = () => {
    setAdminAuthenticated(true);
    setRoute('admin');
    window.location.hash = '#/admin';
    window.scrollTo({ top: 0, behavior: 'auto' });
    showToast(tr('تم تسجيل الدخول إلى لوحة الإدارة.', 'Connecté au portail CMS.', 'Signed in to CMS portal.'));
  };

  const logoutAdmin = () => {
    setAdminAuthenticated(false);
    setRoute('admin-login');
    window.location.hash = '#/admin-login';
    window.scrollTo({ top: 0, behavior: 'auto' });
    showToast(tr('تم إنهاء الجلسة بأمان.', 'Session fermée en sécurité.', 'Session closed safely.'), 'info');
  };

  const openEditor = (target: EditorTarget) => {
    setEditorTarget(target);
    if (!adminAuthenticated) {
      setRoute('admin-login');
      window.location.hash = '#/admin-login';
    } else {
      setRoute('admin-editor');
      window.location.hash = '#/admin-editor';
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const upsertNews = (item: NewsArticle) => {
    setNews((prev) =>
      prev.some((n) => n.id === item.id) ? prev.map((n) => (n.id === item.id ? item : n)) : [item, ...prev]
    );
  };
  const deleteNews = (id: string) => setNews((prev) => prev.filter((n) => n.id !== id));

  const upsertBranch = (item: BranchItem) => {
    setBranches((prev) =>
      prev.some((b) => b.id === item.id) ? prev.map((b) => (b.id === item.id ? item : b)) : [item, ...prev]
    );
  };
  const deleteBranch = (id: string) => setBranches((prev) => prev.filter((b) => b.id !== id));

  const upsertPublication = (item: PublicationItem) => {
    setPublications((prev) =>
      prev.some((p) => p.id === item.id) ? prev.map((p) => (p.id === item.id ? item : p)) : [item, ...prev]
    );
  };
  const deletePublication = (id: string) =>
    setPublications((prev) => prev.filter((p) => p.id !== id));

  const upsertCareer = (item: CareerItem) => {
    setCareers((prev) =>
      prev.some((c) => c.id === item.id) ? prev.map((c) => (c.id === item.id ? item : c)) : [item, ...prev]
    );
  };
  const deleteCareer = (id: string) => setCareers((prev) => prev.filter((c) => c.id !== id));

  const addEnquiry = (entry: Omit<EnquiryItem, 'id' | 'createdAt' | 'status'>) => {
    const newItem: EnquiryItem = {
      ...entry,
      id: `enq-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'new',
    };
    setEnquiries((prev) => [newItem, ...prev]);
  };
  const markEnquiryReviewed = (id: string) =>
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status: 'reviewed' } : e)));
  const deleteEnquiry = (id: string) => setEnquiries((prev) => prev.filter((e) => e.id !== id));

  const addJobApplication = (app: Omit<JobApplicationItem, 'id' | 'submittedAt' | 'status'>) => {
    const newItem: JobApplicationItem = {
      ...app,
      id: `app-${Date.now()}`,
      submittedAt: new Date().toISOString().slice(0, 10),
      status: 'new',
    };
    setApplications((prev) => [newItem, ...prev]);
  };
  const updateApplicationStatus = (id: string, status: ApplicationStatus) =>
    setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  const deleteApplication = (id: string) =>
    setApplications((prev) => prev.filter((a) => a.id !== id));

  // Client Space actions
  const loginClient = (profilePatch?: Partial<ClientProfile>) => {
    if (profilePatch) {
      setClientProfile((prev) => ({ ...prev, ...profilePatch }));
    }
    setClientAuthenticated(true);
    showToast(tr('مرحباً بك في فضاء الزبون.', 'Bienvenue dans votre espace client.', 'Welcome to your Client Space.'));
  };

  const logoutClient = () => {
    setClientAuthenticated(false);
    showToast(tr('تم تسجيل الخروج من فضاء الزبون.', 'Déconnecté de l’espace client.', 'Signed out of Client Space.'), 'info');
  };

  const updateClientProfile = (profilePatch: Partial<ClientProfile>) => {
    setClientProfile((prev) => ({ ...prev, ...profilePatch }));
    showToast(tr('تم تحديث بيانات حسابك.', 'Profil mis à jour.', 'Profile updated.'));
  };

  const saveSimulation = (sim: Omit<SimulationRecord, 'id' | 'createdAt'>) => {
    const record: SimulationRecord = {
      ...sim,
      id: `sim-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setSavedSimulations((prev) => [record, ...prev]);
    showToast(
      tr(
        'تم حفظ المحاكاة في فضاء الزبون.',
        'Simulation enregistrée dans votre espace client.',
        'Simulation saved to your Client Space.'
      )
    );
  };

  const deleteSimulation = (id: string) => {
    setSavedSimulations((prev) => prev.filter((s) => s.id !== id));
    showToast(tr('تم حذف المحاكاة.', 'Simulation supprimée.', 'Simulation removed.'), 'info');
  };

  const updateClientSecurity = (patch: Partial<ClientSecurityState>) => {
    setClientSecurity((prev) => ({ ...prev, ...patch }));
    showToast(tr('تم تحديث إعدادات الأمان.', 'Paramètres de sécurité mis à jour.', 'Security settings updated.'));
  };

  const transferBetweenClientAccounts = (
    fromId: string,
    toId: string,
    amount: number,
    label: string
  ): string | null => {
    if (fromId === toId || amount <= 0) return null;
    const source = clientAccounts.find((a) => a.id === fromId);
    const target = clientAccounts.find((a) => a.id === toId);
    if (!source || !target || source.balance < amount) return null;

    const date = new Date().toISOString().slice(0, 10);
    const ref = `INT-${date.replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
    setClientAccounts((prev) =>
      prev.map((a) => {
        if (a.id === fromId) return { ...a, balance: a.balance - amount };
        if (a.id === toId) return { ...a, balance: a.balance + amount };
        return a;
      })
    );
    const desc = label.trim() || tr('تحويل داخلي بين الحسابات', 'Virement interne', 'Internal transfer');
    setClientTransactions((prev) => [
      {
        id: `tx-${Date.now()}-out`,
        accountId: fromId,
        label: desc,
        category: 'transfer',
        amount: -amount,
        date,
        reference: ref,
        status: 'settled',
        counterparty: target.labelFr,
      },
      {
        id: `tx-${Date.now()}-in`,
        accountId: toId,
        label: desc,
        category: 'transfer',
        amount: amount,
        date,
        reference: ref,
        status: 'settled',
        counterparty: source.labelFr,
      },
      ...prev,
    ]);
    showToast(tr('تم تنفيذ التحويل بنجاح.', 'Virement exécuté avec succès.', 'Transfer completed successfully.'));
    return ref;
  };

  const executeExternalTransfer = (
    fromId: string,
    beneficiaryId: string,
    amount: number,
    label: string
  ): string | null => {
    const source = clientAccounts.find((a) => a.id === fromId);
    const ben = clientBeneficiaries.find((b) => b.id === beneficiaryId);
    if (!source || !ben || amount <= 0 || source.balance < amount) return null;

    const date = new Date().toISOString().slice(0, 10);
    const ref = `VIR-${date.replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
    setClientAccounts((prev) =>
      prev.map((a) => (a.id === fromId ? { ...a, balance: a.balance - amount } : a))
    );
    const desc =
      label.trim() || tr(`تحويل إلى ${ben.name}`, `Virement vers ${ben.name}`, `Transfer to ${ben.name}`);
    setClientTransactions((prev) => [
      {
        id: `tx-${Date.now()}-ext`,
        accountId: fromId,
        label: desc,
        category: 'transfer',
        amount: -amount,
        date,
        reference: ref,
        status: 'settled',
        counterparty: `${ben.name} (${ben.bankName.split('—')[0].trim()})`,
      },
      ...prev,
    ]);
    showToast(tr('تم إرسال أمر التحويل بنجاح.', 'Ordre de virement transmis.', 'Transfer order submitted.'));
    return ref;
  };

  const addBeneficiary = (entry: Omit<ClientBeneficiary, 'id' | 'addedAt'>) => {
    const item: ClientBeneficiary = {
      ...entry,
      id: `ben-${Date.now()}`,
      addedAt: new Date().toISOString().slice(0, 10),
    };
    setClientBeneficiaries((prev) => [item, ...prev]);
    showToast(tr('تمت إضافة المستفيد بنجاح.', 'Bénéficiaire ajouté.', 'Beneficiary added.'));
  };

  const deleteBeneficiary = (id: string) => {
    setClientBeneficiaries((prev) => prev.filter((b) => b.id !== id));
    showToast(tr('تم حذف المستفيد.', 'Bénéficiaire supprimé.', 'Beneficiary removed.'), 'info');
  };

  const toggleClientCardSetting = (
    cardId: string,
    field: 'frozen' | 'onlineEnabled' | 'smsAlerts' | 'contactlessEnabled' | 'internationalEnabled'
  ) => {
    setClientCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, [field]: !c[field] } : c))
    );
    showToast(tr('تم تحديث إعدادات البطاقة.', 'Paramètres de carte mis à jour.', 'Card settings updated.'), 'info');
  };

  const updateClientCardLimit = (cardId: string, newLimit: number) => {
    setClientCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, weeklyLimit: newLimit } : c))
    );
    showToast(tr('تم تعديل السقف الأسبوعي للبطاقة.', 'Plafond hebdomadaire mis à jour.', 'Weekly card limit updated.'));
  };

  const resetDemoData = () => {
    setNews(INITIAL_NEWS);
    setPublications(INITIAL_PUBLICATIONS);
    setBranches(INITIAL_BRANCHES);
    setCareers(INITIAL_CAREERS);
    setEnquiries(INITIAL_ENQUIRIES);
    setApplications(INITIAL_APPLICATIONS);
    setClientProfile(INITIAL_CLIENT_PROFILE);
    setClientAccounts(INITIAL_CLIENT_ACCOUNTS);
    setClientTransactions(INITIAL_CLIENT_TRANSACTIONS);
    setClientCards(INITIAL_CLIENT_CARDS);
    setClientBeneficiaries(INITIAL_CLIENT_BENEFICIARIES);
    setClientSecurity(INITIAL_CLIENT_SECURITY);
    setSavedSimulations(INITIAL_SIMULATIONS);
    showToast(
      tr('تمت استعادة البيانات الافتراضية بنجاح.', 'Données initiales restaurées.', 'Default dataset restored.'),
      'info'
    );
  };

  return (
    <BadrContext.Provider
      value={{
        route,
        navigate,
        language,
        setLanguage,
        tr,
        copy: UI_COPY[language],
        news,
        publications,
        branches,
        careers,
        enquiries,
        applications,
        branchSearchPreset,
        setBranchSearchPreset,
        branchTypePreset,
        clearBranchTypePreset: () => setBranchTypePreset(null),
        selectedNewsId,
        clearSelectedNewsId: () => setSelectedNewsId(null),
        contactPreset,
        clearContactPreset: () => setContactPreset(null),
        simulationKindPreset,
        clearSimulationKindPreset: () => setSimulationKindPreset(null),
        adminAuthenticated,
        loginAdmin,
        logoutAdmin,
        editorTarget,
        openEditor,
        upsertNews,
        deleteNews,
        upsertBranch,
        deleteBranch,
        upsertPublication,
        deletePublication,
        upsertCareer,
        deleteCareer,
        addEnquiry,
        markEnquiryReviewed,
        deleteEnquiry,
        addJobApplication,
        updateApplicationStatus,
        deleteApplication,
        clientAuthenticated,
        clientProfile,
        clientAccounts,
        clientTransactions,
        clientCards,
        clientBeneficiaries,
        clientSecurity,
        savedSimulations,
        loginClient,
        logoutClient,
        updateClientProfile,
        updateClientSecurity,
        saveSimulation,
        deleteSimulation,
        transferBetweenClientAccounts,
        executeExternalTransfer,
        addBeneficiary,
        deleteBeneficiary,
        toggleClientCardSetting,
        updateClientCardLimit,
        resetDemoData,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div role="status" aria-live="polite" className="fixed bottom-lg end-lg z-50 max-w-sm badr-toast">
          <div
            className={`px-lg py-md rounded-md border flex items-center gap-sm font-label text-label-md shadow-sm ${
              toast.tone === 'error'
                ? 'bg-error text-on-error border-error'
                : toast.tone === 'info'
                  ? 'bg-primary-dark text-on-primary-dark border-primary-dark'
                  : 'bg-primary text-on-primary border-primary-dark'
            }`}
          >
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Close notification"
              className="opacity-80 hover:opacity-100 text-sm ps-xs"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </BadrContext.Provider>
  );
};

export function useBadr() {
  const ctx = useContext(BadrContext);
  if (!ctx) throw new Error('useBadr must be used within BadrProvider');
  return ctx;
}
