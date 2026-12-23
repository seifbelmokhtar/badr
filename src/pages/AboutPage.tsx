import React from 'react';
import { Icon } from '../components/Icon';
import { SmartImage } from '../components/SmartImage';
import { useBadr } from '../context/BadrContext';
import { BADR_IMAGES } from '../data/seedData';

export const AboutPage: React.FC = () => {
  const { tr, navigate } = useBadr();

  const timeline = [
    {
      year: '1982',
      title: tr('التأسيس الرسمي', 'Création officielle', 'Official Founding'),
      desc: tr(
        'انطلاق نشاط البنك كمؤسسة متخصصة في تمويل الفلاحة والصناعات الغذائية.',
        'Lancement comme banque spécialisée dans le financement agricole et agroalimentaire.',
        'Established to finance Algeria’s agricultural sector and agro-food industries.'
      ),
    },
    {
      year: '1999',
      title: tr('البنك الشامل', 'Banque universelle', 'Universal Banking'),
      desc: tr(
        'توسيع النشاط ليشمل الأفراد، التجارة الخارجية، والمؤسسات الصناعية والخدمية.',
        'Extension aux particuliers, au commerce extérieur et aux entreprises industrielles.',
        'Expanded services to retail banking, foreign trade, and corporate enterprises.'
      ),
    },
    {
      year: '2010',
      title: tr('عصرنة الشبكة', 'Modernisation du réseau', 'Network Modernization'),
      desc: tr(
        'رقمنة الأنظمة المركزية وتعميم البطاقات البيبنكية عبر الوكالات الجهوية.',
        'Numérisation des systèmes centraux et déploiement des cartes interbancaires.',
        'Central core digitization and nationwide rollout of interbank payment cards.'
      ),
    },
    {
      year: '2026',
      title: tr('التحول الرقمي', 'Transformation digitale', 'Digital Transformation'),
      desc: tr(
        'إطلاق الجيل الجديد من الخدمات الرقمية وهيكلة المرافقة الاستثمارية.',
        'Nouvelle génération de services digitaux et accompagnement d’investissement.',
        'Launch of next-generation digital services and structured investment advisory.'
      ),
      ivory: true,
    },
  ];

  return (
    <>
      <section className="bg-surface-ivory border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-2xl lg:py-3xl grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-stretch badr-reveal">
          <div className="lg:col-span-6 flex flex-col justify-center gap-md">
            <span className="font-label text-label-md text-primary">
              {tr('عن المؤسسة · منذ 1982', 'À propos · Depuis 1982', 'About Us · Since 1982')}
            </span>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-surface-ivory text-balance">
              {tr(
                'ركيزة مصرفية في خدمة التنمية الوطنية',
                'Un pilier bancaire au service du développement national',
                'A Banking Pillar Serving National Development'
              )}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {tr(
                'تأسس بنك الفلاحة والتنمية الريفية بموجب المرسوم رقم 82-106 في 13 مارس 1982 كمؤسسة مالية عمومية متخصصة في تمويل القطاع الفلاحي والريفي، ليتوسع تدريجياً نحو مواكبة كافة القطاعات الاقتصادية والأفراد.',
                'Créée par le décret n° 82-106 du 13 mars 1982, la BADR est une institution financière publique dédiée au secteur agricole et rural, aujourd’hui ouverte à l’ensemble des acteurs économiques.',
                'Founded by Decree No. 82-106 on March 13, 1982, BADR began as Algeria’s public agricultural bank and expanded into a universal institution supporting individuals and businesses nationwide.'
              )}
            </p>
            <div className="pt-xs">
              <button
                type="button"
                onClick={() => navigate('publications')}
                className="inline-flex items-center gap-xs px-lg py-sm min-h-[44px] rounded border border-primary text-primary hover:bg-primary-container font-label text-label-md transition-colors"
              >
                <Icon name="description" className="text-[18px]" />
                <span>{tr('التقارير السنوية والحوكمة', 'Rapports annuels', 'Annual Reports')}</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] lg:min-h-[390px] border border-outline-variant rounded-lg overflow-hidden bg-surface">
              <SmartImage
                src={BADR_IMAGES.mostaganemHq}
                alt={tr(
                  'الواجهة المعمارية لبنك الفلاحة والتنمية الريفية بمستغانم',
                  'Agence principale de la BADR à Mostaganem',
                  'BADR Bank flagship facade in Mostaganem'
                )}
                className="w-full h-full object-cover"
                fallbackIcon="account_balance"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-section grid grid-cols-1 md:grid-cols-3 gap-xl items-stretch">
        {[
          {
            icon: 'flag',
            title: tr('رسالتنا', 'Notre mission', 'Our Mission'),
            body: tr(
              'توفير تمويلات مستدامة وخدمات مصرفية حديثة ترفع قدرات الإنتاج الفلاحي وتدعم المؤسسات والأسر الجزائرية.',
              'Offrir des financements durables et des services modernes pour renforcer la production agricole et accompagner les familles.',
              'Deliver sustainable financing and modern banking services that strengthen agricultural output and support families.'
            ),
          },
          {
            icon: 'visibility',
            title: tr('رؤيتنا', 'Notre vision', 'Our Vision'),
            body: tr(
              'أن نكون البنك المرجعي في التحول الرقمي والشمول المالي في الجزائر مع الحفاظ على ريادتنا في التمويل الفلاحي.',
              'Être la banque de référence en transformation digitale et inclusion financière tout en conservant notre leadership agricole.',
              'Be Algeria’s benchmark for digital transformation and financial inclusion while leading agricultural financing.'
            ),
          },
          {
            icon: 'verified_user',
            title: tr('قيمنا المؤسساتية', 'Nos valeurs', 'Our Values'),
            body: tr(
              'الثقة التاريخية، الشفافية، القرب من المواطن في كل ولاية، والابتكار المسؤول في الخدمة البنكية.',
              'Confiance historique, transparence, proximité dans chaque wilaya et innovation bancaire responsable.',
              'Enduring trust, transparency, regional proximity across all wilayas, and responsible innovation.'
            ),
            tint: true,
          },
        ].map((item) => (
          <article
            key={item.icon}
            className={`p-lg sm:p-xl border border-outline-variant rounded-md flex flex-col gap-md ${
              item.tint ? 'bg-surface-tint' : 'bg-surface'
            }`}
          >
            <Icon name={item.icon} className="text-primary text-[28px]" />
            <h2 className="font-headline text-headline-md text-on-surface">{item.title}</h2>
            <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
              {item.body}
            </p>
          </article>
        ))}
      </section>

      <section className="bg-surface-neutral border-y border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-xl">
          <div>
            <span className="font-label text-label-md text-primary">
              {tr('المسار التاريخي', 'Parcours historique', 'Historical Timeline')}
            </span>
            <h2 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-on-surface mt-xs">
              {tr('محطات رئيسية في مسيرة البنك', 'Grandes étapes', 'Key Milestones')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
            {timeline.map((step) => (
              <div
                key={step.year}
                className={`p-lg border border-outline-variant rounded-md flex flex-col gap-sm ${
                  step.ivory ? 'bg-surface-ivory' : 'bg-surface'
                }`}
              >
                <span className="font-mono text-headline-md text-primary tabular-nums">
                  {step.year}
                </span>
                <h3 className="font-title text-title-md text-on-surface">{step.title}</h3>
                <p className="font-body text-body-md text-on-surface-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-xl">
        <div>
          <span className="font-label text-label-md text-primary">
            {tr('الحوكمة والشفافية', 'Gouvernance & transparence', 'Governance & Transparency')}
          </span>
          <h2 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-on-surface mt-xs">
            {tr('الهيكل الإداري والرقابي', 'Structure de gouvernance', 'Oversight & Leadership')}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {[
            {
              kicker: tr('الهيئة العليا', 'Organe stratégique', 'Strategic Body'),
              title: tr('مجلس الإدارة', 'Conseil d’administration', 'Board of Directors'),
              desc: tr(
                'يحدد التوجهات الاستراتيجية للبنك ويصادق على السياسات الائتمانية السنوية.',
                'Définit les orientations stratégiques et approuve la politique annuelle de crédit.',
                'Sets strategic direction and approves annual credit and investment policies.'
              ),
            },
            {
              kicker: tr('التسيير التنفيذي', 'Direction exécutive', 'Executive Leadership'),
              title: tr('المديرية العامة', 'Direction Générale', 'Executive Management'),
              desc: tr(
                'تشرف على الأقطاب التجارية، المخاطر، التحول الرقمي، والمديريات الجهوية.',
                'Supervise les pôles commerciaux, les risques, le digital et le réseau régional.',
                'Oversees commercial divisions, risk management, digital transformation, and regional hubs.'
              ),
            },
            {
              kicker: tr('الرقابة والامتثال', 'Contrôle & conformité', 'Audit & Compliance'),
              title: tr('لجنة التدقيق والمخاطر', 'Comité d’audit et risques', 'Audit & Risk Committee'),
              desc: tr(
                'تضمن مطابقة العمليات المصرفية لمعايير بنك الجزائر والحوكمة الرشيدة.',
                'Garantit la conformité aux normes réglementaires et de bonne gouvernance.',
                'Ensures full alignment with Bank of Algeria regulations and institutional governance.'
              ),
            },
          ].map((g) => (
            <div
              key={g.title}
              className="p-lg bg-surface border border-outline-variant rounded-md flex flex-col gap-xs"
            >
              <span className="font-label text-label-sm text-primary">{g.kicker}</span>
              <h3 className="font-title text-title-lg text-on-surface">{g.title}</h3>
              <p className="font-body text-body-md text-on-surface-muted leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch pt-md">
          <div className="lg:col-span-6 rounded-lg overflow-hidden border border-outline-variant h-[280px] lg:h-auto lg:min-h-[320px]">
            <SmartImage
              src={BADR_IMAGES.privateBankingHall}
              alt={tr(
                'قاعة الاستقبال والاستشارة في المقر المؤسساتي لبنك BADR',
                'Salon de conseil institutionnel de la BADR à Alger',
                'Executive advisory hall inside BADR Algiers headquarters'
              )}
              className="w-full h-full object-cover"
              fallbackIcon="account_balance"
            />
          </div>
          <div className="lg:col-span-6 bg-surface-ivory border border-outline-variant rounded-lg p-lg sm:p-xl lg:p-2xl flex flex-col justify-center gap-md">
            <span className="font-label text-label-sm text-primary">
              {tr('التمثيل الجهوي · ولاية مستغانم (27)', 'Présence locale · Mostaganem (27)', 'Local Presence · Mostaganem (27)')}
            </span>
            <h3 className="font-headline text-headline-lg text-on-surface-ivory">
              {tr('طريق وهران، قرب دار الثقافة — مستغانم (27000)', 'Route d’Oran, Cour de la Culture — Mostaganem', 'Route d’Oran, near Cour de la Culture, Mostaganem')}
            </h3>
            <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
              {tr(
                'تغطي شبكة بنك BADR ولاية مستغانم عبر وكالات مستغانم الرئيسية (866)، سيدي لخضر (867)، عين تادلس (872)، بوقيراط (874)، وماسرة (878)، مع القطب الجهوي للاستغلال ومصلحة المؤسسات.',
                'Le réseau BADR couvre la wilaya de Mostaganem via les agences 866 (Mostaganem), 867 (Sidi Lakhdar), 872 (Aïn Tédelès), 874 (Bouguirat) et 878 (Mesra).',
                'BADR serves the Wilaya of Mostaganem through branches 866 (Mostaganem), 867 (Sidi Lakhdar), 872 (Aïn Tédelès), 874 (Bouguirat), and 878 (Mesra).'
              )}
            </p>
            <div className="flex flex-wrap gap-sm pt-xs">
              <button
                type="button"
                onClick={() => navigate('branches')}
                className="px-lg py-sm min-h-[44px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-md transition-colors"
              >
                {tr('تصفح شبكة الوكالات', 'Voir le réseau d’agences', 'Browse Branch Network')}
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="px-lg py-sm min-h-[44px] rounded border border-primary/40 text-primary hover:bg-primary-container font-label text-label-md transition-colors"
              >
                {tr('تواصل معنا', 'Nous contacter', 'Contact Us')}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
