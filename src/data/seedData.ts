import {
  BranchItem,
  CareerItem,
  EnquiryItem,
  JobApplicationItem,
  Language,
  NewsArticle,
  PublicationItem,
} from '../types/badr';

export const BADR_IMAGES = {
  mostaganemHq: '/src/assets/images/badr_mostaganem_hq_1798045046123.jpg',
  mostaganemCitrus: '/src/assets/images/badr_mostaganem_citrus_1798045046202.jpg',
  algiersFlagship: '/src/assets/images/badr_algiers_flagship_1798044280937.jpg',
  cibCardsStudio: '/src/assets/images/badr_cib_cards_studio_1798044279985.jpg',
  digitalMobileApp: '/src/assets/images/badr_digital_mobile_app_1798044283293.jpg',
  setifWheatHarvest: '/src/assets/images/badr_setif_wheat_harvest_1798044283075.jpg',
  privateBankingHall: '/src/assets/images/badr_private_banking_hall_1798044282321.jpg',
  heroWheatBanking: '/src/assets/images/badr_hero_bank_agri_1798043468884.jpg',
  institutionalHqAlgiers: '/src/assets/images/badr_hq_algiers_1798043469132.jpg',
  agriModernIrrigation: '/src/assets/images/badr_agri_irrigation_1798043469788.jpg',
  corporateSmeMeeting: '/src/assets/images/badr_corporate_meeting_1798043469327.jpg',
  individualsAdvisory: '/src/assets/images/badr_individuals_advisory_1798043471847.jpg',
  careersBankingTeam: '/src/assets/images/badr_banking_team_1798043469992.jpg',
};

