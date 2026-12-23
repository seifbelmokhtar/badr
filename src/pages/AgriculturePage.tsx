import React, { useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { SmartImage } from '../components/SmartImage';
import { useBadr } from '../context/BadrContext';
import { BADR_IMAGES } from '../data/seedData';

export const AgriculturePage: React.FC = () => {
  const { navigate, tr, saveSimulation } = useBadr();

  // Interactive agricultural financing simulator
  const [amount, setAmount] = useState(5000000);
  const [years, setYears] = useState(5);
  const [program, setProgram] = useState<'seasonal' | 'investment' | 'equipment'>('investment');

  const rate = program === 'seasonal' ? 0.03 : program === 'equipment' ? 0.045 : 0.04;

  const estimate = useMemo(() => {
    const months = years * 12;
    const monthlyRate = rate / 12;
    const monthlyPayment =
      (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = monthlyPayment * months;
    return {
      monthly: Math.round(monthlyPayment),
      total: Math.round(totalPayment),
      interest: Math.round(totalPayment - amount),
    };
  }, [amount, years, rate]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const formatDzd = (val: number) => `${val.toLocaleString('en-US')} DA`;

  return (
    <>
      <section className="bg-surface-ivory border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-2xl lg:py-3xl grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-stretch badr-reveal">
          <div className="lg:col-span-6 flex flex-col justify-center gap-md">
            <nav
              aria-label={tr('مسار الصفحة', 'Fil d’Ariane', 'Breadcrumb')}
              className="flex items-center gap-xs text-on-surface-muted font-label text-label-sm"
            >
              <button
                type="button"
                onClick={() => navigate('home')}
                className="hover:text-primary transition-colors"
              >
                {tr('الرئيسية', 'Accueil', 'Home')}
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-primary">
                {tr('الفلاحة والتنمية الريفية', 'Agriculture & rural', 'Agriculture & Rural')}
              </span>
            </nav>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-surface-ivory text-balance">
              {tr(
                'تمويل الفلاحة والصيد البحري بولاية مستغانم',
                'Financer l’agriculture et la pêche à Mostaganem',
                'Financing Agriculture & Fisheries in Mostaganem'
              )}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {tr(
                'برامج موجهة لمنتجي الحمضيات والبطاطا في ماسرة وعين تادلس، مزارعي الحبوب في سهل مينا وصيرات وسيدي لخضر، ومهنيي الصيد البحري.',
                'Programmes dédiés aux agrumes et maraîchages de Mesra et Aïn Tédelès, aux céréales de la Mina et Sirat, et à la filière pêche de Mostaganem.',
                'Dedicated programs for citrus and produce growers in Mesra and Aïn Tédelès, Mina plain grain farms, and Mostaganem coastal fisheries.'
              )}
            </p>
            <div className="flex flex-wrap items-center gap-md pt-xs">
              <button
                type="button"
                onClick={() => scrollTo('financing-programs')}
                className="inline-flex items-center justify-center px-xl py-sm min-h-[46px] rounded bg-primary text-on-primary hover:bg-primary-dark transition-colors font-label text-label-lg"
              >
                {tr('استعرض برامج التمويل', 'Voir les programmes', 'Financing Programs')}
              </button>
              <button
                type="button"
                onClick={() => scrollTo('simulator')}
                className="inline-flex items-center justify-center px-lg py-sm min-h-[46px] rounded border border-primary/40 text-primary hover:border-primary hover:bg-primary-container transition-colors font-label text-label-md"
              >
                {tr('محاكي التمويل', 'Simulateur', 'Loan Estimator')}
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] lg:min-h-[380px] border border-outline-variant rounded-lg overflow-hidden bg-surface">
              <SmartImage
                src={BADR_IMAGES.mostaganemCitrus}
                alt={tr(
                  'بساتين الحمضيات والساحل الفلاحي لولاية مستغانم',
                  'Vergers d’agrumes sur le littoral de Mostaganem',
                  'Coastal citrus groves and farmland in Mostaganem'
                )}
                className="w-full h-full object-cover"
                fallbackIcon="agriculture"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-xl">
        <div className="flex flex-col gap-xs">
          <span className="font-label text-label-md text-primary">
            {tr('الفئات المستفيدة', 'Bénéficiaires', 'Who We Support')}
          </span>
          <h2 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-on-surface">
            {tr(
              'من نرافق في القطاع الفلاحي والريفي؟',
              'Qui accompagnons-nous dans le secteur agricole ?',
              'Agricultural & Rural Segments'
            )}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
          {[
            {
              icon: 'grass',
              title: tr('الحمضيات والخضر الموسمية (ماسرة وعين تادلس)', 'Agrumes & maraîchage (Mesra, Aïn Tédelès)', 'Citrus & Produce (Mesra, Aïn Tédelès)'),
              desc: tr(
                'تمويل حملات البطاطا والخضر وتجديد بساتين البرتقال والليمون مع شبكات السقي بالتنقيط.',
                'Financement de la pomme de terre, du maraîchage et de la modernisation des vergers d’agrumes.',
                'Funding potato and vegetable campaigns plus modern drip-irrigated citrus orchards.'
              ),
            },
            {
              icon: 'precision_manufacturing',
              title: tr('سهل مينا وصيرات وسيدي لخضر', 'Plaine de la Mina, Sirat & Sidi Lakhdar', 'Mina Plain, Sirat & Sidi Lakhdar'),
              desc: tr(
                'قروض موسمية واستثمارية للحبوب، مخازن التبريد، وحدات التوضيب، والصناعات التحويلية الغذائية.',
                'Crédits de campagne et d’investissement céréaliers, chambres froides et agro-industrie.',
                'Seasonal and investment loans for grain, cold storage, packaging, and agro-processing.'
              ),
            },
            {
              icon: 'water_drop',
              title: tr('الصيد البحري وتربية المائيات', 'Pêche & aquaculture (Port 27)', 'Fisheries & Aquaculture'),
              desc: tr(
                'مرافقة مهنيي ميناء مستغانم وسيدي لخضر في اقتناء التجهيزات، سلاسل التبريد، وتطوير مشاريع الاستزراع السمكي.',
                'Appui aux armateurs et producteurs du port de Mostaganem et de la chaîne du froid.',
                'Supporting Port of Mostaganem operators with vessel gear, cold-chain, and aquaculture investments.'
              ),
            },
          ].map((c) => (
            <article
              key={c.title}
              className="p-lg sm:p-xl bg-surface border border-outline-variant rounded-md flex flex-col gap-md"
            >
              <Icon name={c.icon} className="text-primary text-[28px]" />
              <h3 className="font-title text-title-lg text-on-surface">{c.title}</h3>
              <p className="font-body text-body-md text-on-surface-muted leading-relaxed">{c.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="financing-programs" className="bg-surface-neutral border-y border-outline-variant scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div>
              <span className="font-label text-label-md text-primary">
                {tr('صيغ التمويل المتاحة', 'Dispositifs de financement', 'Financing Lines')}
              </span>
              <h2 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-on-surface mt-xs">
                {tr('برامج القروض الفلاحية والاستثمارية', 'Programmes de crédits agricoles', 'Agricultural Loan Programs')}
              </h2>
            </div>
            <span className="font-label text-label-sm text-on-surface-muted">
              {tr('بيانات استرشادية', 'Données indicatives', 'Indicative figures')}
            </span>
          </div>

          <div className="w-full overflow-x-auto border border-outline-variant rounded-md bg-surface">
            <table className="w-full text-start border-collapse min-w-[640px]">
              <thead className="bg-primary-container border-b border-outline-variant">
                <tr>
                  <th scope="col" className="px-lg py-md text-start text-on-primary-container font-label text-label-md">
                    {tr('البرنامج التمويلي', 'Programme', 'Program')}
                  </th>
                  <th scope="col" className="px-lg py-md text-start text-on-primary-container font-label text-label-md">
                    {tr('الهدف الأساسي', 'Objet principal', 'Primary Purpose')}
                  </th>
                  <th scope="col" className="px-lg py-md text-start text-on-primary-container font-label text-label-md">
                    {tr('المدة التقديرية', 'Durée estimée', 'Estimated Term')}
                  </th>
                  <th scope="col" className="px-lg py-md text-start text-on-primary-container font-label text-label-md">
                    {tr('المساهمة / الامتياز', 'Avantage clé', 'Key Feature')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                <tr className="hover:bg-surface-tint transition-colors">
                  <td className="px-lg py-md font-title text-title-md text-primary">
                    {tr('القرض الموسمي «الرفيق»', 'Crédit de campagne « Er-Rafik »', 'Seasonal Credit “Er-Rafik”')}
                  </td>
                  <td className="px-lg py-md font-body text-body-md text-on-surface">
                    {tr(
                      'تغطية مصاريف الحرث، البذور، الأسمدة، ووقاية النباتات',
                      'Labour, semences, engrais et traitements phytosanitaires',
                      'Tillage, seeds, fertilizers, and crop protection'
                    )}
                  </td>
                  <td className="px-lg py-md font-mono text-mono-md text-on-surface-muted tabular-nums">
                    {tr('12 شهراً', '12 mois', '12 months')}
                  </td>
                  <td className="px-lg py-md font-body text-body-md text-on-surface">
                    {tr('دعم الفوائد وفق التنظيم الساري', 'Bonification selon réglementation', 'Subsidized interest per regulations')}
                  </td>
                </tr>
                <tr className="hover:bg-surface-tint transition-colors">
                  <td className="px-lg py-md font-title text-title-md text-primary">
                    {tr('قرض الاستثمار «التحدي»', 'Crédit d’investissement « Ettahadi »', 'Investment Credit “Ettahadi”')}
                  </td>
                  <td className="px-lg py-md font-body text-body-md text-on-surface">
                    {tr(
                      'استصلاح الأراضي، حفر الآبار، وغرس الأشجار المثمرة',
                      'Mise en valeur, forages et plantations arboricoles',
                      'Land reclamation, boreholes, and orchard planting'
                    )}
                  </td>
                  <td className="px-lg py-md font-mono text-mono-md text-on-surface-muted tabular-nums">
                    {tr('5 – 10 سنوات', '5 – 10 ans', '5 – 10 years')}
                  </td>
                  <td className="px-lg py-md font-body text-body-md text-on-surface">
                    {tr('فترة تأجيل سداد مرنة', 'Différé de remboursement flexible', 'Flexible grace period')}
                  </td>
                </tr>
                <tr className="hover:bg-surface-tint transition-colors">
                  <td className="px-lg py-md font-title text-title-md text-primary">
                    {tr('تمويل العتاد والمكننة الفلاحية', 'Financement matériel & mécanisation', 'Agricultural Equipment Loan')}
                  </td>
                  <td className="px-lg py-md font-body text-body-md text-on-surface">
                    {tr(
                      'اقتناء الجرارات، الحاصدات، وتجهيزات السقي الحديثة',
                      'Acquisition de tracteurs, moissonneuses et équipements d’irrigation',
                      'Tractors, harvesters, and modern irrigation equipment'
                    )}
                  </td>
                  <td className="px-lg py-md font-mono text-mono-md text-on-surface-muted tabular-nums">
                    {tr('3 – 7 سنوات', '3 – 7 ans', '3 – 7 years')}
                  </td>
                  <td className="px-lg py-md font-body text-body-md text-on-surface">
                    {tr('تمويل يصل إلى 80% من القيمة', 'Financement jusqu’à 80 %', 'Up to 80% coverage')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive Financing Simulator */}
      <section id="simulator" className="max-w-[1280px] mx-auto px-md sm:px-lg py-section grid grid-cols-1 lg:grid-cols-12 gap-xl items-start scroll-mt-20">
        <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-md sm:p-xl flex flex-col gap-lg">
          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-primary">
              {tr('أداة تقديرية', 'Outil indicatif', 'Indicative Tool')}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              {tr('محاكي التمويل الفلاحي', 'Simulateur de financement agricole', 'Agricultural Loan Estimator')}
            </h2>
          </div>

          <div className="flex flex-wrap gap-sm" role="group" aria-label="Program selector">
            {(
              [
                { id: 'seasonal', label: tr('الرفيق (موسمي)', 'Er-Rafik', 'Er-Rafik') },
                { id: 'investment', label: tr('التحدي (استثمار)', 'Ettahadi', 'Ettahadi') },
                { id: 'equipment', label: tr('عتاد فلاحي', 'Matériel', 'Equipment') },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setProgram(item.id);
                  if (item.id === 'seasonal') setYears(1);
                  else if (years === 1) setYears(5);
                }}
                className={`px-md py-sm min-h-[40px] rounded font-label text-label-md transition-colors ${
                  program === item.id
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-neutral border border-outline-variant text-on-surface hover:border-primary'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <label className="flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface">
                {tr('مبلغ التمويل المطلوب', 'Montant souhaité', 'Financing Amount')}
              </span>
              <span className="font-mono text-title-md text-primary tabular-nums" dir="ltr">
                {formatDzd(amount)}
              </span>
            </div>
            <input
              type="range"
              min={500000}
              max={30000000}
              step={250000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full accent-[#006B45]"
            />
          </label>

          <label className="flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface">
                {tr('مدة السداد', 'Durée de remboursement', 'Repayment Term')}
              </span>
              <span className="font-mono text-title-md text-primary tabular-nums">
                {years} {tr('سنوات', 'ans', 'years')}
              </span>
            </div>
            <input
              type="range"
              min={program === 'seasonal' ? 1 : 2}
              max={program === 'seasonal' ? 2 : 10}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-[#006B45]"
            />
          </label>
        </div>

        <div className="lg:col-span-5 bg-surface-ivory border border-outline-variant rounded-md p-lg sm:p-xl flex flex-col gap-lg">
          <div className="flex flex-col gap-xs pb-md border-b border-outline-variant">
            <span className="font-label text-label-sm text-on-surface-muted">
              {tr('القسط الشهري التقديري', 'Mensualité estimée', 'Estimated Monthly Payment')}
            </span>
            <span className="font-display text-headline-xl text-primary tabular-nums" dir="ltr">
              {formatDzd(estimate.monthly)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-md text-body-md">
            <div className="flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-surface-muted">
                {tr('إجمالي السداد', 'Total estimé', 'Total Repaid')}
              </span>
              <span className="font-mono text-mono-md text-on-surface tabular-nums" dir="ltr">
                {formatDzd(estimate.total)}
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-surface-muted">
                {tr('نسبة استرشادية سنوية', 'Taux indicatif', 'Indicative Rate')}
              </span>
              <span className="font-mono text-mono-md text-on-surface tabular-nums" dir="ltr">
                {(rate * 100).toFixed(1)}%
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-sm pt-sm">
            <button
              type="button"
              onClick={() => navigate('branches', { branchType: 'agri', branchQuery: '' })}
              className="inline-flex items-center justify-center gap-sm px-lg py-sm min-h-[46px] rounded bg-primary text-on-primary hover:bg-primary-dark transition-colors font-label text-label-lg"
            >
              <Icon name="location_on" className="text-[18px]" />
              <span>{tr('تحديد أقرب قطب فلاحي', 'Trouver un pôle agricole', 'Find an Agricultural Hub')}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                saveSimulation({
                  kind: 'agricultural',
                  title:
                    program === 'seasonal'
                      ? tr('قرض موسمي — الرفيق', 'Er-Rafik (campagne)', 'Er-Rafik (Seasonal)')
                      : program === 'equipment'
                        ? tr('تمويل عتاد فلاحي', 'Matériel agricole', 'Agricultural Equipment')
                        : tr('قرض استثماري — التحدي', 'Ettahadi (investissement)', 'Ettahadi (Investment)'),
                  amount,
                  years,
                  ratePct: rate * 100,
                  monthlyValue: estimate.monthly,
                  totalValue: estimate.total,
                  interestOrGain: estimate.interest,
                  meta: `${program} · ${(rate * 100).toFixed(1)}% · ${years} ${tr('سنوات', 'ans', 'years')}`,
                })
              }
              className="inline-flex items-center justify-center gap-xs px-lg py-sm min-h-[44px] rounded border border-primary/40 text-primary bg-surface hover:border-primary hover:bg-primary-container font-label text-label-md transition-colors"
            >
              <Icon name="bookmark_add" className="text-[18px]" />
              <span>{tr('حفظ المحاكاة في فضاء الزبون', 'Enregistrer la simulation', 'Save to Client Space')}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('simulations', { simulationKind: 'agricultural' })}
              className="inline-flex items-center justify-center gap-xs px-lg py-sm min-h-[40px] rounded font-label text-label-sm text-primary hover:underline"
            >
              <Icon name="calculate" className="text-[17px]" />
              <span>{tr('فتح جميع المحاكيات والجدول التفصيلي', 'Ouvrir tous les simulateurs', 'Open Full Simulators & Schedule')}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                navigate('contact', {
                  contactPreset: {
                    category: 'تمويل فلاحي واستثمار ريفي',
                    message: tr(
                      `طلب مرافقة تمويلية لمبلغ تقديري ${formatDzd(amount)} على مدى ${years} سنوات.`,
                      `Demande d’accompagnement pour un financement estimé à ${formatDzd(amount)} sur ${years} ans.`,
                      `Requesting advisory for an estimated ${formatDzd(amount)} agricultural financing over ${years} years.`
                    ),
                  },
                })
              }
              className="inline-flex items-center justify-center px-lg py-sm min-h-[44px] rounded border border-outline text-on-surface hover:border-primary hover:bg-surface font-label text-label-md transition-colors"
            >
              {tr('إرسال طلب مرافقة مالية', 'Envoyer cette demande', 'Request Advisory Quote')}
            </button>
          </div>
          <span className="font-label text-label-sm text-on-surface-muted">
            {tr(
              'هذه الحسابات تقديرية فقط ولا تمثل التزاماً تعاقدياً.',
              'Simulation indicative sans valeur contractuelle.',
              'Indicative calculation for planning purposes only.'
            )}
          </span>
        </div>
      </section>
    </>
  );
};
