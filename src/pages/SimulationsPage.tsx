import React, { useEffect, useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { useBadr } from '../context/BadrContext';
import { SimulationKind } from '../types/badr';

interface ScheduleRow {
  year: number;
  col1Label: string;
  col1: number;
  col2: number;
  col3: number;
  ending: number;
}

function downloadTextReport(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function calcAnnuity(principal: number, annualRate: number, periods: number, periodsPerYear: number) {
  if (principal <= 0 || periods <= 0) return 0;
  const r = annualRate / periodsPerYear;
  if (r === 0) return principal / periods;
  return (principal * r * Math.pow(1 + r, periods)) / (Math.pow(1 + r, periods) - 1);
}

function buildLoanSchedule(
  principal: number,
  annualRate: number,
  years: number,
  periodsPerYear: number
): ScheduleRow[] {
  const totalPeriods = years * periodsPerYear;
  const r = annualRate / periodsPerYear;
  const pmt = calcAnnuity(principal, annualRate, totalPeriods, periodsPerYear);
  let balance = principal;
  const rows: ScheduleRow[] = [];

  for (let y = 1; y <= years; y++) {
    const startBal = balance;
    let yearPrincipal = 0;
    let yearInterest = 0;
    for (let p = 0; p < periodsPerYear; p++) {
      const interest = balance * r;
      const prin = Math.min(balance, pmt - interest);
      yearInterest += interest;
      yearPrincipal += prin;
      balance = Math.max(0, balance - prin);
    }
    rows.push({
      year: y,
      col1Label: 'opening',
      col1: Math.round(startBal),
      col2: Math.round(yearPrincipal),
      col3: Math.round(yearInterest),
      ending: Math.round(balance),
    });
  }
  return rows;
}

export const SimulationsPage: React.FC = () => {
  const {
    tr,
    language,
    navigate,
    simulationKindPreset,
    clearSimulationKindPreset,
    saveSimulation,
    savedSimulations,
    clientAuthenticated,
    showToast,
  } = useBadr();

  const [kind, setKind] = useState<SimulationKind>(simulationKindPreset ?? 'agricultural');
  const [showSchedule, setShowSchedule] = useState(false);
  const [customTitle, setCustomTitle] = useState('');

  // Agricultural state
  const [agriProgram, setAgriProgram] = useState<'seasonal' | 'investment' | 'equipment'>('investment');
  const [agriAmount, setAgriAmount] = useState(5000000);
  const [agriYears, setAgriYears] = useState(5);
  const [agriGraceMonths, setAgriGraceMonths] = useState(0);

  // Housing & Personal Loan state
  const [housingType, setHousingType] = useState<'housing' | 'personal'>('housing');
  const [propertyPrice, setPropertyPrice] = useState(12000000);
  const [downPayment, setDownPayment] = useState(2500000);
  const [personalAmount, setPersonalAmount] = useState(1200000);
  const [housingYears, setHousingYears] = useState(15);
  const [monthlyIncome, setMonthlyIncome] = useState(180000);

  // Savings state
  const [savInitial, setSavInitial] = useState(250000);
  const [savMonthly, setSavMonthly] = useState(25000);
  const [savYears, setSavYears] = useState(5);
  const [savRatePct, setSavRatePct] = useState(3.5);

  // Business state
  const [bizAmount, setBizAmount] = useState(15000000);
  const [bizYears, setBizYears] = useState(7);
  const [bizRatePct, setBizRatePct] = useState(5.5);
  const [bizFreq, setBizFreq] = useState<'monthly' | 'quarterly'>('monthly');

  useEffect(() => {
    if (simulationKindPreset) {
      setKind(simulationKindPreset);
      clearSimulationKindPreset();
    }
  }, [simulationKindPreset, clearSimulationKindPreset]);

  const formatDzd = (val: number) => `${Math.round(val).toLocaleString('en-US')} DA`;
  const arrowIcon = language === 'ar' ? 'arrow_back' : 'arrow_forward';

  const result = useMemo(() => {
    if (kind === 'agricultural') {
      const ratePct = agriProgram === 'seasonal' ? 3 : agriProgram === 'equipment' ? 4.5 : 4;
      const rate = ratePct / 100;
      const effectiveYears = agriYears;
      const monthly = calcAnnuity(agriAmount, rate, effectiveYears * 12, 12);
      const graceInterest = agriGraceMonths > 0 ? agriAmount * (rate / 12) * agriGraceMonths : 0;
      const total = monthly * effectiveYears * 12 + graceInterest;
      const interest = total - agriAmount;
      const schedule = buildLoanSchedule(agriAmount, rate, effectiveYears, 12);
      const progLabel =
        agriProgram === 'seasonal'
          ? tr('القرض الموسمي «الرفيق»', 'Er-Rafik (campagne)', 'Er-Rafik (Seasonal)')
          : agriProgram === 'equipment'
            ? tr('تمويل العتاد الفلاحي', 'Matériel agricole', 'Agricultural Equipment')
            : tr('قرض الاستثمار «التحدي»', 'Ettahadi (investissement)', 'Ettahadi (Investment)');

      return {
        isSavings: false,
        defaultTitle: tr(
          `تمويل فلاحي — ${progLabel}`,
          `Financement agricole — ${progLabel}`,
          `Agricultural loan — ${progLabel}`
        ),
        principal: agriAmount,
        years: effectiveYears,
        ratePct,
        headlineLabel: tr('القسط الشهري التقديري', 'Mensualité estimée', 'Estimated Monthly Payment'),
        headlineValue: Math.round(monthly),
        secondaryLabel: tr('إجمالي السداد', 'Coût total remboursé', 'Total Repaid'),
        secondaryValue: Math.round(total),
        tertiaryLabel: tr('كلفة التمويل التقديرية', 'Intérêts estimés', 'Estimated Interest'),
        tertiaryValue: Math.round(interest),
        barA: agriAmount,
        barB: Math.max(0, interest),
        barALabel: tr('رأس المال', 'Capital', 'Principal'),
        barBLabel: tr('الفوائد التقديرية', 'Intérêts', 'Interest'),
        meta: `${progLabel} · ${ratePct.toFixed(1)}% · ${effectiveYears} ${tr('سنوات', 'ans', 'years')}${
          agriGraceMonths > 0 ? ` · ${tr(`تأجيل ${agriGraceMonths} شهر`, `différé ${agriGraceMonths} mois`, `${agriGraceMonths} mo grace`)}` : ''
        }`,
        debtRatio: null as number | null,
        monthlyEquivalent: Math.round(monthly),
        schedule,
      };
    }

    if (kind === 'housing') {
      const ratePct = housingType === 'housing' ? 5.5 : 7;
      const rate = ratePct / 100;
      const loanAmount =
        housingType === 'housing' ? Math.max(500000, propertyPrice - downPayment) : personalAmount;
      const monthly = calcAnnuity(loanAmount, rate, housingYears * 12, 12);
      const total = monthly * housingYears * 12;
      const interest = total - loanAmount;
      const debtRatio = monthlyIncome > 0 ? (monthly / monthlyIncome) * 100 : 0;
      const schedule = buildLoanSchedule(loanAmount, rate, housingYears, 12);
      const typeLabel =
        housingType === 'housing'
          ? tr('قرض عقاري سكني', 'Crédit immobilier', 'Housing Loan')
          : tr('قرض شخصي استهلاكي', 'Crédit consommation', 'Personal Loan');

      return {
        isSavings: false,
        defaultTitle: typeLabel,
        principal: loanAmount,
        years: housingYears,
        ratePct,
        headlineLabel: tr('القسط الشهري التقديري', 'Mensualité estimée', 'Estimated Monthly Payment'),
        headlineValue: Math.round(monthly),
        secondaryLabel: tr('المبلغ المموّل', 'Capital emprunté', 'Financed Principal'),
        secondaryValue: Math.round(loanAmount),
        tertiaryLabel: tr('إجمالي الفوائد', 'Intérêts totaux', 'Total Interest'),
        tertiaryValue: Math.round(interest),
        barA: loanAmount,
        barB: Math.max(0, interest),
        barALabel: tr('المبلغ المموّل', 'Capital', 'Principal'),
        barBLabel: tr('الفوائد', 'Intérêts', 'Interest'),
        meta: `${typeLabel} · ${ratePct.toFixed(1)}% · ${housingYears} ${tr('سنوات', 'ans', 'years')} · DTI ${debtRatio.toFixed(1)}%`,
        debtRatio,
        monthlyEquivalent: Math.round(monthly),
        schedule,
      };
    }

    if (kind === 'savings') {
      const monthlyRate = savRatePct / 100 / 12;
      let balance = savInitial;
      let deposited = savInitial;
      const schedule: ScheduleRow[] = [];

      for (let y = 1; y <= savYears; y++) {
        for (let m = 0; m < 12; m++) {
          balance = balance * (1 + monthlyRate) + savMonthly;
          deposited += savMonthly;
        }
        schedule.push({
          year: y,
          col1Label: 'deposits',
          col1: Math.round(deposited),
          col2: Math.round(savMonthly * 12),
          col3: Math.round(balance - deposited),
          ending: Math.round(balance),
        });
      }

      const gains = Math.max(0, balance - deposited);
      return {
        isSavings: true,
        defaultTitle: tr(
          `خطة ادخار لـ ${savYears} سنوات`,
          `Plan d’épargne sur ${savYears} ans`,
          `${savYears}-year savings plan`
        ),
        principal: savInitial,
        years: savYears,
        ratePct: savRatePct,
        headlineLabel: tr('الرصيد المتوقع عند الاستحقاق', 'Capital final estimé', 'Projected Final Balance'),
        headlineValue: Math.round(balance),
        secondaryLabel: tr('إجمالي الإيداعات', 'Total versé', 'Total Contributed'),
        secondaryValue: Math.round(deposited),
        tertiaryLabel: tr('العوائد التقديرية', 'Intérêts cumulés', 'Compound Gains'),
        tertiaryValue: Math.round(gains),
        barA: deposited,
        barB: gains,
        barALabel: tr('الإيداعات', 'Versements', 'Deposits'),
        barBLabel: tr('الأرباح المركّبة', 'Gains', 'Gains'),
        meta: `${tr('ادخار', 'Épargne', 'Savings')} · ${savRatePct.toFixed(1)}% · +${formatDzd(savMonthly)}/${tr('شهر', 'mois', 'mo')}`,
        debtRatio: null as number | null,
        monthlyEquivalent: savMonthly,
        schedule,
      };
    }

    // Business / investment loan
    const periodsPerYear = bizFreq === 'quarterly' ? 4 : 12;
    const rate = bizRatePct / 100;
    const pmt = calcAnnuity(bizAmount, rate, bizYears * periodsPerYear, periodsPerYear);
    const total = pmt * bizYears * periodsPerYear;
    const interest = total - bizAmount;
    const schedule = buildLoanSchedule(bizAmount, rate, bizYears, periodsPerYear);

    return {
      isSavings: false,
      defaultTitle: tr('قرض استثمار للمؤسسات PME/PMI', 'Crédit d’investissement PME/PMI', 'SME Investment Loan'),
      principal: bizAmount,
      years: bizYears,
      ratePct: bizRatePct,
      headlineLabel:
        bizFreq === 'quarterly'
          ? tr('القسط الفصلي التقديري', 'Échéance trimestrielle estimée', 'Estimated Quarterly Payment')
          : tr('القسط الشهري التقديري', 'Mensualité estimée', 'Estimated Monthly Payment'),
      headlineValue: Math.round(pmt),
      secondaryLabel: tr('إجمالي السداد', 'Total remboursé', 'Total Repaid'),
      secondaryValue: Math.round(total),
      tertiaryLabel: tr('كلفة التمويل', 'Intérêts estimés', 'Estimated Interest'),
      tertiaryValue: Math.round(interest),
      barA: bizAmount,
      barB: Math.max(0, interest),
      barALabel: tr('رأس المال', 'Capital', 'Principal'),
      barBLabel: tr('الفوائد', 'Intérêts', 'Interest'),
      meta: `PME/PMI · ${bizRatePct.toFixed(2)}% · ${bizYears} ${tr('سنوات', 'ans', 'years')} · ${
        bizFreq === 'quarterly' ? tr('فصلي', 'Trimestriel', 'Quarterly') : tr('شهري', 'Mensuel', 'Monthly')
      }`,
      debtRatio: null as number | null,
      monthlyEquivalent: Math.round(bizFreq === 'quarterly' ? pmt / 3 : pmt),
      schedule,
    };
  }, [
    kind,
    agriProgram,
    agriAmount,
    agriYears,
    agriGraceMonths,
    housingType,
    propertyPrice,
    downPayment,
    personalAmount,
    housingYears,
    monthlyIncome,
    savInitial,
    savMonthly,
    savYears,
    savRatePct,
    bizAmount,
    bizYears,
    bizRatePct,
    bizFreq,
    tr,
  ]);

  const totalBar = Math.max(1, result.barA + result.barB);
  const barAPct = Math.round((result.barA / totalBar) * 100);
  const barBPct = 100 - barAPct;

  const handleSave = () => {
    const title = customTitle.trim() || result.defaultTitle;
    saveSimulation({
      kind,
      title,
      amount: result.principal,
      years: result.years,
      ratePct: result.ratePct,
      monthlyValue: result.monthlyEquivalent,
      totalValue: result.isSavings ? result.headlineValue : result.secondaryValue,
      interestOrGain: result.tertiaryValue,
      meta: result.meta,
    });
    setCustomTitle('');
  };

  const handleDownload = () => {
    const title = customTitle.trim() || result.defaultTitle;
    const lines = [
      'BADR BANK — Simulation Summary',
      '========================================',
      `Title: ${title}`,
      `Date: ${new Date().toISOString().slice(0, 10)}`,
      `Parameters: ${result.meta}`,
      '',
      `${result.headlineLabel}: ${formatDzd(result.headlineValue)}`,
      `${result.secondaryLabel}: ${formatDzd(result.secondaryValue)}`,
      `${result.tertiaryLabel}: ${formatDzd(result.tertiaryValue)}`,
      '',
      'Yearly Breakdown:',
      ...result.schedule.map((row) =>
        result.isSavings
          ? `Year ${row.year}: Deposits ${formatDzd(row.col1)} | Gains ${formatDzd(row.col3)} | Balance ${formatDzd(row.ending)}`
          : `Year ${row.year}: Opening ${formatDzd(row.col1)} | Principal ${formatDzd(row.col2)} | Interest ${formatDzd(row.col3)} | Ending ${formatDzd(row.ending)}`
      ),
      '',
      'Note: Indicative simulation for planning purposes only; not a binding offer.',
    ];
    downloadTextReport(`badr-simulation-${kind}-${Date.now()}.txt`, lines.join('\n'));
    showToast(tr('تم تحميل ملخص المحاكاة بنجاح.', 'Synthèse téléchargée.', 'Simulation summary downloaded.'));
  };

  const handleSendToAdvisor = () => {
    const title = customTitle.trim() || result.defaultTitle;
    const category =
      kind === 'agricultural'
        ? 'تمويل فلاحي واستثمار ريفي'
        : kind === 'business'
          ? 'خدمات المؤسسات والتجارة الخارجية'
          : 'استفسار عام';
    navigate('contact', {
      contactPreset: {
        category,
        message: tr(
          `أرغب في مناقشة محاكاة: ${title} (${result.meta}). ${result.headlineLabel}: ${formatDzd(result.headlineValue)}.`,
          `Je souhaite échanger avec un conseiller sur ma simulation : ${title} (${result.meta}). ${result.headlineLabel} : ${formatDzd(result.headlineValue)}.`,
          `I would like to discuss my simulation: ${title} (${result.meta}). ${result.headlineLabel}: ${formatDzd(result.headlineValue)}.`
        ),
      },
    });
  };

  const tabs: { id: SimulationKind; icon: string; label: string; desc: string }[] = [
    {
      id: 'agricultural',
      icon: 'agriculture',
      label: tr('التمويل الفلاحي', 'Financement agricole', 'Agricultural Loan'),
      desc: tr('الرفيق، التحدي، والعتاد', 'Er-Rafik, Ettahadi, matériel', 'Er-Rafik, Ettahadi, equipment'),
    },
    {
      id: 'housing',
      icon: 'home',
      label: tr('السكن والقرض الشخصي', 'Immobilier & conso', 'Housing & Personal'),
      desc: tr('مع حساب نسبة المديونية', 'Avec taux d’endettement', 'With affordability check'),
    },
    {
      id: 'savings',
      icon: 'savings',
      label: tr('الادخار والاستثمار', 'Épargne & placement', 'Savings & Growth'),
      desc: tr('نمو العائد المركّب', 'Projection composée', 'Compound balance projection'),
    },
    {
      id: 'business',
      icon: 'business_center',
      label: tr('المؤسسات PME/PMI', 'Entreprises PME/PMI', 'Business Credit'),
      desc: tr('سداد شهري أو فصلي', 'Mensuel ou trimestriel', 'Monthly or quarterly terms'),
    },
  ];

  const debtStatus =
    result.debtRatio === null
      ? null
      : result.debtRatio <= 30
        ? {
            label: tr('مريح (أقل من 30%)', 'Confortable (≤ 30 %)', 'Comfortable (≤ 30%)'),
            textClass: 'text-primary',
            barClass: 'bg-primary',
          }
        : result.debtRatio <= 40
          ? {
              label: tr('متوازن (30% – 40%)', 'Modéré (30 – 40 %)', 'Moderate (30–40%)'),
              textClass: 'text-banking-blue',
              barClass: 'bg-banking-blue',
            }
          : {
              label: tr('مرتفع (فوق 40%)', 'Élevé (> 40 %)', 'High (> 40%)'),
              textClass: 'text-error',
              barClass: 'bg-error',
            };

  return (
    <>
      {/* Editorial Hero */}
      <section className="bg-surface-ivory border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-2xl flex flex-col lg:flex-row lg:items-end justify-between gap-lg badr-reveal">
          <div className="flex flex-col gap-md max-w-2xl">
            <nav
              aria-label={tr('مسار الصفحة', 'Fil d’Ariane', 'Breadcrumb')}
              className="flex items-center gap-xs text-on-surface-muted font-label text-label-sm"
            >
              <button type="button" onClick={() => navigate('home')} className="hover:text-primary transition-colors">
                {tr('الرئيسية', 'Accueil', 'Home')}
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-primary">{tr('محاكيات الزبائن', 'Simulateurs clients', 'Client Simulators')}</span>
            </nav>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-surface-ivory text-balance">
              {tr('خطّط لمشاريعك بدقة قبل زيارة الوكالة', 'Simulez vos projets avant de venir en agence', 'Plan Your Financing With Clarity')}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              {tr(
                'أربع أدوات تفاعلية لحساب أقساط التمويل الفلاحي، السكن، الاستثمار، وتوقعات الادخار. يمكنك حفظ نتائجك مباشرة في فضاء الزبون أو إرسالها لمستشارك.',
                'Quatre calculateurs interactifs pour vos projets agricoles, immobiliers, professionnels et d’épargne. Enregistrez vos simulations dans votre espace client.',
                'Four interactive calculators for agricultural, housing, business, and savings plans. Save results directly to your Client Space or share with an advisor.'
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-sm shrink-0">
            <button
              type="button"
              onClick={() => navigate('client')}
              className="inline-flex items-center gap-sm px-lg py-sm min-h-[46px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-md transition-colors whitespace-nowrap"
            >
              <Icon name="account_circle" className="text-[19px]" />
              <span>
                {clientAuthenticated
                  ? tr(`فضاء الزبون (${savedSimulations.length})`, `Espace client (${savedSimulations.length})`, `Client Space (${savedSimulations.length})`)
                  : tr('الدخول إلى فضاء الزبون', 'Ouvrir l’espace client', 'Open Client Space')}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Calculator Section */}
      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-xl">
        {/* Segmented Calculator Switcher */}
        <div
          role="tablist"
          aria-label={tr('أنواع المحاكاة', 'Types de simulateurs', 'Simulator categories')}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md"
        >
          {tabs.map((tab) => {
            const active = kind === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setKind(tab.id);
                  setShowSchedule(false);
                }}
                className={`text-start p-lg rounded-md border transition-colors flex flex-col gap-xs ${
                  active
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface border-outline-variant text-on-surface hover:border-primary hover:bg-surface-tint'
                }`}
              >
                <div className="flex items-center gap-sm">
                  <Icon name={tab.icon} className={`text-[21px] ${active ? 'text-wheat-yellow' : 'text-primary'}`} />
                  <span className="font-title text-title-md">{tab.label}</span>
                </div>
                <span className={`font-body text-body-sm ${active ? 'text-on-primary/85' : 'text-on-surface-muted'}`}>
                  {tab.desc}
                </span>
              </button>
            );
          })}
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Controls Panel */}
          <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-md sm:p-xl flex flex-col gap-lg">
            {kind === 'agricultural' && (
              <>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-primary">
                    {tr('تمويل القطاع الفلاحي', 'Financement agricole', 'Agricultural Financing')}
                  </span>
                  <h2 className="font-headline text-headline-lg text-on-surface">
                    {tr('إعدادات محاكي الفلاحة', 'Paramètres de votre crédit agricole', 'Configure Your Agricultural Loan')}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-sm" role="group">
                  {(
                    [
                      { id: 'seasonal', label: tr('الرفيق (3.0%)', 'Er-Rafik (3,0 %)', 'Er-Rafik (3.0%)') },
                      { id: 'investment', label: tr('التحدي (4.0%)', 'Ettahadi (4,0 %)', 'Ettahadi (4.0%)') },
                      { id: 'equipment', label: tr('عتاد فلاحي (4.5%)', 'Matériel (4,5 %)', 'Equipment (4.5%)') },
                    ] as const
                  ).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setAgriProgram(p.id);
                        if (p.id === 'seasonal') {
                          setAgriYears(1);
                          setAgriGraceMonths(0);
                        } else if (agriYears < 2) {
                          setAgriYears(5);
                        }
                      }}
                      className={`px-md py-sm min-h-[42px] rounded font-label text-label-md transition-colors ${
                        agriProgram === p.id
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-neutral border border-outline-variant text-on-surface hover:border-primary'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col gap-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-xs sm:gap-md">
                    <label htmlFor="agri-amount" className="font-label text-label-md text-on-surface">
                      {tr('مبلغ التمويل (دج)', 'Montant souhaité (DA)', 'Financing Amount (DA)')}
                    </label>
                    <input
                      id="agri-amount"
                      type="number"
                      min={500000}
                      max={30000000}
                      step={250000}
                      value={agriAmount}
                      onChange={(e) => setAgriAmount(Math.min(30000000, Math.max(500000, Number(e.target.value) || 500000)))}
                      dir="ltr"
                      className="w-full sm:w-40 px-sm py-2 sm:py-1.5 rounded border border-outline bg-surface text-end font-mono text-mono-md text-primary tabular-nums"
                    />
                  </div>
                  <input
                    type="range"
                    min={500000}
                    max={30000000}
                    step={250000}
                    value={agriAmount}
                    onChange={(e) => setAgriAmount(Number(e.target.value))}
                    className="w-full accent-[#006B45]"
                  />
                  <div className="flex justify-between font-mono text-label-sm text-on-surface-muted tabular-nums" dir="ltr">
                    <span>500,000 DA</span>
                    <span>30,000,000 DA</span>
                  </div>
                </div>

                <div className="flex flex-col gap-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-on-surface">
                      {tr('مدة السداد', 'Durée de remboursement', 'Repayment Term')}
                    </span>
                    <span className="font-mono text-title-md text-primary tabular-nums">
                      {agriYears} {tr('سنوات', 'ans', 'years')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={agriProgram === 'seasonal' ? 1 : 2}
                    max={agriProgram === 'seasonal' ? 2 : agriProgram === 'equipment' ? 7 : 10}
                    step={1}
                    value={agriYears}
                    onChange={(e) => setAgriYears(Number(e.target.value))}
                    className="w-full accent-[#006B45]"
                  />
                </div>

                {agriProgram !== 'seasonal' && (
                  <div className="flex flex-col gap-sm">
                    <span className="font-label text-label-md text-on-surface">
                      {tr('فترة التأجيل الاسترشادية', 'Différé de remboursement indicatif', 'Indicative Grace Period')}
                    </span>
                    <div className="flex flex-wrap gap-sm">
                      {[0, 6, 12].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setAgriGraceMonths(m)}
                          className={`px-md py-xs min-h-[38px] rounded font-label text-label-sm transition-colors ${
                            agriGraceMonths === m
                              ? 'bg-primary-container text-primary border border-primary'
                              : 'bg-surface border border-outline-variant text-on-surface-muted hover:border-primary'
                          }`}
                        >
                          {m === 0
                            ? tr('بدون تأجيل', 'Aucun', 'None')
                            : tr(`${m} أشهر`, `${m} mois`, `${m} months`)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {kind === 'housing' && (
              <>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-primary">
                    {tr('الأفراد والعائلات', 'Particuliers & familles', 'Individuals & Families')}
                  </span>
                  <h2 className="font-headline text-headline-lg text-on-surface">
                    {tr('محاكي السكن والقرض الشخصي', 'Simulateur immobilier & personnel', 'Housing & Personal Loan Estimator')}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-sm">
                  {(
                    [
                      { id: 'housing', label: tr('قرض عقاري سكني (5.5%)', 'Crédit immobilier (5,5 %)', 'Housing Loan (5.5%)') },
                      { id: 'personal', label: tr('قرض شخصي (7.0%)', 'Crédit personnel (7,0 %)', 'Personal Loan (7.0%)') },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setHousingType(item.id);
                        setHousingYears(item.id === 'housing' ? 15 : 3);
                      }}
                      className={`px-md py-sm min-h-[42px] rounded font-label text-label-md transition-colors ${
                        housingType === item.id
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-neutral border border-outline-variant text-on-surface hover:border-primary'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {housingType === 'housing' ? (
                  <>
                    <div className="flex flex-col gap-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-xs sm:gap-md">
                        <label htmlFor="prop-price" className="font-label text-label-md text-on-surface">
                          {tr('سعر العقار (دج)', 'Prix du bien (DA)', 'Property Price (DA)')}
                        </label>
                        <input
                          id="prop-price"
                          type="number"
                          min={2000000}
                          max={40000000}
                          step={500000}
                          value={propertyPrice}
                          onChange={(e) => {
                            const val = Math.min(40000000, Math.max(2000000, Number(e.target.value) || 2000000));
                            setPropertyPrice(val);
                            if (downPayment > val - 500000) setDownPayment(Math.max(0, val - 500000));
                          }}
                          dir="ltr"
                          className="w-full sm:w-40 px-sm py-2 sm:py-1.5 rounded border border-outline bg-surface text-end font-mono text-mono-md text-primary tabular-nums"
                        />
                      </div>
                      <input
                        type="range"
                        min={2000000}
                        max={40000000}
                        step={500000}
                        value={propertyPrice}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setPropertyPrice(val);
                          if (downPayment > val - 500000) setDownPayment(Math.max(0, val - 500000));
                        }}
                        className="w-full accent-[#006B45]"
                      />
                    </div>

                    <div className="flex flex-col gap-sm">
                      <div className="flex items-center justify-between gap-md">
                        <span className="font-label text-label-md text-on-surface">
                          {tr('المساهمة الشخصية', 'Apport personnel', 'Down Payment')}
                        </span>
                        <span className="font-mono text-title-md text-primary tabular-nums" dir="ltr">
                          {formatDzd(downPayment)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={Math.max(0, propertyPrice - 500000)}
                        step={250000}
                        value={downPayment}
                        onChange={(e) => setDownPayment(Number(e.target.value))}
                        className="w-full accent-[#006B45]"
                      />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col gap-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-xs sm:gap-md">
                      <label htmlFor="pers-amt" className="font-label text-label-md text-on-surface">
                        {tr('مبلغ القرض الشخصي', 'Montant souhaité', 'Loan Amount')}
                      </label>
                      <input
                        id="pers-amt"
                        type="number"
                        min={200000}
                        max={4000000}
                        step={100000}
                        value={personalAmount}
                        onChange={(e) => setPersonalAmount(Math.min(4000000, Math.max(200000, Number(e.target.value) || 200000)))}
                        dir="ltr"
                        className="w-full sm:w-40 px-sm py-2 sm:py-1.5 rounded border border-outline bg-surface text-end font-mono text-mono-md text-primary tabular-nums"
                      />
                    </div>
                    <input
                      type="range"
                      min={200000}
                      max={4000000}
                      step={100000}
                      value={personalAmount}
                      onChange={(e) => setPersonalAmount(Number(e.target.value))}
                      className="w-full accent-[#006B45]"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-on-surface">
                      {tr('مدة السداد', 'Durée', 'Loan Term')}
                    </span>
                    <span className="font-mono text-title-md text-primary tabular-nums">
                      {housingYears} {tr('سنوات', 'ans', 'years')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={housingType === 'housing' ? 5 : 1}
                    max={housingType === 'housing' ? 25 : 5}
                    step={1}
                    value={housingYears}
                    onChange={(e) => setHousingYears(Number(e.target.value))}
                    className="w-full accent-[#006B45]"
                  />
                </div>

                <div className="pt-sm border-t border-outline-variant flex flex-col gap-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-xs sm:gap-md">
                    <label htmlFor="monthly-income" className="font-label text-label-md text-on-surface">
                      {tr('صافي الدخل الشهري (لفحص القدرة)', 'Revenu mensuel net (DA)', 'Monthly Net Income (DA)')}
                    </label>
                    <input
                      id="monthly-income"
                      type="number"
                      min={30000}
                      max={1500000}
                      step={10000}
                      value={monthlyIncome}
                      onChange={(e) => setMonthlyIncome(Math.max(30000, Number(e.target.value) || 30000))}
                      dir="ltr"
                      className="w-full sm:w-40 px-sm py-2 sm:py-1.5 rounded border border-outline bg-surface text-end font-mono text-mono-md text-primary tabular-nums"
                    />
                  </div>
                  {result.debtRatio !== null && debtStatus && (
                    <div className="bg-surface-neutral border border-outline-variant rounded p-md flex flex-col gap-xs">
                      <div className="flex flex-wrap items-center justify-between gap-xs font-label text-label-sm">
                        <span className="text-on-surface-muted">
                          {tr('نسبة المديونية التقديرية', 'Taux d’endettement estimé', 'Estimated Debt-to-Income Ratio')}
                        </span>
                        <span className={`font-mono tabular-nums ${debtStatus.textClass}`}>
                          {result.debtRatio.toFixed(1)}% · {debtStatus.label}
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-sm bg-outline-variant overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${debtStatus.barClass}`}
                          style={{ width: `${Math.min(100, Math.round(result.debtRatio * 1.5))}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {kind === 'savings' && (
              <>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-primary">
                    {tr('دفتر الادخار والخطط المستقبلية', 'Épargne & placements', 'Savings & Future Goals')}
                  </span>
                  <h2 className="font-headline text-headline-lg text-on-surface">
                    {tr('محاكي نمو الادخار', 'Simulateur d’épargne', 'Savings Growth Estimator')}
                  </h2>
                </div>

                <div className="flex flex-col gap-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-xs sm:gap-md">
                    <label htmlFor="sav-initial" className="font-label text-label-md text-on-surface">
                      {tr('الإيداع الأولي (دج)', 'Versement initial (DA)', 'Initial Deposit (DA)')}
                    </label>
                    <input
                      id="sav-initial"
                      type="number"
                      min={0}
                      max={10000000}
                      step={50000}
                      value={savInitial}
                      onChange={(e) => setSavInitial(Math.max(0, Number(e.target.value) || 0))}
                      dir="ltr"
                      className="w-full sm:w-40 px-sm py-2 sm:py-1.5 rounded border border-outline bg-surface text-end font-mono text-mono-md text-primary tabular-nums"
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={5000000}
                    step={50000}
                    value={Math.min(5000000, savInitial)}
                    onChange={(e) => setSavInitial(Number(e.target.value))}
                    className="w-full accent-[#006B45]"
                  />
                </div>

                <div className="flex flex-col gap-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-xs sm:gap-md">
                    <label htmlFor="sav-monthly" className="font-label text-label-md text-on-surface">
                      {tr('الادخار الشهري المنتظم (دج)', 'Versement mensuel (DA)', 'Monthly Contribution (DA)')}
                    </label>
                    <input
                      id="sav-monthly"
                      type="number"
                      min={0}
                      max={500000}
                      step={5000}
                      value={savMonthly}
                      onChange={(e) => setSavMonthly(Math.max(0, Number(e.target.value) || 0))}
                      dir="ltr"
                      className="w-full sm:w-40 px-sm py-2 sm:py-1.5 rounded border border-outline bg-surface text-end font-mono text-mono-md text-primary tabular-nums"
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={300000}
                    step={5000}
                    value={Math.min(300000, savMonthly)}
                    onChange={(e) => setSavMonthly(Number(e.target.value))}
                    className="w-full accent-[#006B45]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
                  <div className="flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-on-surface">
                        {tr('المدة', 'Durée', 'Duration')}
                      </span>
                      <span className="font-mono text-title-md text-primary tabular-nums">
                        {savYears} {tr('سنوات', 'ans', 'years')}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={20}
                      step={1}
                      value={savYears}
                      onChange={(e) => setSavYears(Number(e.target.value))}
                      className="w-full accent-[#006B45]"
                    />
                  </div>
                  <div className="flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-on-surface">
                        {tr('نسبة العائد السنوي', 'Taux annuel', 'Annual Rate')}
                      </span>
                      <span className="font-mono text-title-md text-primary tabular-nums" dir="ltr">
                        {savRatePct.toFixed(1)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={5}
                      step={0.25}
                      value={savRatePct}
                      onChange={(e) => setSavRatePct(Number(e.target.value))}
                      className="w-full accent-[#006B45]"
                    />
                  </div>
                </div>
              </>
            )}

            {kind === 'business' && (
              <>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-primary">
                    {tr('تمويل الاستثمار والمهنيين', 'Entreprises & professionnels', 'Business & Investment')}
                  </span>
                  <h2 className="font-headline text-headline-lg text-on-surface">
                    {tr('محاكي قرض المؤسسات PME/PMI', 'Simulateur crédit d’investissement', 'SME Investment Loan Estimator')}
                  </h2>
                </div>

                <div className="flex flex-col gap-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-xs sm:gap-md">
                    <label htmlFor="biz-amount" className="font-label text-label-md text-on-surface">
                      {tr('مبلغ الاستثمار المطلوب (دج)', 'Montant du projet (DA)', 'Investment Amount (DA)')}
                    </label>
                    <input
                      id="biz-amount"
                      type="number"
                      min={1000000}
                      max={80000000}
                      step={1000000}
                      value={bizAmount}
                      onChange={(e) => setBizAmount(Math.min(80000000, Math.max(1000000, Number(e.target.value) || 1000000)))}
                      dir="ltr"
                      className="w-full sm:w-40 px-sm py-2 sm:py-1.5 rounded border border-outline bg-surface text-end font-mono text-mono-md text-primary tabular-nums"
                    />
                  </div>
                  <input
                    type="range"
                    min={1000000}
                    max={80000000}
                    step={1000000}
                    value={bizAmount}
                    onChange={(e) => setBizAmount(Number(e.target.value))}
                    className="w-full accent-[#006B45]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
                  <div className="flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-on-surface">
                        {tr('مدة التمويل', 'Durée', 'Repayment Term')}
                      </span>
                      <span className="font-mono text-title-md text-primary tabular-nums">
                        {bizYears} {tr('سنوات', 'ans', 'years')}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={12}
                      step={1}
                      value={bizYears}
                      onChange={(e) => setBizYears(Number(e.target.value))}
                      className="w-full accent-[#006B45]"
                    />
                  </div>

                  <div className="flex flex-col gap-sm">
                    <span className="font-label text-label-md text-on-surface">
                      {tr('نسبة الفائدة التقديرية', 'Taux indicatif', 'Indicative Rate')}
                    </span>
                    <div className="flex gap-xs">
                      {[5.25, 5.5, 6.25].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setBizRatePct(r)}
                          dir="ltr"
                          className={`flex-1 py-xs min-h-[38px] rounded font-mono text-label-sm transition-colors ${
                            bizRatePct === r
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-neutral border border-outline-variant text-on-surface hover:border-primary'
                          }`}
                        >
                          {r.toFixed(2)}%
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-sm">
                  <span className="font-label text-label-md text-on-surface">
                    {tr('دورية السداد', 'Périodicité de remboursement', 'Repayment Frequency')}
                  </span>
                  <div className="flex gap-sm">
                    {(
                      [
                        { id: 'monthly', label: tr('شهري', 'Mensuel', 'Monthly') },
                        { id: 'quarterly', label: tr('فصلي (كل 3 أشهر)', 'Trimestriel', 'Quarterly') },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setBizFreq(f.id)}
                        className={`px-md py-sm min-h-[40px] rounded font-label text-label-md transition-colors ${
                          bizFreq === f.id
                            ? 'bg-primary-container text-primary border border-primary'
                            : 'bg-surface border border-outline-variant text-on-surface-muted hover:border-primary'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Optional Custom Name before Saving */}
            <div className="pt-md border-t border-outline-variant flex flex-col gap-xs">
              <label htmlFor="sim-title" className="font-label text-label-sm text-on-surface-muted">
                {tr('عنوان اختياري عند الحفظ في فضاء الزبون', 'Libellé optionnel pour l’enregistrement', 'Optional label when saving to Client Space')}
              </label>
              <input
                id="sim-title"
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder={result.defaultTitle}
                className="w-full px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface placeholder:text-on-surface-muted text-body-md"
              />
            </div>
          </div>

          {/* Live Results Panel */}
          <div className="lg:col-span-5 bg-surface-ivory border border-outline-variant rounded-md p-md sm:p-xl flex flex-col gap-lg">
            <div className="flex flex-col gap-xs pb-md border-b border-outline-variant">
              <span className="font-label text-label-sm text-on-surface-muted">{result.headlineLabel}</span>
              <span className="font-display text-headline-xl text-primary tabular-nums" dir="ltr">
                {formatDzd(result.headlineValue)}
              </span>
              <span className="font-label text-label-sm text-on-surface-muted">{result.meta}</span>
            </div>

            <div className="grid grid-cols-2 gap-md">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">{result.secondaryLabel}</span>
                <span className="font-mono text-title-md text-on-surface tabular-nums" dir="ltr">
                  {formatDzd(result.secondaryValue)}
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">{result.tertiaryLabel}</span>
                <span className="font-mono text-title-md text-banking-blue tabular-nums" dir="ltr">
                  {formatDzd(result.tertiaryValue)}
                </span>
              </div>
            </div>

            {/* Clean Visual Breakdown Bar */}
            <div className="flex flex-col gap-xs">
              <div className="flex flex-wrap items-center justify-between gap-xs font-label text-label-sm text-on-surface-muted tabular-nums">
                <span>
                  {result.barALabel} ({barAPct}%)
                </span>
                <span>
                  {result.barBLabel} ({barBPct}%)
                </span>
              </div>
              <div className="w-full h-3 rounded-sm bg-outline-variant overflow-hidden flex">
                <div className="h-full bg-primary transition-all duration-300" style={{ width: `${barAPct}%` }} />
                <div className="h-full bg-wheat-yellow transition-all duration-300" style={{ width: `${barBPct}%` }} />
              </div>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-col gap-sm pt-xs">
              <button
                type="button"
                onClick={handleSave}
                className="w-full inline-flex items-center justify-center gap-sm px-lg py-sm min-h-[46px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-lg transition-colors"
              >
                <Icon name="bookmark_add" className="text-[19px]" />
                <span>{tr('حفظ في فضاء الزبون', 'Enregistrer dans l’espace client', 'Save to Client Space')}</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center justify-center gap-xs px-md py-sm min-h-[42px] rounded border border-primary/40 text-primary bg-surface hover:border-primary hover:bg-primary-container font-label text-label-md transition-colors"
                >
                  <Icon name="download" className="text-[18px]" />
                  <span>{tr('تحميل الملخص', 'Télécharger', 'Download')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSendToAdvisor}
                  className="inline-flex items-center justify-center gap-xs px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary font-label text-label-md transition-colors"
                >
                  <Icon name="send" className="text-[18px]" />
                  <span>{tr('إرسال لمستشار', 'Contacter un conseiller', 'Send to Advisor')}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-sm pt-sm border-t border-outline-variant">
              <button
                type="button"
                onClick={() => setShowSchedule((v) => !v)}
                className="inline-flex items-center gap-xs font-label text-label-md text-primary hover:underline"
              >
                <Icon name={showSchedule ? 'expand_less' : 'expand_more'} className="text-[18px]" />
                <span>
                  {showSchedule
                    ? tr('إخفاء الجدول السنوي', 'Masquer l’échéancier', 'Hide Yearly Schedule')
                    : tr('عرض الجدول السنوي المفصّل', 'Voir l’échéancier annuel', 'View Yearly Schedule')}
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('client')}
                className="inline-flex items-center gap-xs font-label text-label-sm text-on-surface-muted hover:text-primary"
              >
                <span>{tr('المحاكاة المحفوظة', 'Mes simulations', 'Saved')}</span>
                <span className="font-mono tabular-nums">({savedSimulations.length})</span>
                <Icon name={arrowIcon} className="text-[15px]" />
              </button>
            </div>

            <p className="font-label text-label-sm text-on-surface-muted">
              {tr(
                'جميع الحسابات استرشادية للتخطيط فقط ولا تشكّل عرضاً تعاقدياً نهائياً.',
                'Calculs indicatifs à titre informatif, sans valeur contractuelle.',
                'All figures are indicative estimates for planning only and do not represent a binding offer.'
              )}
            </p>
          </div>
        </div>

        {/* Expandable Yearly Amortization / Savings Projection Table */}
        {showSchedule && (
          <div className="bg-surface border border-outline-variant rounded-md overflow-hidden badr-reveal">
            <div className="px-md sm:px-lg py-md bg-surface-neutral border-b border-outline-variant flex flex-wrap items-center justify-between gap-sm">
              <h3 className="font-headline text-headline-md text-on-surface">
                {result.isSavings
                  ? tr('توقعات نمو الادخار سنة بسنة', 'Évolution annuelle de l’épargne', 'Yearly Savings Projection')
                  : tr('جدول السداد التقديري السنوي', 'Tableau d’amortissement annuel indicatif', 'Indicative Yearly Amortization Schedule')}
              </h3>
              <span className="font-mono text-label-sm text-on-surface-muted tabular-nums">
                {result.schedule.length} {tr('سنوات', 'ans', 'years')}
              </span>
            </div>
            <div className="w-full overflow-x-auto">
              <table className="w-full text-start border-collapse min-w-[600px]">
                <thead className="bg-primary-container border-b border-outline-variant">
                  <tr>
                    <th scope="col" className="px-lg py-sm text-start font-label text-label-sm text-on-primary-container">
                      {tr('السنة', 'Année', 'Year')}
                    </th>
                    <th scope="col" className="px-lg py-sm text-start font-label text-label-sm text-on-primary-container">
                      {result.isSavings
                        ? tr('مجموع الإيداعات', 'Versements cumulés', 'Cumulative Deposits')
                        : tr('الرصيد الافتتاحي', 'Capital initial', 'Opening Balance')}
                    </th>
                    <th scope="col" className="px-lg py-sm text-start font-label text-label-sm text-on-primary-container">
                      {result.isSavings
                        ? tr('إيداع السنة', 'Versement annuel', 'Annual Deposit')
                        : tr('أصل الدين المسدد', 'Principal remboursé', 'Principal Paid')}
                    </th>
                    <th scope="col" className="px-lg py-sm text-start font-label text-label-sm text-on-primary-container">
                      {result.isSavings
                        ? tr('العوائد التراكمية', 'Gains cumulés', 'Cumulative Gains')
                        : tr('الفوائد', 'Intérêts', 'Interest Paid')}
                    </th>
                    <th scope="col" className="px-lg py-sm text-start font-label text-label-sm text-on-primary-container">
                      {result.isSavings
                        ? tr('الرصيد النهائي', 'Solde final', 'Ending Balance')
                        : tr('الرصيد المتبقي', 'Capital restant', 'Ending Balance')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {result.schedule.map((row) => (
                    <tr key={row.year} className="hover:bg-surface-tint transition-colors">
                      <td className="px-lg py-sm font-mono text-mono-md text-primary tabular-nums">{row.year}</td>
                      <td className="px-lg py-sm font-mono text-mono-md text-on-surface tabular-nums" dir="ltr">
                        {formatDzd(row.col1)}
                      </td>
                      <td className="px-lg py-sm font-mono text-mono-md text-on-surface tabular-nums" dir="ltr">
                        {formatDzd(row.col2)}
                      </td>
                      <td className="px-lg py-sm font-mono text-mono-md text-banking-blue tabular-nums" dir="ltr">
                        {formatDzd(row.col3)}
                      </td>
                      <td className="px-lg py-sm font-mono text-mono-md text-on-surface font-medium tabular-nums" dir="ltr">
                        {formatDzd(row.ending)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </>
  );
};