export const NEWS_IMAGE_OPTIONS: { key: keyof typeof BADR_IMAGES; labelAr: string; src: string }[] = [
  { key: 'mostaganemHq', labelAr: 'المقر الجهوي — مستغانم', src: BADR_IMAGES.mostaganemHq },
  { key: 'mostaganemCitrus', labelAr: 'بساتين الحمضيات — ساحل مستغانم', src: BADR_IMAGES.mostaganemCitrus },
  { key: 'agriModernIrrigation', labelAr: 'فلاحة وسقي حديث', src: BADR_IMAGES.agriModernIrrigation },
  { key: 'setifWheatHarvest', labelAr: 'حصاد الحبوب', src: BADR_IMAGES.setifWheatHarvest },
  { key: 'privateBankingHall', labelAr: 'قاعة الاستقبال الخاصة', src: BADR_IMAGES.privateBankingHall },
  { key: 'digitalMobileApp', labelAr: 'الخدمات الرقمية MyBADR', src: BADR_IMAGES.digitalMobileApp },
  { key: 'cibCardsStudio', labelAr: 'بطاقات الدفع CIB', src: BADR_IMAGES.cibCardsStudio },
  { key: 'corporateSmeMeeting', labelAr: 'اجتماع المؤسسات', src: BADR_IMAGES.corporateSmeMeeting },
  { key: 'individualsAdvisory', labelAr: 'استشارة الأفراد', src: BADR_IMAGES.individualsAdvisory },
  { key: 'careersBankingTeam', labelAr: 'فريق العمل البنكي', src: BADR_IMAGES.careersBankingTeam },
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'news-1',
    titleAr: 'شباك موحد بولاية مستغانم لدعم بساتين الحمضيات وإنتاج البطاطا الموسمية',
    titleFr: "Guichet unique à Mostaganem pour les agrumes et le maraîchage de saison",
    titleEn: 'Unified Mostaganem Desk Supporting Citrus Groves & Seasonal Potato Farming',
    category: 'تمويل فلاحي',
    date: '2026-12-21',
    displayDateAr: '21 ديسمبر 2026',
    summaryAr:
      'أطلقت وكالات بنك BADR في مستغانم وعين تادلس وماسرة وبوقيراط آلية سريعة لدراسة ملفات السقي بالتنقيط وغرف التبريد.',
    summaryFr:
      'Les agences BADR de Mostaganem, Aïn Tédelès, Mesra et Bouguirat accélèrent les dossiers d’irrigation et de stockage frigorifique.',
    summaryEn:
      'BADR branches across Mostaganem, Aïn Tédelès, Mesra, and Bouguirat fast-track drip-irrigation and cold-storage financing.',
    bodyAr:
      'أطلق القطب الجهوي لبنك الفلاحة والتنمية الريفية بولاية مستغانم (27) شباكاً موحداً لتسريع دراسة ملفات القروض الموسمية «الرفيق» والاستثمارية «التحدي» الموجهة لمنتجي الحمضيات والبطاطا والخضر في دوائر ماسرة، عين تادلس، بوقيراط وسيدي لخضر. وتشمل الحزمة تمويل تجهيزات السقي المقتصد للمياه وغرف التبريد وتوسيع بساتين الأشجار المثمرة.',
    bodyFr:
      "Le pôle régional BADR de Mostaganem (27) met en place un guichet unique destiné à accélérer l'instruction des crédits Er-Rafik et Ettahadi pour les agrumes, la pomme de terre et le maraîchage dans les plaines de Mesra, Aïn Tédelès, Bouguirat et Sidi Lakhdar.",
    bodyEn:
      'BADR Mostaganem (27) has opened a unified financing desk accelerating Er-Rafik seasonal and Ettahadi investment loans for citrus, potato, and vegetable growers across Mesra, Aïn Tédelès, Bouguirat, and Sidi Lakhdar.',
    image: BADR_IMAGES.mostaganemCitrus,
    status: 'published',
    featured: true,
  },
  {
    id: 'news-2',
    titleAr: 'مرافقة موسم الحصاد والبذر في سهل مينا وصيرات وسيدي لخضر',
    titleFr: "Accompagnement de la campagne céréalière dans la plaine de la Mina et Sirat",
    titleEn: 'Seasonal Grain Campaign Support Across Mina Plain, Sirat & Sidi Lakhdar',
    category: 'تمويل فلاحي',
    date: '2026-12-18',
    displayDateAr: '18 ديسمبر 2026',
    summaryAr: 'تسهيلات تمويلية لفلاحي ولاية مستغانم لاقتناء البذور، الأسمدة، وعتاد السقي المحوري.',
    summaryFr: 'Facilités financières pour les exploitants de la wilaya 27 (semences, engrais et matériel).',
    summaryEn: 'Financing facilities for Mostaganem growers covering seeds, fertilizers, and modern irrigation.',
    bodyAr:
      'تواصل وكالة سيدي لخضر الفلاحية (867) ووكالة بوقيراط (874) استقبال ملفات الفلاحين والتعاونيات الناشطة في سهل مينا وصيرات لتأمين انطلاقة قوية للموسم الفلاحي، مع مرافقة تقنية لتجهيزات الرش المحوري وتخزين الحبوب.',
    bodyFr:
      "Les agences de Sidi Lakhdar (867) et Bouguirat (874) accompagnent les exploitants et coopératives de la plaine de la Mina et de Sirat pour financer les campagnes céréalières et les équipements d'irrigation.",
    bodyEn:
      'Sidi Lakhdar (867) and Bouguirat (874) agricultural hubs support farmers and cooperatives across the Mina plain and Sirat with seasonal campaign funding and grain-storage solutions.',
    image: BADR_IMAGES.setifWheatHarvest,
    status: 'published',
  },
  {
    id: 'news-3',
    titleAr: 'تمويل مشاريع التصدير واللوجستيك المينائي بميناء مستغانم',
    titleFr: "Financement export et logistique au port de Mostaganem",
    titleEn: 'Export & Maritime Logistics Financing at Port of Mostaganem',
    category: 'مؤسسات',
    date: '2026-12-15',
    displayDateAr: '15 ديسمبر 2026',
    summaryAr:
      'توطين عقود التصدير الفلاحي وتمويل سلاسل التبريد ومؤسسات الصيد البحري بولاية مستغانم.',
    summaryFr: 'Domiciliation export agroalimentaire et appui à la filière pêche et chaîne du froid.',
    summaryEn: 'Export domiciliation and financing for cold-chain logistics and Mostaganem fisheries.',
    bodyAr:
      'يوفر القطب الجهوي والمؤسساتي بمستغانم حزمة خدمات متكاملة للمؤسسات الصغيرة والمتوسطة المصدرة للمنتجات الفلاحية، إضافة إلى مهنيي الصيد البحري وتربية المائيات بميناء مستغانم وسيدي لخضر.',
    bodyFr:
      "Le pôle Entreprises de Mostaganem déploie une offre sur mesure pour les exportateurs agroalimentaires ainsi que pour les professionnels de la pêche et de l'aquaculture rattachés au port de Mostaganem.",
    bodyEn:
      'BADR Mostaganem Corporate Desk supports agro-export SMEs alongside local fisheries and aquaculture operators working through the Port of Mostaganem.',
    image: BADR_IMAGES.mostaganemHq,
    status: 'published',
  },
  {
    id: 'news-4',
    titleAr: 'توسيع خدمات الدفع الإلكتروني وبطاقات CIB بوكالات مستغانم',
    titleFr: "Déploiement renforcé des cartes CIB dans le réseau de Mostaganem",
    titleEn: 'Expanded CIB Card & Digital Banking Services in Mostaganem',
    category: 'خدمات رقمية',
    date: '2026-12-09',
    displayDateAr: '09 ديسمبر 2026',
    summaryAr: 'إشعارات فورية وسقوف محدثة للسحب والدفع عبر كافة الموزعات الآلية بولاية مستغانم.',
    summaryFr: 'Alertes instantanées et plafonds adaptés sur tous les DAB de la wilaya 27.',
    summaryEn: 'Instant SMS notifications and updated ATM limits across all Mostaganem branches.',
    bodyAr:
      'أتمّ بنك BADR تحديث منظومة التنبيهات الأمنية وخدمات الدفع الإلكتروني لبطاقات CIB والأعمال لفائدة زبائن وكالات مستغانم الرئيسية (866)، سيدي لخضر (867)، عين تادلس (872)، بوقيراط (874)، وماسرة (878).',
    bodyFr:
      "La BADR renforce la sécurité des cartes CIB et Business avec alertes en temps réel dans les agences de Mostaganem (866), Sidi Lakhdar (867), Aïn Tédelès (872), Bouguirat (874) et Mesra (878).",
    bodyEn:
      'BADR has upgraded real-time CIB card alerts and e-payment features for clients of Mostaganem (866), Sidi Lakhdar (867), Aïn Tédelès (872), Bouguirat (874), and Mesra (878).',
    image: BADR_IMAGES.digitalMobileApp,
    status: 'published',
  },
  {
    id: 'news-5',
    titleAr: 'دعم المؤسسات التحويلية للصناعات الغذائية في المنطقة الصناعية بماسرة',
    titleFr: "Appui aux PME agro-industrielles de la zone de Mesra",
    titleEn: 'Supporting Agro-Industrial SMEs in the Mesra Zone',
    category: 'مؤسسات',
    date: '2026-12-04',
    displayDateAr: '04 ديسمبر 2026',
    summaryAr: 'مرافقة وحدات التعليب، التحويل، والتخزين المبرد عبر وكالة ماسرة (878).',
    summaryFr: 'Accompagnement des unités de conditionnement et de transformation via l’agence de Mesra (878).',
    summaryEn: 'Advisory and credit lines for packaging and processing units through Mesra Branch (878).',
    bodyAr:
      'في إطار تثمين الإنتاج الفلاحي المحلي، ترافق وكالة ماسرة والمجمع الجهوي بمستغانم المشاريع الصناعية التحويلية المختصة في توضيب الحمضيات وتحويل الطماطم والمنتجات الغذائية.',
    bodyFr:
      "Pour valoriser la production locale, l'agence de Mesra accompagne les unités industrielles spécialisées dans le conditionnement des agrumes et la transformation agroalimentaire.",
    bodyEn:
      'To add value to local harvests, Mesra branch backs food-processing and citrus-packaging enterprises across the wilaya.',
    image: BADR_IMAGES.corporateSmeMeeting,
    status: 'published',
  },
  {
    id: 'news-6',
    titleAr: 'تحديث مواقيت الاستقبال في وكالات ولاية مستغانم خلال الموسم الفلاحي',
    titleFr: "Horaires d'accueil des agences BADR de la wilaya de Mostaganem",
    titleEn: 'Reception Schedule Across Mostaganem Branches During Harvest Season',
    category: 'بيانات صحفية',
    date: '2026-11-28',
    displayDateAr: '28 نوفمبر 2026',
    summaryAr: 'استقبال الفلاحين والمواطنين من الأحد إلى الخميس ابتداءً من الساعة 08:30 صباحاً.',
    summaryFr: 'Accueil des agriculteurs et particuliers du dimanche au jeudi dès 08h30.',
    summaryEn: 'Serving farmers and residents Sunday through Thursday starting at 08:30.',
    bodyAr:
      'يُعلم بنك الفلاحة والتنمية الريفية — ولاية مستغانم زبائنه بأن جميع الشبابيك التجارية والأقطاب الفلاحية مفتوحة من الأحد إلى الخميس من الساعة 08:30 إلى 16:00، مع توفر الموزعات الآلية للنقود 24/24.',
    bodyFr:
      "La BADR Mostaganem informe sa clientèle que les agences commerciales et pôles agricoles sont ouverts du dimanche au jeudi de 08h30 à 16h00, avec DAB opérationnels 24h/24.",
    bodyEn:
      'BADR Mostaganem informs clients that all commercial and agricultural desks operate Sunday to Thursday from 08:30 to 16:00, with 24/7 ATMs.',
    image: BADR_IMAGES.careersBankingTeam,
    status: 'published',
  },
];

