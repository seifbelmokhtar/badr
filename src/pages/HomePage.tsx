import React, { useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { Modal } from '../components/Modal';
import { SmartImage } from '../components/SmartImage';
import { useBadr } from '../context/BadrContext';
import { BADR_IMAGES, downloadPublicationSummary } from '../data/seedData';
import { PublicationItem } from '../types/badr';

export const HomePage: React.FC = () => {
  const { navigate, news, publications, branches, language, tr, showToast, saveSimulation } = useBadr();
  const [branchQuery, setBranchQuery] = useState('');
  const [previewPub, setPreviewPub] = useState<PublicationItem | null>(null);

  // Interactive Homepage Quick Simulator state
  const [quickAmount, setQuickAmount] = useState(4000000);
  const [quickYears, setQuickYears] = useState(5);

  const quickMonthly = useMemo(() => {
    const r = 0.04 / 12;
    const n = quickYears * 12;
    return Math.round((quickAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  }, [quickAmount, quickYears]);

  // Top 3 newest published news items
  const publishedNews = useMemo(
    () =>
      news
        .filter((n) => n.status === 'published')
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 3),
    [news]
  );

  const leadStory = publishedNews[0];
  const secondaryStories = publishedNews.slice(1, 3);
  const topPubs = publications.filter((p) => p.status === 'published').slice(0, 4);
  const publishedBranchCount = branches.filter((b) => b.status === 'published').length;

  const handleBranchSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('branches', { branchQuery: branchQuery.trim(), branchType: 'all' });
  };

  const getNewsTitle = (item: (typeof news)[0]) =>
    language === 'fr' ? item.titleFr : language === 'en' ? item.titleEn : item.titleAr;
  const getNewsSummary = (item: (typeof news)[0]) =>
    language === 'fr' ? item.summaryFr : language === 'en' ? item.summaryEn : item.summaryAr;

  const getPubTitle = (pub: PublicationItem) =>
    language === 'fr' ? pub.titleFr || pub.titleAr : language === 'en' ? pub.titleEn || pub.titleAr : pub.titleAr;
  const getPubSummary = (pub: PublicationItem) =>
    language === 'fr'
      ? pub.summaryFr || pub.summaryAr
      : language === 'en'
        ? pub.summaryEn || pub.summaryAr
        : pub.summaryAr;

  const arrowIcon = language === 'ar' ? 'arrow_back' : 'arrow_forward';
  const formatDzd = (val: number) => `${val.toLocaleString('en-US')} DA`;

  return (
    <>
      {/* 1. CINEMATIC FULL-BLEED ARCHITECTURAL HERO */}
      <section className="relative overflow-hidden bg-primary-dark min-h-[560px] lg:min-h-[650px] flex flex-col justify-between">
        <div className="absolute inset-0">
          <SmartImage
            src={BADR_IMAGES.mostaganemHq}
            alt={tr(
              'المقر الجهوي لبنك الفلاحة والتنمية الريفية في واجهة مستغانم الساحلية',
              'Agence principale de la BADR sur le boulevard côtier de Mostaganem',
              'BADR Bank flagship architecture overlooking the coast of Mostaganem'
            )}
            className="w-full h-full object-cover object-center"
            fallbackIcon="account_balance"
          />
          {/* Measured directional scrim ensuring WCAG AA+ contrast in both RTL and LTR */}
          <div
            className={`absolute inset-0 ${
              language === 'ar'
                ? 'bg-gradient-to-l from-[#002416]/94 via-[#002416]/76 to-[#002416]/28'
                : 'bg-gradient-to-r from-[#002416]/94 via-[#002416]/76 to-[#002416]/28'
            }`}
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#001F13]/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1320px] w-full mx-auto px-md sm:px-lg pt-2xl lg:pt-3xl pb-xl badr-reveal">
          <div className="max-w-2xl flex flex-col gap-lg">
            <span className="font-label text-label-md text-wheat-yellow">
              {tr(
                'بنك الفلاحة والتنمية الريفية · ولاية مستغانم (27)',
                'Banque de l’Agriculture et du Développement Rural · Mostaganem (27)',
                'Agriculture & Rural Development Bank · Wilaya of Mostaganem (27)'
              )}
            </span>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-white text-balance leading-[1.16]">
              {tr(
                'في قلب مستغانم: شريك الفلاحة، الأسر والمؤسسات.',
                'Au cœur de Mostaganem, partenaire de la terre et de l’avenir.',
                'In the Heart of Mostaganem. Built for Growth.'
              )}
            </h1>
            <p className="font-body text-body-lg text-white/85 max-w-xl text-pretty">
              {tr(
                'نرافق منتجي الحمضيات والبطاطا، العائلات، ومؤسسات الميناء عبر وكالات مستغانم (866)، سيدي لخضر (867)، عين تادلس (872)، بوقيراط (874)، وماسرة (878).',
                'Nous accompagnons les agrumiculteurs, familles et entreprises portuaires via nos agences de Mostaganem (866), Sidi Lakhdar (867), Aïn Tédelès (872), Bouguirat (874) et Mesra (878).',
                'Serving citrus & produce growers, families, and maritime enterprises across Mostaganem (866), Sidi Lakhdar (867), Aïn Tédelès (872), Bouguirat (874), and Mesra (878).'
              )}
            </p>
            <div className="flex flex-wrap items-center gap-md pt-xs">
              <button
                type="button"
                onClick={() => navigate('client')}
                className="inline-flex items-center justify-center gap-sm px-xl py-sm min-h-[50px] rounded bg-wheat-yellow text-on-wheat-yellow hover:bg-[#d8c15e] transition-colors font-label text-label-lg whitespace-nowrap"
              >
                <Icon name="account_circle" className="text-[19px]" />
                <span>{tr('الدخول إلى فضاء الزبون', 'Ouvrir l’espace client', 'Open Client Space')}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('simulations')}
                className="inline-flex items-center justify-center gap-xs px-lg py-sm min-h-[50px] rounded border border-white/40 text-white hover:bg-white/10 transition-colors font-label text-label-lg whitespace-nowrap"
              >
                <Icon name="calculate" className="text-[19px]" />
                <span>{tr('محاكيات التمويل', 'Simulateurs de crédit', 'Loan Simulators')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Proof Rail inside Hero */}
        <div className="relative z-10 border-t border-white/15 bg-[#001F13]/55 backdrop-blur-sm">
          <div className="max-w-[1320px] mx-auto px-md sm:px-lg py-md grid grid-cols-2 lg:grid-cols-4 gap-lg">
            {[
              { value: '27', label: tr('ولاية مستغانم · التغطية المحلية', 'Wilaya de Mostaganem', 'Wilaya of Mostaganem') },
              { value: '866–878', label: tr('رموز وكالات الشبكة بالولاية', 'Codes agences de la wilaya', 'Local agency codes') },
              { value: String(publishedBranchCount), label: tr('وكالات وأقطاب فلاحية نشطة', 'Agences & pôles agricoles actifs', 'Active branches & hubs') },
              { value: '1982', label: tr('المرسوم 82-106 · التأسيس', 'Décret n° 82-106 · Création', 'Decree 82-106 · Founded') },
            ].map((stat, idx) => (
              <div
                key={stat.value}
                className={`flex items-baseline gap-sm ${idx < 3 ? 'lg:border-e border-white/15 lg:pe-md' : ''}`}
              >
                <span className="font-display text-headline-lg text-wheat-yellow tabular-nums" dir="ltr">
                  {stat.value}
                </span>
                <span className="font-label text-label-sm text-white/80 truncate">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SEAMLESS QUICK ACTION DOCK */}
      <section className="bg-surface border-b border-outline-variant">
        <div className="max-w-[1320px] mx-auto px-md sm:px-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-outline-variant">
          {[
            {
              icon: 'calculate',
              title: tr('محاكي القروض والادخار', 'Simulateur de crédit', 'Loan Simulators'),
              sub: tr('فلاحي، سكن، مؤسسات', 'Agricole, habitat, PME', 'Agri, housing, SME'),
              to: 'simulations' as const,
            },
            {
              icon: 'location_on',
              title: tr('حدد أقرب وكالة', 'Trouver une agence', 'Branch Locator'),
              sub: tr('خريطة ولاية مستغانم (27)', 'Réseau Mostaganem (27)', 'Mostaganem (27) network'),
              to: 'branches' as const,
            },
            {
              icon: 'credit_card',
              title: tr('بطاقات CIB والأعمال', 'Cartes CIB & Business', 'CIB Payment Cards'),
              sub: tr('مقارنة السقوف والمزايا', 'Comparer les plafonds', 'Compare limits'),
              to: 'cards' as const,
            },
            {
              icon: 'smartphone',
              title: tr('منصة MyBADR الرقمية', 'Banque en ligne MyBADR', 'MyBADR Digital'),
              sub: tr('الولوج الآمن 24/7', 'Accès sécurisé 24/7', 'Secure 24/7 access'),
              to: 'digital' as const,
            },
          ].map((item, idx) => (
            <button
              key={item.to}
              type="button"
              onClick={() => navigate(item.to)}
              className={`group py-md sm:py-lg px-md sm:px-lg flex items-center justify-between gap-sm text-start hover:bg-surface-ivory transition-colors ${
                idx >= 2 ? 'sm:border-t lg:border-t-0 border-outline-variant' : ''
              } ${idx % 2 === 1 ? 'sm:border-s border-outline-variant' : ''} ${
                idx > 0 ? 'lg:border-s border-outline-variant' : ''
              }`}
            >
              <div className="flex items-center gap-sm min-w-0">
                <Icon name={item.icon} className="text-primary text-[22px] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-on-surface truncate">{item.title}</span>
                  <span className="font-label text-label-sm text-on-surface-muted truncate">{item.sub}</span>
                </div>
              </div>
              <Icon
                name={arrowIcon}
                className="text-on-surface-muted group-hover:text-primary text-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
              />
            </button>
          ))}
        </div>
      </section>

      {/* 3. ASYMMETRIC REAL-PHOTOGRAPHY BENTO GRID */}
      <section className="max-w-[1320px] mx-auto px-md sm:px-lg py-section flex flex-col gap-2xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
          <div className="flex flex-col gap-xs max-w-2xl">
            <span className="font-label text-label-md text-primary">
              {tr('الأقطاب المصرفية لبنك BADR', 'Nos pôles d’excellence', 'Banking Pillars')}
            </span>
            <h2 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-on-surface text-balance">
              {tr(
                'حلول مصممة للاقتصاد الحقيقي في ولاية مستغانم',
                'Des solutions ancrées dans l’économie de Mostaganem',
                'Banking Built Around Mostaganem’s Real Economy'
              )}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('about')}
            className="inline-flex items-center gap-xs font-label text-label-md text-primary hover:underline whitespace-nowrap shrink-0"
          >
            <span>{tr('تعرّف على تاريخ البنك', 'Découvrir notre histoire', 'Explore our heritage')}</span>
            <Icon name={arrowIcon} className="text-[17px]" />
          </button>
        </div>

        {/* Row 1: Lead Agriculture Photo Card (7) + Stacked Individuals & Corporate (5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch">
          <button
            type="button"
            onClick={() => navigate('agriculture')}
            className="lg:col-span-7 group relative min-h-[380px] lg:min-h-[460px] rounded-lg overflow-hidden border border-outline-variant text-start flex flex-col justify-end"
          >
            <div className="absolute inset-0">
              <SmartImage
                src={BADR_IMAGES.mostaganemCitrus}
                alt={tr(
                  'بساتين الحمضيات والأراضي الفلاحية المطلة على ساحل مستغانم',
                  'Vergers d’agrumes et terres agricoles sur le littoral de Mostaganem',
                  'Mediterranean citrus groves along the coast of Mostaganem'
                )}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                fallbackIcon="agriculture"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002315]/90 via-[#002315]/35 to-transparent" />
            </div>
            <div className="relative z-10 p-lg sm:p-xl lg:p-2xl flex flex-col gap-sm max-w-xl">
              <span className="font-label text-label-sm text-wheat-yellow">
                {tr('القطب الرائد · ولاية مستغانم (27)', 'Pôle historique · Mostaganem', 'Core Mandate · Mostaganem')}
              </span>
              <h3 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-white text-balance">
                {tr('الحمضيات، البطاطا، وسهل مينا', 'Agrumes, maraîchage & plaine de la Mina', 'Citrus, Produce & Mina Plain')}
              </h3>
              <p className="font-body text-body-md text-white/85">
                {tr(
                  'قروض «الرفيق» و«التحدي» لدعم بساتين الحمضيات وإنتاج البطاطا وأنظمة السقي بالتنقيط في ماسرة، عين تادلس، بوقيراط، وسيدي لخضر.',
                  'Crédits Er-Rafik et Ettahadi pour les agrumes, la pomme de terre et l’irrigation moderne à Mesra, Aïn Tédelès, Bouguirat et Sidi Lakhdar.',
                  'Er-Rafik and Ettahadi loans backing citrus, potato farming, and drip irrigation across Mesra, Aïn Tédelès, Bouguirat, and Sidi Lakhdar.'
                )}
              </p>
              <span className="inline-flex items-center gap-xs pt-xs font-label text-label-md text-wheat-yellow">
                <span>{tr('استكشف برامج التمويل الفلاحي', 'Découvrir les programmes agricoles', 'Explore agricultural financing')}</span>
                <Icon name={arrowIcon} className="text-[17px]" />
              </span>
            </div>
          </button>

          <div className="lg:col-span-5 flex flex-col gap-lg">
            <button
              type="button"
              onClick={() => navigate('individuals')}
              className="flex-1 group relative min-h-[218px] rounded-lg overflow-hidden border border-outline-variant text-start flex flex-col justify-end"
            >
              <div className="absolute inset-0">
                <SmartImage
                  src={BADR_IMAGES.individualsAdvisory}
                  alt={tr('استقبال ومرافقة الأفراد والعائلات', 'Accompagnement des particuliers', 'Personal banking consultation at BADR')}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  fallbackIcon="person"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141B1E]/88 via-[#141B1E]/30 to-transparent" />
              </div>
              <div className="relative z-10 p-lg flex flex-col gap-xs">
                <span className="font-label text-label-sm text-wheat-yellow">
                  {tr('الأفراد والعائلات', 'Particuliers', 'Individuals')}
                </span>
                <h3 className="font-title text-title-lg text-white">
                  {tr('حسابات جارية، ادخار وتمويل عقاري', 'Comptes, épargne & crédit immobilier', 'Accounts, Savings & Home Loans')}
                </h3>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('businesses')}
              className="flex-1 group relative min-h-[218px] rounded-lg overflow-hidden border border-outline-variant text-start flex flex-col justify-end"
            >
              <div className="absolute inset-0">
                <SmartImage
                  src={BADR_IMAGES.corporateSmeMeeting}
                  alt={tr('مرافقة المؤسسات والتجارة الخارجية', 'Pôle entreprises et commerce extérieur', 'Corporate banking advisory meeting')}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  fallbackIcon="domain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2944]/90 via-[#0D2944]/32 to-transparent" />
              </div>
              <div className="relative z-10 p-lg flex flex-col gap-xs">
                <span className="font-label text-label-sm text-wheat-yellow">
                  {tr('المؤسسات والمهنيون', 'Entreprises & Pros', 'Businesses & Pros')}
                </span>
                <h3 className="font-title text-title-lg text-white">
                  {tr('تمويل الاستثمار والتجارة الخارجية', 'Investissement & commerce extérieur', 'Investment & Foreign Trade')}
                </h3>
              </div>
            </button>
          </div>
        </div>

        {/* Row 2: CIB Cards Studio (6) + Islamic & Private Banking Hall (6) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg items-stretch">
          <button
            type="button"
            onClick={() => navigate('cards')}
            className="group bg-surface border border-outline-variant hover:border-primary rounded-lg overflow-hidden grid grid-cols-1 sm:grid-cols-12 text-start transition-colors"
          >
            <div className="sm:col-span-6 min-h-[220px] overflow-hidden">
              <SmartImage
                src={BADR_IMAGES.cibCardsStudio}
                alt={tr('مجموعة بطاقات BADR CIB الذهبية والكلاسيكية والأعمال', 'Gamme de cartes BADR CIB et Business', 'BADR CIB and Business payment cards on travertine stone')}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                fallbackIcon="credit_card"
              />
            </div>
            <div className="sm:col-span-6 p-lg sm:p-xl flex flex-col justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-primary">
                  {tr('وسائل الدفع البيبنكية', 'Moyens de paiement', 'Payment Cards')}
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  {tr('بطاقات CIB الكلاسيكية، الذهبية، والأعمال', 'Cartes CIB Classic, Gold & Business', 'CIB Classic, Gold & Business')}
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {tr(
                    'سحب ودفع إلكتروني آمن بسقوف تصل إلى 200,000 دج أسبوعياً.',
                    'Retraits et e-paiements sécurisés jusqu’à 200 000 DA par semaine.',
                    'Secure nationwide ATM and online limits up to 200,000 DA weekly.'
                  )}
                </p>
              </div>
              <span className="inline-flex items-center gap-xs font-label text-label-md text-primary">
                <span>{tr('قارن البطاقات', 'Comparer les cartes', 'Compare cards')}</span>
                <Icon name={arrowIcon} className="text-[16px]" />
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('about')}
            className="group bg-surface-ivory border border-outline-variant hover:border-primary rounded-lg overflow-hidden grid grid-cols-1 sm:grid-cols-12 text-start transition-colors"
          >
            <div className="sm:col-span-6 min-h-[220px] overflow-hidden">
              <SmartImage
                src={BADR_IMAGES.privateBankingHall}
                alt={tr('قاعة الاستقبال الخاصة لبنك BADR بمستغانم', 'Salon privé et finance islamique BADR Mostaganem', 'Sunlit limestone banking lounge in Mostaganem')}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                fallbackIcon="account_balance"
              />
            </div>
            <div className="sm:col-span-6 p-lg sm:p-xl flex flex-col justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-primary">
                  {tr('شبابيك الصيرفة الإسلامية', 'Finance Islamique', 'Islamic Finance')}
                </span>
                <h3 className="font-headline text-headline-md text-on-surface-ivory">
                  {tr('حلول تشاركية مطابقة لمبادئ الشريعة', 'Produits conformes à la Charia', 'Sharia-Compliant Banking Window')}
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {tr(
                    'حسابات ودائع، ادخار، ومرابحة عقارية وتجهيزية متاحة عبر شبكة وكالات BADR.',
                    'Comptes de dépôt, épargne et financement Mourabaha disponibles dans notre réseau.',
                    'Deposit accounts, savings, and Murabaha financing available across BADR branches.'
                  )}
                </p>
              </div>
              <span className="inline-flex items-center gap-xs font-label text-label-md text-primary">
                <span>{tr('اكتشف البنك', 'En savoir plus', 'Discover more')}</span>
                <Icon name={arrowIcon} className="text-[16px]" />
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* 4. SIGNATURE INTERACTIVE QUICK-SIMULATOR BAND */}
      <section className="bg-surface-ivory border-y border-outline-variant">
        <div className="max-w-[1320px] mx-auto px-md sm:px-lg py-section grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-md">
            <span className="font-label text-label-md text-primary">
              {tr('تقدير فوري · قبل زيارة الوكالة', 'Estimation immédiate', 'Instant Estimator')}
            </span>
            <h2 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-on-surface-ivory text-balance">
              {tr('احسب قسطك الشهري في ثوانٍ', 'Calculez votre mensualité en quelques secondes', 'Estimate Your Monthly Payment Instantly')}
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted">
              {tr(
                'جرّب المحاكاة السريعة للتمويل الفلاحي، أو افتح مركز المحاكيات الكامل لحساب السكن، الادخار، وقروض المؤسسات مع الجدول السنوي.',
                'Testez notre estimateur rapide, ou ouvrez le hub complet pour l’immobilier, l’épargne et les entreprises avec échéancier.',
                'Preview an agricultural financing rate right here, or launch the full hub for housing, savings, business loans, and yearly schedules.'
              )}
            </p>
            <div className="flex flex-wrap items-center gap-sm pt-xs">
              <button
                type="button"
                onClick={() => navigate('simulations')}
                className="inline-flex items-center gap-xs px-lg py-sm min-h-[46px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-md transition-colors"
              >
                <Icon name="calculate" className="text-[18px]" />
                <span>{tr('فتح المحاكيات الأربع', 'Tous les simulateurs', 'Open All 4 Simulators')}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  saveSimulation({
                    kind: 'agricultural',
                    title: tr('محاكاة سريعة من الرئيسية', 'Estimation rapide accueil', 'Homepage quick estimate'),
                    amount: quickAmount,
                    years: quickYears,
                    ratePct: 4,
                    monthlyValue: quickMonthly,
                    totalValue: quickMonthly * quickYears * 12,
                    interestOrGain: Math.max(0, quickMonthly * quickYears * 12 - quickAmount),
                    meta: `Ettahadi · 4.0% · ${quickYears} ${tr('سنوات', 'ans', 'years')}`,
                  })
                }
                className="inline-flex items-center gap-xs px-lg py-sm min-h-[46px] rounded border border-primary/40 text-primary bg-surface hover:border-primary font-label text-label-md transition-colors"
              >
                <Icon name="bookmark_add" className="text-[18px]" />
                <span>{tr('حفظ في فضاء الزبون', 'Enregistrer', 'Save Estimate')}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-lg p-lg sm:p-xl lg:p-2xl flex flex-col gap-lg sm:gap-xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md pb-lg border-b border-outline-variant">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">
                  {tr('القسط الشهري التقديري (نسبة استرشادية 4.0%)', 'Mensualité estimée (taux indicatif 4,0 %)', 'Estimated Monthly Payment (4.0% indicative)')}
                </span>
                <span className="font-display text-display-lg-mobile sm:text-display-lg text-primary tabular-nums" dir="ltr">
                  {formatDzd(quickMonthly)}
                </span>
              </div>
              <span className="font-mono text-mono-md text-on-surface-muted tabular-nums" dir="ltr">
                {quickYears} {tr('سنوات', 'ans', 'yrs')} · {quickYears * 12} {tr('شهراً', 'mois', 'mo')}
              </span>
            </div>

            <label className="flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-on-surface">
                  {tr('مبلغ التمويل المطلوب', 'Montant souhaité', 'Financing Amount')}
                </span>
                <span className="font-mono text-title-md text-primary tabular-nums" dir="ltr">
                  {formatDzd(quickAmount)}
                </span>
              </div>
              <input
                type="range"
                min={500000}
                max={20000000}
                step={250000}
                value={quickAmount}
                onChange={(e) => setQuickAmount(Number(e.target.value))}
                className="w-full"
              />
            </label>

            <label className="flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-on-surface">
                  {tr('مدة السداد', 'Durée de remboursement', 'Repayment Term')}
                </span>
                <span className="font-mono text-title-md text-primary tabular-nums">
                  {quickYears} {tr('سنوات', 'ans', 'years')}
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={10}
                step={1}
                value={quickYears}
                onChange={(e) => setQuickYears(Number(e.target.value))}
                className="w-full"
              />
            </label>
          </div>
        </div>
      </section>

      {/* 5. DIGITAL BANKING (MyBADR) SPLIT SHOWCASE */}
      <section className="max-w-[1320px] mx-auto px-md sm:px-lg py-section grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
        <div className="lg:col-span-6 rounded-lg overflow-hidden border border-outline-variant h-[320px] lg:h-[430px]">
          <SmartImage
            src={BADR_IMAGES.digitalMobileApp}
            alt={tr(
              'استخدام تطبيق MyBADR للخدمات المصرفية عبر الهاتف',
              'Application mobile bancaire MyBADR sur smartphone',
              'Professional using the MyBADR mobile banking app'
            )}
            className="w-full h-full object-cover"
            fallbackIcon="smartphone"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-lg">
          <span className="font-label text-label-md text-banking-blue">
            {tr('البنك الرقمي · MyBADR', 'Banque à distance · MyBADR', 'Digital Banking · MyBADR')}
          </span>
          <h2 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-on-surface text-balance">
            {tr('حساباتك، بطاقاتك، وتحويلاتك أينما كنت', 'Votre banque toujours à portée de main', 'Your Bank, Always Within Reach')}
          </h2>
          <p className="font-body text-body-lg text-on-surface-muted max-w-prose">
            {tr(
              'تابع أرصدتك، انسخ رقم الهوية البنكية (RIB)، تحكم في إعدادات بطاقات CIB، وتابع كل محاكاة قمت بحفظها ضمن فضاء رقمي آمن وسلس.',
              'Consultez vos soldes, copiez votre RIB, pilotez vos cartes CIB et suivez vos simulations enregistrées depuis un espace fluide et sécurisé.',
              'Check balances, copy your RIB, manage CIB card security settings, and review saved financing plans in one calm, secure space.'
            )}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
            {[
              tr('كشف فوري للحسابات ونسخ RIB', 'Relevés instantanés et copie RIB', 'Instant statements & RIB copy'),
              tr('التحكم في تجميد بطاقة CIB', 'Gel et dégel de carte CIB', 'One-tap CIB card freeze'),
              tr('تنبيهات SMS لكل عملية مالية', 'Alertes SMS en temps réel', 'Real-time SMS notifications'),
              tr('مزامنة كاملة مع المحاكيات', 'Synchronisé aux simulateurs', 'Synced with saved simulations'),
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-sm font-body text-body-md text-on-surface">
                <Icon name="check_circle" className="text-primary text-[19px] shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-sm pt-xs">
            <button
              type="button"
              onClick={() => navigate('client')}
              className="inline-flex items-center gap-xs px-xl py-sm min-h-[48px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-lg transition-colors"
            >
              <Icon name="account_circle" className="text-[19px]" />
              <span>{tr('الدخول إلى فضاء الزبون', 'Ouvrir l’espace client', 'Enter Client Space')}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('digital')}
              className="inline-flex items-center gap-xs px-lg py-sm min-h-[48px] rounded border border-banking-blue/35 text-banking-blue hover:bg-tertiary-container font-label text-label-md transition-colors"
            >
              <Icon name="shield_lock" className="text-[18px]" />
              <span>{tr('البوابة الرقمية الرسمية', 'Portail MyBADR', 'Digital Gateway')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 6. 3-TIER EDITORIAL NEWSROOM & PUBLICATIONS */}
      <section className="bg-surface-neutral border-t border-outline-variant">
        <div className="max-w-[1320px] mx-auto px-md sm:px-lg py-section grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
          {/* News (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-lg">
            <div className="flex items-end justify-between border-b border-outline-variant pb-md">
              <div>
                <span className="font-label text-label-sm text-primary">
                  {tr('المركز الإعلامي', 'Salle de presse', 'Newsroom')}
                </span>
                <h2 className="font-headline text-headline-lg text-on-surface mt-0.5">
                  {tr('آخر الأخبار والبيانات', 'Actualités & Communiqués', 'Latest News & Releases')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('news')}
                className="font-label text-label-md text-primary hover:underline whitespace-nowrap"
              >
                {tr('عرض الكل', 'Tout voir', 'View all')}
              </button>
            </div>

            {leadStory && (
              <article
                onClick={() => navigate('news', { newsId: leadStory.id })}
                className="cursor-pointer group bg-surface border border-outline-variant hover:border-primary rounded-lg overflow-hidden transition-colors"
              >
                <div className="h-60 sm:h-64 overflow-hidden">
                  <SmartImage
                    src={leadStory.image}
                    alt={getNewsTitle(leadStory)}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    fallbackIcon="newspaper"
                  />
                </div>
                <div className="p-lg sm:p-xl flex flex-col gap-xs">
                  <div className="flex items-center gap-xs font-label text-label-sm text-on-surface-muted tabular-nums">
                    <span className="text-primary">{leadStory.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{language === 'ar' ? leadStory.displayDateAr : leadStory.date}</span>
                  </div>
                  <h3 className="font-headline text-headline-md text-on-surface group-hover:text-primary transition-colors text-balance">
                    {getNewsTitle(leadStory)}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted line-clamp-2">
                    {getNewsSummary(leadStory)}
                  </p>
                </div>
              </article>
            )}

            <div className="flex flex-col divide-y divide-outline-variant bg-surface border border-outline-variant rounded-lg overflow-hidden">
              {secondaryStories.map((item) => (
                <article
                  key={item.id}
                  onClick={() => navigate('news', { newsId: item.id })}
                  className="cursor-pointer group p-lg grid grid-cols-12 gap-md items-center hover:bg-surface-tint transition-colors"
                >
                  <div className="col-span-4 sm:col-span-3 h-20 rounded overflow-hidden">
                    <SmartImage
                      src={item.image}
                      alt={getNewsTitle(item)}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      fallbackIcon="newspaper"
                    />
                  </div>
                  <div className="col-span-8 sm:col-span-9 flex flex-col gap-0.5 min-w-0">
                    <div className="flex items-center gap-xs font-label text-label-sm text-on-surface-muted tabular-nums">
                      <span className="text-primary">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{language === 'ar' ? item.displayDateAr : item.date}</span>
                    </div>
                    <h3 className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                      {getNewsTitle(item)}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Rail: Publications + Branch Search (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-xl">
            <div className="bg-surface border border-outline-variant rounded-lg p-lg sm:p-xl flex flex-col gap-md">
              <div className="flex items-center justify-between border-b border-outline-variant pb-sm">
                <button
                  type="button"
                  onClick={() => navigate('publications')}
                  className="font-headline text-headline-md text-on-surface hover:text-primary transition-colors"
                >
                  {tr('المنشورات والتقارير', 'Publications officielles', 'Official Publications')}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('publications')}
                  className="font-label text-label-sm text-primary hover:underline"
                >
                  {tr('المكتبة', 'Bibliothèque', 'Library')}
                </button>
              </div>
              <div className="flex flex-col divide-y divide-outline-variant">
                {topPubs.map((pub) => (
                  <button
                    key={pub.id}
                    type="button"
                    onClick={() => setPreviewPub(pub)}
                    className="py-sm flex items-center justify-between gap-md text-start hover:text-primary transition-colors"
                  >
                    <div className="flex items-center gap-sm min-w-0">
                      <Icon name="description" className="text-primary text-[19px] shrink-0" />
                      <span className="font-body text-body-md truncate">{getPubTitle(pub)}</span>
                    </div>
                    <span className="font-mono text-mono-md text-on-surface-muted tabular-nums shrink-0">
                      {pub.year}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleBranchSearch}
              className="bg-surface-ivory border border-outline-variant rounded-lg p-lg sm:p-xl flex flex-col gap-md"
            >
              <span className="font-label text-label-sm text-primary">
                {tr('شبكة ولاية مستغانم · 27', 'Réseau Mostaganem · 27', 'Mostaganem Network · 27')}
              </span>
              <h2 className="font-headline text-headline-md text-on-surface-ivory">
                {tr('ابحث عن أقرب وكالة في مستغانم', 'Rechercher une agence à Mostaganem', 'Find Your Nearest Branch')}
              </h2>
              <p className="font-body text-body-md text-on-surface-muted">
                {tr(
                  'أدخل اسم البلدية أو رمز الوكالة (866، 867، 872، 874، 878).',
                  'Saisissez une commune ou un code agence (866, 867, 872, 874, 878).',
                  'Enter a commune or agency code (866, 867, 872, 874, 878).'
                )}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-sm">
                <input
                  type="search"
                  value={branchQuery}
                  onChange={(e) => setBranchQuery(e.target.value)}
                  placeholder={tr('مستغانم، عين تادلس، سيدي لخضر...', 'Mostaganem, Aïn Tédelès, Mesra...', 'Mostaganem, Aïn Tédelès, Mesra...')}
                  className="flex-1 min-w-0 px-md py-sm min-h-[46px] rounded border border-outline bg-surface text-on-surface placeholder:text-on-surface-muted text-body-md"
                />
                <button
                  type="submit"
                  className="px-lg py-sm min-h-[46px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-md transition-colors shrink-0 w-full sm:w-auto"
                >
                  {tr('بحث', 'Chercher', 'Search')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 7. QUIET CLOSING INVITATION */}
      <section className="bg-primary text-on-primary border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-md sm:px-lg py-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-lg">
          <div className="flex flex-col gap-xs max-w-2xl">
            <h2 className="font-headline text-headline-xl-mobile sm:text-headline-lg text-white text-balance">
              {tr('جاهز للبدء في مشروعك القادم في مستغانم؟', 'Prêt à concrétiser votre projet à Mostaganem ?', 'Ready to Move Your Project Forward in Mostaganem?')}
            </h2>
            <p className="font-body text-body-md text-white/80">
              {tr(
                'تواصل مع مستشارنا في وكالة مستغانم (866) أو زر أقرب قطب فلاحي في دائرتك.',
                'Échangez avec un conseiller de l’agence 866 ou localisez votre pôle agricole.',
                'Speak with an advisor at Mostaganem Branch 866 or visit your nearest agricultural hub.'
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-sm shrink-0">
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="px-xl py-sm min-h-[48px] rounded bg-wheat-yellow text-on-wheat-yellow hover:bg-[#d8c15e] font-label text-label-lg transition-colors whitespace-nowrap"
            >
              {tr('تواصل مع مستشار', 'Contacter un conseiller', 'Contact an Advisor')}
            </button>
            <button
              type="button"
              onClick={() => navigate('branches')}
              className="px-lg py-sm min-h-[48px] rounded border border-white/40 text-white hover:bg-white/10 font-label text-label-md transition-colors whitespace-nowrap"
            >
              {tr('دليل الوكالات', 'Voir les agences', 'Browse Branches')}
            </button>
          </div>
        </div>
      </section>

      {/* Publication Quick Preview Modal */}
      <Modal
        open={Boolean(previewPub)}
        onClose={() => setPreviewPub(null)}
        title={previewPub ? getPubTitle(previewPub) : ''}
        subtitle={
          previewPub ? `${previewPub.category} · ${previewPub.year} · ${previewPub.fileSize}` : undefined
        }
      >
        {previewPub && (
          <div className="flex flex-col gap-lg">
            <p className="font-body text-body-lg text-on-surface leading-relaxed">
              {getPubSummary(previewPub)}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-md p-md bg-surface-neutral border border-outline-variant rounded-md">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">
                  {tr('التصنيف', 'Catégorie', 'Category')}
                </span>
                <span className="font-title text-title-md text-on-surface">{previewPub.category}</span>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">
                  {tr('الصفحات', 'Pages', 'Pages')}
                </span>
                <span className="font-mono text-mono-md text-on-surface tabular-nums">
                  {previewPub.pages}
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">
                  {tr('التحديث', 'Mise à jour', 'Updated')}
                </span>
                <span className="font-mono text-mono-md text-on-surface tabular-nums">
                  {previewPub.updatedAt}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-sm">
              <button
                type="button"
                onClick={() => {
                  downloadPublicationSummary(previewPub, language);
                  showToast(
                    tr('تم تحميل ملخص الوثيقة بنجاح.', 'Synthèse téléchargée.', 'Document summary downloaded.')
                  );
                }}
                className="inline-flex items-center gap-xs px-lg py-sm min-h-[44px] rounded border border-primary text-primary hover:bg-primary-container font-label text-label-md transition-colors"
              >
                <Icon name="download" className="text-[18px]" />
                <span>{tr('تحميل الملخص', 'Télécharger la fiche', 'Download Summary')}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPreviewPub(null);
                  navigate('publications');
                }}
                className="px-lg py-sm min-h-[44px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-md transition-colors"
              >
                {tr('فتح مكتبة المنشورات', 'Ouvrir la bibliothèque', 'Open Library')}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};
