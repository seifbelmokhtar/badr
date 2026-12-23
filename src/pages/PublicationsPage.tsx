import React, { useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { Modal } from '../components/Modal';
import { useBadr } from '../context/BadrContext';
import { downloadPublicationSummary } from '../data/seedData';
import { PublicationItem } from '../types/badr';

const PUB_CATS = ['جميع الوثائق', 'تقارير سنوية', 'بيانات مالية', 'أدلة وكتيبات'] as const;

export const PublicationsPage: React.FC = () => {
  const { publications, language, tr, showToast } = useBadr();
  const [selectedCat, setSelectedCat] = useState<string>('جميع الوثائق');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewPub, setPreviewPub] = useState<PublicationItem | null>(null);

  const getTitle = (p: PublicationItem) =>
    language === 'fr' ? p.titleFr || p.titleAr : language === 'en' ? p.titleEn || p.titleAr : p.titleAr;
  const getSummary = (p: PublicationItem) =>
    language === 'fr' ? p.summaryFr || p.summaryAr : language === 'en' ? p.summaryEn || p.summaryAr : p.summaryAr;

  const visiblePubs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publications.filter((p) => {
      const matchStatus = p.status === 'published';
      const matchCat = selectedCat === 'جميع الوثائق' || p.category === selectedCat;
      const matchQ =
        !q ||
        getTitle(p).toLowerCase().includes(q) ||
        getSummary(p).toLowerCase().includes(q) ||
        p.year.includes(q);
      return matchStatus && matchCat && matchQ;
    });
  }, [publications, selectedCat, searchQuery, language]);

  const handleDownload = (pub: PublicationItem) => {
    downloadPublicationSummary(pub, language);
    showToast(
      tr('تم تحميل ملخص الوثيقة بنجاح.', 'Fiche téléchargée.', 'Document summary downloaded.')
    );
  };

  return (
    <>
      <section className="bg-surface-ivory border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-2xl flex flex-col gap-md badr-reveal">
          <span className="font-label text-label-md text-primary">
            {tr('مكتبة الوثائق الرسمية', 'Bibliothèque officielle', 'Official Document Library')}
          </span>
          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-surface-ivory text-balance">
            {tr('التقارير السنوية والمنشورات المالية', 'Rapports annuels et publications financières', 'Annual Reports & Financial Publications')}
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
            {tr(
              'اطلعوا على التقارير المؤسساتية، القوائم المالية، والكتيبات الإرشادية الخاصة بالمنتجات المصرفية.',
              'Consultez les rapports institutionnels, états financiers et guides pratiques des produits bancaires.',
              'Browse institutional reports, audited financial statements, and official banking product guides.'
            )}
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
          <div
            className="flex items-center gap-sm overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap"
            role="group"
            aria-label={tr('تصنيف المنشورات', 'Catégories', 'Categories')}
          >
            {PUB_CATS.map((cat) => {
              const active = selectedCat === cat;
              const label = cat === 'جميع الوثائق' ? tr('الكل', 'Tout', 'All') : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`px-md py-xs min-h-[38px] rounded font-label text-label-md transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-neutral border border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={tr('ابحث بالعنوان أو السنة...', 'Rechercher par titre ou année...', 'Search by title or year...')}
            className="w-full md:w-72 px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface placeholder:text-on-surface-muted text-body-md"
          />
        </div>

        {visiblePubs.length === 0 ? (
          <div className="p-2xl bg-surface-neutral border border-outline-variant rounded-md text-center flex flex-col items-center gap-sm">
            <p className="font-title text-title-md text-on-surface">
              {tr('لا توجد منشورات مطابقة للبحث.', 'Aucune publication trouvée.', 'No matching publications found.')}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCat('جميع الوثائق');
                setSearchQuery('');
              }}
              className="font-label text-label-md text-primary hover:underline"
            >
              {tr('عرض كافة المنشورات', 'Afficher tout', 'Show all publications')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
            {visiblePubs.map((pub) => (
              <article
                key={pub.id}
                className="flex flex-col justify-between bg-surface border border-outline-variant rounded-md p-lg sm:p-xl gap-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-primary"
              >
                <div className="flex flex-col gap-sm">
                  <div className="flex items-center gap-xs font-label text-label-sm text-on-surface-muted tabular-nums">
                    <span className="text-primary">{pub.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pub.year}</span>
                  </div>
                  <h2 className="font-title text-title-lg text-on-surface">{getTitle(pub)}</h2>
                  <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
                    {getSummary(pub)}
                  </p>
                </div>
                <footer className="pt-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-sm">
                  <span className="font-mono text-mono-md text-on-surface-muted tabular-nums">
                    {pub.pages}p · {pub.fileSize}
                  </span>
                  <div className="flex items-center gap-xs">
                    <button
                      type="button"
                      onClick={() => setPreviewPub(pub)}
                      className="px-sm py-xs min-h-[38px] rounded text-on-surface hover:text-primary font-label text-label-sm transition-colors"
                    >
                      {tr('معاينة', 'Aperçu', 'Preview')}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(pub)}
                      className="inline-flex items-center gap-xs px-md py-xs min-h-[38px] rounded bg-surface text-primary border border-primary/40 hover:border-primary hover:bg-primary-container font-label text-label-sm transition-colors"
                    >
                      <Icon name="download" className="text-[16px]" />
                      <span>{tr('تحميل', 'Télécharger', 'Download')}</span>
                    </button>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        )}
      </section>

      <Modal
        open={Boolean(previewPub)}
        onClose={() => setPreviewPub(null)}
        title={previewPub ? getTitle(previewPub) : ''}
        subtitle={
          previewPub ? `${previewPub.category} · ${previewPub.year} · ${previewPub.fileSize}` : undefined
        }
      >
        {previewPub && (
          <div className="flex flex-col gap-lg">
            <div className="p-lg bg-surface-ivory border border-outline-variant rounded-md flex items-center gap-md">
              <div className="w-12 h-14 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
                <Icon name="description" className="text-[24px]" />
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-title text-title-md text-on-surface-ivory">
                  {tr('ملخص الوثيقة المؤسساتية', 'Fiche synthétique officielle', 'Official Document Sheet')}
                </span>
                <span className="font-mono text-mono-md text-on-surface-muted tabular-nums">
                  {previewPub.pages} {tr('صفحة', 'pages', 'pages')} · {previewPub.fileSize} · {previewPub.updatedAt}
                </span>
              </div>
            </div>
            <p className="font-body text-body-lg text-on-surface leading-relaxed">
              {getSummary(previewPub)}
            </p>
            <div className="flex flex-wrap justify-end gap-sm">
              <button
                type="button"
                onClick={() => handleDownload(previewPub)}
                className="inline-flex items-center gap-xs px-lg py-sm min-h-[42px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-md transition-colors"
              >
                <Icon name="download" className="text-[18px]" />
                <span>{tr('تحميل الملخص', 'Télécharger la fiche', 'Download Summary')}</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewPub(null)}
                className="px-lg py-sm min-h-[42px] rounded border border-outline bg-surface text-on-surface hover:bg-surface-neutral font-label text-label-md transition-colors"
              >
                {tr('إغلاق', 'Fermer', 'Close')}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};