export const INITIAL_PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-1',
    titleAr: 'التقرير السنوي للنشاط والحوكمة',
    titleFr: "Rapport annuel d'activité et de gouvernance",
    titleEn: 'Annual Activity & Governance Report',
    category: 'تقارير سنوية',
    year: '2025',
    badgeLabel: 'تقرير سنوي · 2025',
    summaryAr: 'ملخص الأداء المالي، تطور محفظة التمويل الفلاحي، ومشاريع التحول الرقمي.',
    summaryFr: "Synthèse de la performance financière, du portefeuille agricole et de la transformation digitale.",
    summaryEn: 'Summary of financial performance, agricultural financing portfolio, and digital transformation initiatives.',
    fileSize: '4.2 MB',
    pages: 84,
    status: 'published',
    updatedAt: '2026-12-15',
  },
  {
    id: 'pub-2',
    titleAr: 'الحصيلة المحاسبية والمالية المدققة',
    titleFr: 'Bilan comptable et financier audité',
    titleEn: 'Audited Financial Statements',
    category: 'بيانات مالية',
    year: '2025',
    badgeLabel: 'قوائم مالية · 2025',
    summaryAr: 'القوائم المالية السنوية وتقرير محافظي الحسابات وفق معايير بنك الجزائر.',
    summaryFr: "États financiers annuels et rapport des commissaires aux comptes selon les normes de la Banque d'Algérie.",
    summaryEn: 'Annual financial statements and statutory auditor reports compliant with Bank of Algeria standards.',
    fileSize: '2.8 MB',
    pages: 46,
    status: 'published',
    updatedAt: '2026-12-12',
  },
  {
    id: 'pub-3',
    titleAr: 'دليل شروط التمويل الفلاحي والعتاد',
    titleFr: "Guide du financement agricole et d'équipement",
    titleEn: 'Agricultural & Equipment Financing Guide',
    category: 'أدلة وكتيبات',
    year: '2026',
    badgeLabel: 'دليل رسمي · 2026',
    summaryAr: 'شرح مبسط للوثائق المطلوبة وآجال دراسة الملفات في الوكالات الفلاحية.',
    summaryFr: "Présentation claire des pièces justificatives et délais d'instruction en agence agricole.",
    summaryEn: 'Clear overview of required documents and application review timelines across agricultural branches.',
    fileSize: '1.9 MB',
    pages: 28,
    status: 'published',
    updatedAt: '2026-12-08',
  },
  {
    id: 'pub-4',
    titleAr: 'تعريفة الخدمات والعمليات البنكية',
    titleFr: 'Conditions tarifaires des services bancaires',
    titleEn: 'Banking Services & Fee Schedule',
    category: 'أدلة وكتيبات',
    year: '2026',
    badgeLabel: 'تعريفة · 2026',
    summaryAr: 'جدول العمولات والرسوم المطبقة على حسابات الأفراد والمؤسسات والبطاقات البنكية.',
    summaryFr: 'Barème des commissions applicable aux comptes particuliers, entreprises et cartes bancaires.',
    summaryEn: 'Schedule of fees and commissions applicable to retail accounts, corporate accounts, and bank cards.',
    fileSize: '1.8 MB',
    pages: 22,
    status: 'published',
    updatedAt: '2026-11-30',
  },
];

