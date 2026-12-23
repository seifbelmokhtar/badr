import React, { useEffect, useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { useBadr } from '../context/BadrContext';

export const BranchLocatorPage: React.FC = () => {
  const {
    branches,
    branchSearchPreset,
    setBranchSearchPreset,
    branchTypePreset,
    clearBranchTypePreset,
    language,
    tr,
    navigate,
    showToast,
  } = useBadr();

  const [wilayaFilter, setWilayaFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'open' | 'agri'>('all');
  const [searchQuery, setSearchQuery] = useState(branchSearchPreset);
  const publishedBranches = useMemo(
    () => branches.filter((b) => b.status === 'published'),
    [branches]
  );
  const [selectedId, setSelectedId] = useState<string>(publishedBranches[0]?.id ?? '');

  useEffect(() => {
    if (branchSearchPreset) {
      setSearchQuery(branchSearchPreset);
      setBranchSearchPreset('');
    }
  }, [branchSearchPreset, setBranchSearchPreset]);

  useEffect(() => {
    if (branchTypePreset) {
      setTypeFilter(branchTypePreset);
      clearBranchTypePreset();
    }
  }, [branchTypePreset, clearBranchTypePreset]);

  const getName = (b: (typeof branches)[0]) =>
    language === 'fr' ? b.nameFr || b.nameAr : language === 'en' ? b.nameEn || b.nameAr : b.nameAr;

  const wilayaOptions = useMemo(() => {
    const map = new Map<string, string>();
    publishedBranches.forEach((b) => map.set(b.wilayaCode, b.wilayaName));
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [publishedBranches]);

  const filteredBranches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedBranches.filter((b) => {
      const matchW = wilayaFilter === 'all' || b.wilayaCode === wilayaFilter;
      const matchT = typeFilter === 'all' || b.type === typeFilter;
      const matchQ =
        !q ||
        getName(b).toLowerCase().includes(q) ||
        b.addressAr.toLowerCase().includes(q) ||
        b.wilayaName.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q);
      return matchW && matchT && matchQ;
    });
  }, [publishedBranches, wilayaFilter, typeFilter, searchQuery, language]);

  const activeBranch = useMemo(
    () =>
      filteredBranches.find((b) => b.id === selectedId) ??
      filteredBranches[0] ??
      publishedBranches[0],
    [filteredBranches, selectedId, publishedBranches]
  );

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    showToast(tr('تم نسخ بيانات الوكالة.', 'Coordonnées copiées.', 'Branch details copied.'), 'info');
  };

  return (
    <>
      <section className="bg-surface-ivory border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-xl flex flex-col lg:flex-row lg:items-end justify-between gap-lg badr-reveal">
          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-primary">
              {tr('ولاية مستغانم (27) · الشبكة الجهوية', 'Wilaya de Mostaganem (27) · Réseau local', 'Wilaya of Mostaganem (27) · Local Network')}
            </span>
            <h1 className="font-display text-headline-xl-mobile sm:text-headline-xl text-on-surface-ivory">
              {tr('وكالات بنك BADR في ولاية مستغانم', 'Agences BADR à Mostaganem', 'BADR Branches in Mostaganem')}
            </h1>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-sm w-full lg:w-auto">
            <select
              aria-label={tr('اختر الدائرة أو البلدية', 'Choisir la commune', 'Select commune')}
              value={wilayaFilter}
              onChange={(e) => setWilayaFilter(e.target.value)}
              className="w-full sm:w-auto px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
            >
              <option value="all">{tr('كل بلديات الولاية (27)', 'Toutes les communes (27)', 'All Communes (27)')}</option>
              {wilayaOptions.map(([code, name]) => (
                <option key={code} value={code}>
                  {code} — {name}
                </option>
              ))}
            </select>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={tr('ابحث بالمدينة أو رمز الوكالة (866...)...', 'Commune ou code agence (866...)...', 'Commune or code (866...)...')}
              className="w-full sm:w-64 px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface placeholder:text-on-surface-muted text-body-md"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-xl flex flex-col gap-lg">
        {/* Branch Type Segmented Filter */}
        <div className="flex flex-wrap items-center gap-sm" role="group" aria-label={tr('نوع الوكالة', 'Type d’agence', 'Branch type')}>
          {(
            [
              { id: 'all', label: tr('الكل', 'Toutes', 'All') },
              { id: 'open', label: tr('وكالات تجارية', 'Agences commerciales', 'Commercial') },
              { id: 'agri', label: tr('أقطاب فلاحية', 'Pôles agricoles', 'Agricultural Hubs') },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTypeFilter(item.id)}
              className={`px-md py-xs min-h-[38px] rounded font-label text-label-md transition-colors ${
                typeFilter === item.id
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-neutral border border-outline-variant text-on-surface hover:border-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
          <span className="ms-auto font-mono text-mono-md text-on-surface-muted tabular-nums">
            {filteredBranches.length} {tr('نتائج', 'résultats', 'results')}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Branch List (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-md">
            {filteredBranches.length === 0 ? (
              <div className="p-xl bg-surface-neutral border border-outline-variant rounded-md text-center flex flex-col gap-sm">
                <p className="font-title text-title-md text-on-surface">
                  {tr('لا توجد وكالات مطابقة.', 'Aucune agence trouvée.', 'No matching branches.')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setWilayaFilter('all');
                    setTypeFilter('all');
                    setSearchQuery('');
                  }}
                  className="font-label text-label-md text-primary hover:underline"
                >
                  {tr('إظهار كل الوكالات', 'Afficher tout le réseau', 'Reset filters')}
                </button>
              </div>
            ) : (
              filteredBranches.map((branch) => {
                const selected = activeBranch?.id === branch.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setSelectedId(branch.id)}
                    className={`text-start p-lg rounded-md flex flex-col gap-sm transition-colors border ${
                      selected
                        ? 'bg-surface-tint border-primary'
                        : 'bg-surface border-outline-variant hover:border-primary'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-sm w-full font-label text-label-sm">
                      <span className="font-mono text-mono-md text-primary tabular-nums">
                        {branch.code} · {branch.wilayaCode}
                      </span>
                      <span className="text-on-surface-muted">
                        {branch.type === 'agri'
                          ? tr('قطب فلاحي', 'Pôle agricole', 'Agri Hub')
                          : tr('وكالة تجارية', 'Commerciale', 'Commercial')}
                      </span>
                    </div>
                    <h2 className="font-title text-title-md text-on-surface">{getName(branch)}</h2>
                    <p className="font-body text-body-md text-on-surface-muted">{branch.addressAr}</p>
                    <div className="pt-xs border-t border-outline-variant flex items-center justify-between w-full text-label-sm text-on-surface-muted gap-sm">
                      <span className="font-mono text-mono-md tabular-nums" dir="ltr">
                        {branch.phone}
                      </span>
                      <span className="truncate">{branch.hoursAr}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Architectural Wilaya de Mostaganem Map (7 cols) */}
          <div className="lg:col-span-7 bg-surface-neutral border border-outline-variant rounded-md p-md sm:p-lg lg:p-xl flex flex-col gap-md lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-sm">
              <span className="font-title text-title-md text-on-surface">
                {tr('خريطة وكالات ولاية مستغانم', 'Carte du réseau — Wilaya de Mostaganem', 'Mostaganem Branch Network Map')}
              </span>
              <span className="font-mono text-mono-md text-primary tabular-nums" dir="ltr">WILAYA 27</span>
            </div>
            <div className="bg-surface border border-outline-variant rounded p-md sm:p-lg flex flex-col items-center justify-center gap-md">
              <svg
                viewBox="0 0 600 380"
                className="w-full max-w-[560px] h-auto"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label={tr('خريطة وكالات BADR في ولاية مستغانم', 'Carte des agences BADR à Mostaganem', 'BADR branch map in Mostaganem')}
              >
                {/* Mediterranean Sea background */}
                <rect width="600" height="380" fill="#E3EFF4" rx="6" />
                <path
                  d="M0 198 C55 182, 108 160, 152 140 C196 122, 232 112, 272 96 C322 76, 388 54, 468 42 C522 34, 566 28, 600 22 L600 380 L0 380 Z"
                  fill="#F6F3EC"
                  stroke="#006B45"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                {/* Wilaya interior stylized boundary */}
                <path
                  d="M96 322 C132 288, 174 268, 226 278 C276 288, 308 312, 360 302 C416 290, 462 248, 506 208 C536 180, 560 132, 566 80 L552 34"
                  stroke="#B8C7BD"
                  strokeWidth="1.25"
                  strokeDasharray="5 5"
                />
                {/* Coastal highway RN 11 */}
                <path
                  d="M128 240 C166 196, 198 164, 244 148 C294 130, 358 118, 432 122 C474 124, 510 112, 540 94"
                  stroke="#C9B86B"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  opacity="0.7"
                />
                {/* Oued Chélif valley line */}
                <path
                  d="M524 176 C458 178, 404 166, 356 150 C318 136, 294 114, 278 96"
                  stroke="#7FB0C7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                {/* Subtle geographic labels */}
                <text x="155" y="72" fill="#174A78" fontSize="12" fontWeight="600" opacity="0.85">
                  {tr('البحر الأبيض المتوسط', 'Mer Méditerranée', 'Mediterranean Sea')}
                </text>
                <text x="415" y="160" fill="#3D7690" fontSize="10" fontWeight="500" opacity="0.8">
                  {tr('وادي الشلف', 'Oued Chélif', 'Chélif River')}
                </text>
                <text x="148" y="348" fill="#6F7873" fontSize="10" fontWeight="500">
                  {tr('وهران', 'Oran', 'Oran')} ←
                </text>
                <text x="310" y="348" textAnchor="middle" fill="#6F7873" fontSize="10" fontWeight="500">
                  {tr('معسكر / غليزان', 'Mascara / Relizane', 'Mascara / Relizane')}
                </text>
                <text x="515" y="255" fill="#6F7873" fontSize="10" fontWeight="500">
                  → {tr('الشلف', 'Chlef', 'Chlef')}
                </text>

                {publishedBranches.map((branch) => {
                  const isSelected = activeBranch?.id === branch.id;
                  const isDimmed =
                    (wilayaFilter !== 'all' && branch.wilayaCode !== wilayaFilter) ||
                    (typeFilter !== 'all' && branch.type !== typeFilter);
                  const fill = isSelected ? '#006B45' : branch.type === 'agri' ? '#8A7300' : '#174A78';
                  const isRegional = branch.code === 'AG-2700';
                  const isMain = branch.code === 'AG-866';
                  const isMesra = branch.code === 'AG-878';
                  const labelX = isMain ? branch.mapX - 18 : isRegional ? branch.mapX + 18 : isMesra ? branch.mapX - 16 : branch.mapX;
                  const labelY = isMain ? branch.mapY + 24 : isRegional ? branch.mapY - 14 : branch.mapY + 24;
                  const anchor = isMain || isMesra ? 'end' : isRegional ? 'start' : 'middle';
                  return (
                    <g
                      key={branch.id}
                      className="cursor-pointer transition-opacity duration-200"
                      style={{ opacity: isDimmed ? 0.25 : 1 }}
                      onClick={() => {
                        setWilayaFilter('all');
                        setTypeFilter('all');
                        setSelectedId(branch.id);
                      }}
                    >
                      {isSelected && (
                        <circle
                          cx={branch.mapX}
                          cy={branch.mapY}
                          r="16"
                          fill="#D7C257"
                          fillOpacity="0.45"
                        />
                      )}
                      <circle
                        cx={branch.mapX}
                        cy={branch.mapY}
                        r={isSelected ? '9' : '6.5'}
                        fill={fill}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor={anchor}
                        fill={fill}
                        fontSize="11.5"
                        fontWeight={isSelected ? '700' : '600'}
                      >
                        {branch.wilayaName} ({branch.code.replace('AG-', '')})
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Map Legend */}
              <div className="w-full flex flex-wrap items-center justify-center gap-lg text-label-sm text-on-surface-muted pt-xs border-t border-outline-variant">
                <span className="flex items-center gap-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-banking-blue inline-block" />
                  {tr('وكالة تجارية', 'Agence commerciale', 'Commercial Branch')}
                </span>
                <span className="flex items-center gap-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8A7300] inline-block" />
                  {tr('قطب فلاحي', 'Pôle agricole', 'Agricultural Hub')}
                </span>
                <span className="flex items-center gap-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />
                  {tr('الوكالة المحددة', 'Agence sélectionnée', 'Selected Branch')}
                </span>
              </div>

              {activeBranch && (
                <div className="w-full p-lg bg-surface-ivory border border-outline-variant rounded flex flex-col gap-md">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-sm">
                    <div className="flex flex-col gap-xs">
                      <span className="font-mono text-mono-md text-primary tabular-nums">
                        {activeBranch.code} · {activeBranch.wilayaName}
                      </span>
                      <span className="font-title text-title-md text-on-surface-ivory">
                        {getName(activeBranch)}
                      </span>
                      <span className="font-body text-body-md text-on-surface-muted">
                        {activeBranch.addressAr}
                      </span>
                    </div>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums" dir="ltr">
                      {activeBranch.phone}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-sm pt-sm border-t border-outline-variant">
                    <button
                      type="button"
                      onClick={() => handleCopy(`${getName(activeBranch)} — ${activeBranch.addressAr} — ${activeBranch.phone}`)}
                      className="inline-flex items-center gap-xs px-md py-xs min-h-[40px] rounded border border-outline bg-surface text-on-surface hover:border-primary font-label text-label-sm transition-colors"
                    >
                      <Icon name="content_copy" className="text-[16px]" />
                      <span>{tr('نسخ العنوان', 'Copier l’adresse', 'Copy Address')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('contact', {
                          contactPreset: {
                            category:
                              activeBranch.type === 'agri'
                                ? 'تمويل فلاحي واستثمار ريفي'
                                : 'استفسار عام للأفراد',
                            message: `${tr('استفسار موجه إلى', 'Demande adressée à', 'Enquiry for')}: ${getName(activeBranch)} (${activeBranch.code})`,
                          },
                        })
                      }
                      className="inline-flex items-center gap-xs px-md py-xs min-h-[40px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-sm transition-colors"
                    >
                      <Icon name="mail" className="text-[16px]" />
                      <span>{tr('مراسلة هذه الوكالة', 'Contacter l’agence', 'Contact Branch')}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
