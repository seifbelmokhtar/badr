import React, { useEffect, useMemo, useState } from 'react';
import { Modal } from '../components/Modal';
import { SmartImage } from '../components/SmartImage';
import { useBadr } from '../context/BadrContext';
import { NewsArticle } from '../types/badr';

const CATEGORIES = ['الكل', 'بيانات صحفية', 'تمويل فلاحي', 'مؤسسات', 'حوكمة', 'خدمات رقمية'] as const;

export const NewsPage: React.FC = () => {
  const { news, language, tr, selectedNewsId, clearSelectedNewsId } = useBadr();
  const [selectedCat, setSelectedCat] = useState<string>('الكل');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const visibleNews = useMemo(
    () =>
      news
        .filter((n) => n.status === 'published')
        .sort((a, b) => b.date.localeCompare(a.date)),
    [news]
  );

  // Open deep-linked article from HomePage immediately
  useEffect(() => {
    if (selectedNewsId) {
      const target = news.find((n) => n.id === selectedNewsId);
      if (target) setActiveArticle(target);
      clearSelectedNewsId();
    }
  }, [selectedNewsId, news, clearSelectedNewsId]);

  const getTitle = (a: NewsArticle) =>
    language === 'fr' ? a.titleFr || a.titleAr : language === 'en' ? a.titleEn || a.titleAr : a.titleAr;
  const getSummary = (a: NewsArticle) =>
    language === 'fr' ? a.summaryFr || a.summaryAr : language === 'en' ? a.summaryEn || a.summaryAr : a.summaryAr;
  const getBody = (a: NewsArticle) =>
    language === 'fr' ? a.bodyFr || a.bodyAr : language === 'en' ? a.bodyEn || a.bodyAr : a.bodyAr;

  const featured = useMemo(
    () => visibleNews.find((n) => n.featured) ?? visibleNews[0],
    [visibleNews]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleNews.filter((item) => {
      if (featured && item.id === featured.id && selectedCat === 'الكل' && !q) return false;
      const matchCat = selectedCat === 'الكل' || item.category === selectedCat;
      const matchQ =
        !q ||
        getTitle(item).toLowerCase().includes(q) ||
        getSummary(item).toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [visibleNews, featured, selectedCat, searchQuery, language]);

  return (
    <>
      {featured && (
        <section className="bg-surface-ivory border-b border-outline-variant">
          <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch badr-reveal">
            <div className="lg:col-span-6 flex flex-col justify-center gap-md">
              <div className="flex items-center gap-xs font-label text-label-sm text-on-surface-muted tabular-nums">
                <span className="text-primary">{featured.category}</span>
                <span aria-hidden="true">·</span>
                <span>{language === 'ar' ? featured.displayDateAr : featured.date}</span>
              </div>
              <h1 className="font-display text-headline-xl-mobile sm:text-headline-xl text-on-surface-ivory text-balance">
                {getTitle(featured)}
              </h1>
              <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                {getSummary(featured)}
              </p>
              <div className="pt-xs">
                <button
                  type="button"
                  onClick={() => setActiveArticle(featured)}
                  className="inline-flex items-center justify-center px-lg py-sm min-h-[44px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-md transition-colors"
                >
                  {tr('قراءة البيان الكامل', 'Lire le communiqué', 'Read Full Release')}
                </button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] lg:min-h-[310px] rounded-lg overflow-hidden border border-outline-variant bg-surface">
                <SmartImage
                  src={featured.image}
                  alt={getTitle(featured)}
                  className="w-full h-full object-cover"
                  fallbackIcon="newspaper"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
          <div
            className="flex items-center gap-sm overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap"
            role="group"
            aria-label={tr('تصنيف الأخبار', 'Catégories', 'News categories')}
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCat === cat;
              const label = cat === 'الكل' ? tr('الكل', 'Tout', 'All') : cat;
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
          <div className="w-full md:w-72">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={tr('ابحث في الأخبار والبيانات...', 'Rechercher...', 'Search news...')}
              className="w-full px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface placeholder:text-on-surface-muted text-body-md"
            />
          </div>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="p-2xl bg-surface-neutral border border-outline-variant rounded-md text-center flex flex-col items-center gap-sm">
            <p className="font-title text-title-md text-on-surface">
              {tr('لم يتم العثور على أخبار مطابقة لبحثك.', 'Aucun article correspondant.', 'No matching news articles found.')}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCat('الكل');
                setSearchQuery('');
              }}
              className="font-label text-label-md text-primary hover:underline"
            >
              {tr('إعادة عرض جميع الأخبار', 'Afficher tous les articles', 'Show all articles')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="cursor-pointer group flex flex-col bg-surface border border-outline-variant rounded-md overflow-hidden hover:-translate-y-0.5 hover:border-primary transition-all duration-200"
              >
                <div className="h-44 overflow-hidden border-b border-outline-variant bg-surface-neutral">
                  <SmartImage
                    src={article.image}
                    alt={getTitle(article)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackIcon="newspaper"
                  />
                </div>
                <div className="p-lg flex flex-col gap-sm flex-1">
                  <div className="flex items-center gap-xs font-label text-label-sm text-on-surface-muted tabular-nums">
                    <span className="text-primary">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{language === 'ar' ? article.displayDateAr : article.date}</span>
                  </div>
                  <h2 className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors">
                    {getTitle(article)}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-muted">{getSummary(article)}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <Modal
        open={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle ? getTitle(activeArticle) : ''}
        subtitle={
          activeArticle
            ? `${activeArticle.category} · ${language === 'ar' ? activeArticle.displayDateAr : activeArticle.date}`
            : undefined
        }
        maxWidthClass="max-w-[740px]"
      >
        {activeArticle && (
          <div className="flex flex-col gap-lg">
            <div className="h-52 sm:h-60 rounded-md overflow-hidden border border-outline-variant bg-surface-neutral">
              <SmartImage
                src={activeArticle.image}
                alt={getTitle(activeArticle)}
                className="w-full h-full object-cover"
                fallbackIcon="newspaper"
              />
            </div>
            <p className="font-body text-body-lg text-on-surface leading-relaxed">
              {getBody(activeArticle)}
            </p>
            <div className="pt-md border-t border-outline-variant flex items-center justify-between gap-md">
              <span className="font-mono text-mono-md text-on-surface-muted tabular-nums" dir="ltr">
                {activeArticle.date}
              </span>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-lg py-sm min-h-[40px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-md transition-colors"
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