export const INITIAL_BRANCHES: BranchItem[] = [
  {
    id: 'br-1',
    code: 'AG-866',
    wilayaCode: '27000',
    wilayaName: 'مستغانم',
    nameAr: 'وكالة مستغانم الرئيسية — ساحة الثقافة',
    nameFr: 'Agence Principale Mostaganem — Cours de la Culture',
    nameEn: 'Mostaganem Main Branch — Cours de la Culture',
    addressAr: 'طريق وهران، قرب دار الثقافة، مستغانم (27)',
    phone: '045 40 92 74',
    hoursAr: 'الأحد–الخميس 08:30–16:00',
    type: 'open',
    typeLabelAr: 'وكالة تجارية',
    mapX: 215,
    mapY: 162,
    status: 'published',
    updatedAt: '2026-12-20',
  },
  {
    id: 'br-2',
    code: 'AG-867',
    wilayaCode: '27350',
    wilayaName: 'سيدي لخضر',
    nameAr: 'وكالة سيدي لخضر الفلاحية',
    nameFr: 'Agence Agricole de Sidi Lakhdar',
    nameEn: 'Sidi Lakhdar Agricultural Hub',
    addressAr: 'دار الفلاحة، شارع سي عبد الله، سيدي لخضر، مستغانم',
    phone: '045 44 24 43',
    hoursAr: 'الأحد–الخميس 08:30–16:00',
    type: 'agri',
    typeLabelAr: 'قطب فلاحي',
    mapX: 432,
    mapY: 122,
    status: 'published',
    updatedAt: '2026-12-18',
  },
  {
    id: 'br-3',
    code: 'AG-872',
    wilayaCode: '27120',
    wilayaName: 'عين تادلس',
    nameAr: 'وكالة عين تادلس',
    nameFr: "Agence d'Aïn Tédelès",
    nameEn: 'Aïn Tédelès Branch',
    addressAr: 'شارع المحطة، عين تادلس، ولاية مستغانم',
    phone: '045 40 92 74',
    hoursAr: 'الأحد–الخميس 08:30–16:00',
    type: 'agri',
    typeLabelAr: 'قطب فلاحي',
    mapX: 344,
    mapY: 186,
    status: 'published',
    updatedAt: '2026-12-15',
  },
  {
    id: 'br-4',
    code: 'AG-874',
    wilayaCode: '27320',
    wilayaName: 'بوقيراط',
    nameAr: 'وكالة بوقيراط',
    nameFr: 'Agence de Bouguirat',
    nameEn: 'Bouguirat Branch',
    addressAr: 'شارع سليمان قاسم، بوقيراط، ولاية مستغانم',
    phone: '045 40 92 74',
    hoursAr: 'الأحد–الخميس 08:30–16:00',
    type: 'agri',
    typeLabelAr: 'قطب فلاحي',
    mapX: 318,
    mapY: 268,
    status: 'published',
    updatedAt: '2026-12-12',
  },
  {
    id: 'br-5',
    code: 'AG-878',
    wilayaCode: '27130',
    wilayaName: 'ماسرة',
    nameAr: 'وكالة ماسرة',
    nameFr: 'Agence de Mesra',
    nameEn: 'Mesra Branch',
    addressAr: 'شارع محمد خميستي، ماسرة، ولاية مستغانم',
    phone: '045 22 30 04',
    hoursAr: 'الأحد–الخميس 08:30–16:00',
    type: 'open',
    typeLabelAr: 'وكالة تجارية',
    mapX: 256,
    mapY: 226,
    status: 'published',
    updatedAt: '2026-12-10',
  },
  {
    id: 'br-6',
    code: 'AG-2700',
    wilayaCode: '27001',
    wilayaName: 'مستغانم الوسطى',
    nameAr: 'القطب الجهوي للاستغلال — مستغانم (27)',
    nameFr: 'Pôle Régional & Entreprises — Mostaganem',
    nameEn: 'Regional & Corporate Hub — Mostaganem',
    addressAr: '3 شارع بن يحي بلقاسم، وسط مدينة مستغانم',
    phone: '045 40 92 98',
    hoursAr: 'الأحد–الخميس 08:30–16:30',
    type: 'open',
    typeLabelAr: 'وكالة تجارية',
    mapX: 256,
    mapY: 142,
    status: 'published',
    updatedAt: '2026-12-09',
  },
];

export const INITIAL_CAREERS: CareerItem[] = [
  {
    id: 'job-1',
    ref: 'REF-27-2026-01',
    locationAr: 'مستغانم — الوكالة الرئيسية (866)',
    titleAr: 'محلل مخاطر الائتمان الفلاحي والمؤسسات',
    titleFr: 'Analyste Risques Crédit Agricole & Corporate',
    titleEn: 'Agricultural & Corporate Credit Risk Analyst',
    requirementsAr: 'ماستر في المالية أو العلوم الاقتصادية + خبرة لا تقل عن 3 سنوات في التحليل البنكي.',
    descriptionAr:
      'يتولى محلل المخاطر تقييم ملفات التمويل الفلاحي والصناعي الغذائي على مستوى ولاية مستغانم وإعداد مذكرات المخاطر الائتمانية.',
    contractType: 'عقد غير محدد المدة (CDI)',
    deadline: '2027-01-31',
    status: 'open',
    updatedAt: '2026-12-19',
  },
  {
    id: 'job-2',
    ref: 'REF-27-2026-02',
    locationAr: 'سيدي لخضر / عين تادلس',
    titleAr: 'مستشار زبائن — القطب الفلاحي والمهني',
    titleFr: 'Conseiller Clientèle — Pôle Agricole & Professionnel',
    titleEn: 'Client Relationship Advisor — Agri & Pro Hub',
    requirementsAr: 'ليسانس أو ماستر في التسيير أو الاقتصاد الفلاحي، إتقان العربية والفرنسية.',
    descriptionAr:
      'مرافقة منتجي الحمضيات والبطاطا والتعاونيات في دوائر سيدي لخضر وعين تادلس وبوقيراط في تكوين ملفات الرفيق والتحدي.',
    contractType: 'عقد محدد المدة قابل للتثبيت',
    deadline: '2027-01-25',
    status: 'open',
    updatedAt: '2026-12-04',
  },
  {
    id: 'job-3',
    ref: 'REF-27-2026-03',
    locationAr: 'مستغانم — القطب الجهوي',
    titleAr: 'مهندس أنظمة الدفع الرقمي وأمن المعلومات',
    titleFr: 'Ingénieur Monétique & Sécurité Bancaire',
    titleEn: 'Digital Payments & Security Engineer',
    requirementsAr: 'مهندس دولة في الإعلام الآلي، خبرة في أمن الشبكات والموزعات الآلية.',
    descriptionAr:
      'ضمان استمرارية الموزعات الآلية للنقود (DAB) ومنصة MyBADR وتطبيق معايير الحماية السيبرانية عبر وكالات الولاية.',
    contractType: 'عقد غير محدد المدة (CDI)',
    deadline: '2027-02-10',
    status: 'open',
    updatedAt: '2026-12-01',
  },
];

export const INITIAL_ENQUIRIES: EnquiryItem[] = [
  {
    id: 'enq-1',
    fullName: 'كريم منصوري',
    email: 'k.mansouri@agro-mosta.dz',
    phone: '0550 11 22 33',
    category: 'تمويل فلاحي واستثمار ريفي',
    message: 'أرغب في الاستفسار حول تمويل مشروع سقي بالتنقيط لبستان حمضيات بمساحة 12 هكتاراً في دائرة بوقيراط — ولاية مستغانم.',
    createdAt: '2026-12-20',
    status: 'new',
  },
  {
    id: 'enq-2',
    fullName: 'سارة بلقاسم',
    email: 's.belkacem@mosta-mail.dz',
    phone: '0661 44 55 66',
    category: 'دعم البطاقات والخدمات الرقمية',
    message: 'كيف يمكن تفعيل خدمة التنبيهات النصية SMS لبطاقة BADR CIB بوكالة مستغانم 866؟',
    createdAt: '2026-12-18',
    status: 'reviewed',
  },
];

export const INITIAL_APPLICATIONS: JobApplicationItem[] = [
  {
    id: 'app-1',
    jobId: 'job-1',
    jobRef: 'REF-27-2026-01',
    jobTitle: 'محلل مخاطر الائتمان الفلاحي والمؤسسات',
    fullName: 'يوسف حماني',
    email: 'y.hammani@mosta-mail.dz',
    phone: '0770 88 99 00',
    note: 'خبرة 4 سنوات في تقييم ملفات الائتمان وتمويل المشاريع الصناعية الفلاحية بمستغانم.',
    submittedAt: '2026-12-21',
    status: 'new',
  },
];

export const UI_COPY: Record<
  Language,
  {
    dir: 'rtl' | 'ltr';
    bankName: string;
    bankShort: string;
    utilityTagline: string;
    branches: string;
    contact: string;
    digitalPortalBtn: string;
    nav: {
      home: string;
      about: string;
      individuals: string;
      agriculture: string;
      businesses: string;
      cards: string;
      news: string;
      publications: string;
      careers: string;
    };
    footerAbout: string;
    footerCol1: string;
    footerCol2: string;
    footerCol3: string;
    footerBrandLink: string;
    footerAdminLink: string;
    footerCopyright: string;
  }
> = {
  ar: {
    dir: 'rtl',
    bankName: 'بنك BADR — مستغانم',
    bankShort: 'BADR 27',
    utilityTagline: 'ولاية مستغانم (27) · منذ 1982',
    branches: 'وكالات مستغانم',
    contact: 'اتصل بنا',
    digitalPortalBtn: 'الخدمات الرقمية',
    nav: {
      home: 'الرئيسية',
      about: 'عن البنك',
      individuals: 'الأفراد',
      agriculture: 'الفلاحة',
      businesses: 'المؤسسات',
      cards: 'البطاقات',
      news: 'الأخبار',
      publications: 'المنشورات',
      careers: 'التوظيف',
    },
    footerAbout:
      'بنك الفلاحة والتنمية الريفية — ولاية مستغانم (27). نرافق الفلاحين، الأسر والمؤسسات عبر وكالات 866، 867، 872، 874 و878. طريق وهران، قرب دار الثقافة، مستغانم (27000).',
    footerCol1: 'الخدمات المصرفية',
    footerCol2: 'المؤسسة والإعلام',
    footerCol3: 'التواصل والولوج الآمن',
    footerBrandLink: 'الهوية البصرية',
    footerAdminLink: 'إدارة المحتوى (CMS)',
    footerCopyright: '© 2026 بنك الفلاحة والتنمية الريفية — ولاية مستغانم (27). جميع الحقوق محفوظة.',
  },
  fr: {
    dir: 'ltr',
    bankName: 'BADR Mostaganem',
    bankShort: 'WILAYA 27',
    utilityTagline: 'Wilaya de Mostaganem (27) · Depuis 1982',
    branches: 'Agences (27)',
    contact: 'Contact',
    digitalPortalBtn: 'Espace Digital',
    nav: {
      home: 'Accueil',
      about: 'La Banque',
      individuals: 'Particuliers',
      agriculture: 'Agriculture',
      businesses: 'Entreprises',
      cards: 'Cartes',
      news: 'Actualités',
      publications: 'Publications',
      careers: 'Carrières',
    },
    footerAbout:
      'Banque de l’Agriculture et du Développement Rural — Wilaya de Mostaganem (27). Réseau local : agences 866, 867, 872, 874 et 878. Route d’Oran, près de la Cour de la Culture, 27000 Mostaganem.',
    footerCol1: 'Services bancaires',
    footerCol2: 'Institution & Médias',
    footerCol3: 'Contact & Accès sécurisé',
    footerBrandLink: 'Identité visuelle',
    footerAdminLink: 'Portail CMS',
    footerCopyright: '© 2026 BADR Banque — Wilaya de Mostaganem (27). Tous droits réservés.',
  },
  en: {
    dir: 'ltr',
    bankName: 'BADR Mostaganem',
    bankShort: 'WILAYA 27',
    utilityTagline: 'Wilaya of Mostaganem (27) · Since 1982',
    branches: 'Branches (27)',
    contact: 'Contact',
    digitalPortalBtn: 'Digital Banking',
    nav: {
      home: 'Home',
      about: 'About',
      individuals: 'Individuals',
      agriculture: 'Agriculture',
      businesses: 'Businesses',
      cards: 'Cards',
      news: 'News',
      publications: 'Publications',
      careers: 'Careers',
    },
    footerAbout:
      'Agriculture and Rural Development Bank — Wilaya of Mostaganem (27). Local network: branches 866, 867, 872, 874, and 878. Route d’Oran, near Cour de la Culture, 27000 Mostaganem.',
    footerCol1: 'Banking Services',
    footerCol2: 'Institution & Media',
    footerCol3: 'Contact & Secure Access',
    footerBrandLink: 'Brand Identity',
    footerAdminLink: 'CMS Portal',
    footerCopyright: '© 2026 BADR Bank — Wilaya of Mostaganem (27). All rights reserved.',
  },
};

export function downloadPublicationSummary(pub: PublicationItem, lang: Language = 'ar') {
  const title = lang === 'fr' ? pub.titleFr || pub.titleAr : lang === 'en' ? pub.titleEn || pub.titleAr : pub.titleAr;
  const summary =
    lang === 'fr' ? pub.summaryFr || pub.summaryAr : lang === 'en' ? pub.summaryEn || pub.summaryAr : pub.summaryAr;

  const content = [
    '====================================================',
    'BADR — بنك الفلاحة والتنمية الريفية — ولاية مستغانم (27)',
    'Banque de l’Agriculture et du Développement Rural — Mostaganem',
    '====================================================',
    '',
    `Title / العنوان: ${title}`,
    `Category / التصنيف: ${pub.category}`,
    `Year / السنة: ${pub.year}`,
    `Pages / الصفحات: ${pub.pages}`,
    `Reference Size / الحجم المرجعي: ${pub.fileSize}`,
    `Last Updated / آخر تحديث: ${pub.updatedAt}`,
    '',
    'Summary / الملخص:',
    summary,
    '',
    '----------------------------------------------------',
    'Note: Official summary sheet — BADR Mostaganem (Wilaya 27).',
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `BADR-${pub.id}-${pub.year}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
