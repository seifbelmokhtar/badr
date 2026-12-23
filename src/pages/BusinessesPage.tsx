import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { SmartImage } from '../components/SmartImage';
import { useBadr } from '../context/BadrContext';
import { BADR_IMAGES } from '../data/seedData';

type CorpTab = 'sme' | 'large' | 'pro';

export const BusinessesPage: React.FC = () => {
  const { tr, navigate } = useBadr();
  const [activeTab, setActiveTab] = useState<CorpTab>('sme');

  const tabs: { id: CorpTab; label: string }[] = [
    { id: 'sme', label: tr('المؤسسات الصغيرة والمتوسطة', 'PME / PMI', 'SMEs') },
    { id: 'large', label: tr('الشركات الكبرى والاستثمار', 'Grandes entreprises', 'Large Corporates') },
    { id: 'pro', label: tr('المهنيون والحرفيون', 'Professionnels', 'Professionals') },
  ];

  const requestMeeting = (segment: string) => {
    navigate('contact', {
      contactPreset: {
        category: 'خدمات المؤسسات والتجارة الخارجية',
        message: tr(
          `نرغب في جدولة استشارة حول حلول ${segment}.`,
          `Nous souhaitons un rendez-vous concernant l’offre ${segment}.`,
          `We would like to request a consultation regarding ${segment} solutions.`
        ),
      },
    });
  };

  return (
    <>
      <section className="bg-surface-ivory border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-2xl lg:py-3xl grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-stretch badr-reveal">
          <div className="lg:col-span-6 flex flex-col justify-center gap-md">
            <span className="font-label text-label-md text-primary">
              {tr('المؤسسات، المهنيون، والمستثمرون', 'Entreprises & investisseurs', 'Businesses & Investors')}
            </span>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-surface-ivory text-balance">
              {tr(
                'شريك التمويل المؤسساتي والتجارة الخارجية',
                'Partenaire du financement corporate et du commerce extérieur',
                'Your Partner for Corporate Finance and Foreign Trade'
              )}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {tr(
                'حلول مصرفية مهيكلة للمؤسسات الصغيرة والمتوسطة، الشركات الكبرى، وأصحاب المهن الحرة لدعم الاستثمار الإنتاجي والتصدير.',
                'Solutions structurées pour les PME, grandes entreprises et professions libérales afin de soutenir l’investissement et l’export.',
                'Structured banking solutions for SMEs, major corporations, and independent professionals driving productive investment and exports.'
              )}
            </p>
            <div className="pt-xs">
              <button
                type="button"
                onClick={() => requestMeeting(tabs.find((t) => t.id === activeTab)?.label ?? '')}
                className="inline-flex items-center gap-xs px-xl py-sm min-h-[46px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-lg transition-colors"
              >
                <Icon name="mail" className="text-[18px]" />
                <span>{tr('تواصل مع مستشار المؤسسات', 'Contacter un conseiller', 'Contact Corporate Desk')}</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] lg:min-h-[350px] border border-outline-variant rounded-lg overflow-hidden bg-surface">
              <SmartImage
                src={BADR_IMAGES.corporateSmeMeeting}
                alt={tr(
                  'اجتماع مالي لممثلي المؤسسات الصغيرة والمتوسطة',
                  'Réunion financière d’entreprises à la BADR',
                  'Corporate finance meeting at BADR'
                )}
                className="w-full h-full object-cover"
                fallbackIcon="domain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-xl">
        <div
          role="tablist"
          aria-label={tr('أصناف المؤسسات', 'Segments entreprises', 'Business segments')}
          className="flex items-center gap-lg border-b border-outline-variant overflow-x-auto no-scrollbar"
        >
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-sm border-b-2 transition-colors whitespace-nowrap shrink-0 font-label text-label-lg ${
                  selected
                    ? 'border-primary text-primary'
                    : 'border-transparent text-on-surface-muted hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'sme' && (
          <div role="tabpanel" className="grid grid-cols-1 md:grid-cols-3 gap-lg badr-reveal">
            {[
              {
                title: tr('تمويل دورة الاستغلال', 'Cycle d’exploitation', 'Working Capital'),
                desc: tr(
                  'تسهيلات الصندوق، خصم الأوراق التجارية، والضمانات البنكية للصفقات العمومية.',
                  'Facilités de caisse, escompte commercial et cautions pour marchés publics.',
                  'Overdraft facilities, bill discounting, and public-contract guarantees.'
                ),
              },
              {
                title: tr('قروض الاستثمار التوسعية', 'Crédits d’investissement', 'Expansion Loans'),
                desc: tr(
                  'تمويل خطوط الإنتاج، التجهيزات الصناعية، وتوسيع المخازن اللوجستية.',
                  'Financement de lignes de production, équipements industriels et entrepôts.',
                  'Financing production lines, industrial machinery, and logistics warehouses.'
                ),
              },
              {
                title: tr('عمليات التجارة الخارجية', 'Commerce extérieur', 'Foreign Trade'),
                desc: tr(
                  'الاعتمادات المستندية (CREDOC)، التحصيل المستندي، ومرافقة عمليات التصدير.',
                  'Crédits documentaires (CREDOC), remises et accompagnement export.',
                  'Letters of credit, documentary collections, and export domiciliation.'
                ),
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-lg sm:p-xl bg-surface border border-outline-variant rounded-md flex flex-col gap-sm"
              >
                <h2 className="font-title text-title-lg text-primary">{item.title}</h2>
                <p className="font-body text-body-md text-on-surface-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'large' && (
          <div role="tabpanel" className="grid grid-cols-1 md:grid-cols-2 gap-lg badr-reveal">
            <div className="p-lg sm:p-xl bg-surface-ivory border border-outline-variant rounded-md flex flex-col gap-sm">
              <h2 className="font-title text-title-lg text-primary">
                {tr('التمويل المجمع للمشاريع الكبرى', 'Financement syndiqué', 'Syndicated Project Finance')}
              </h2>
              <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
                {tr(
                  'هيكلة القروض المشتركة لمشاريع الصناعات الغذائية، الطاقة، والبنية التحتية.',
                  'Structuration de prêts consortiaux pour l’agro-industrie, l’énergie et les infrastructures.',
                  'Structuring syndicated facilities for agro-industry, energy, and national infrastructure.'
                )}
              </p>
            </div>
            <div className="p-lg sm:p-xl bg-surface-ivory border border-outline-variant rounded-md flex flex-col gap-sm">
              <h2 className="font-title text-title-lg text-primary">
                {tr('إدارة الخزينة المركزية', 'Gestion de trésorerie', 'Treasury Management')}
              </h2>
              <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
                {tr(
                  'حلول متقدمة لمتابعة التدفقات النقدية وتوطين المعاملات الدولية.',
                  'Pilotage des flux de trésorerie et domiciliation des opérations internationales.',
                  'Advanced cash-flow monitoring and international settlement domiciliation.'
                )}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'pro' && (
          <div role="tabpanel" className="grid grid-cols-1 md:grid-cols-2 gap-lg badr-reveal">
            <div className="p-lg sm:p-xl bg-surface border border-outline-variant rounded-md flex flex-col gap-sm">
              <h2 className="font-title text-title-lg text-primary">
                {tr('حساب المهنيين', 'Compte professionnel', 'Professional Account')}
              </h2>
              <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
                {tr(
                  'حساب مخصص للأطباء، المحامين، الموثقين، والتجار مع أجهزة الدفع الإلكتروني (TPE).',
                  'Dédié aux médecins, avocats, notaires et commerçants avec terminaux TPE.',
                  'Tailored for doctors, lawyers, notaries, and merchants with POS terminals.'
                )}
              </p>
            </div>
            <div className="p-lg sm:p-xl bg-surface border border-outline-variant rounded-md flex flex-col gap-sm">
              <h2 className="font-title text-title-lg text-primary">
                {tr('تمويل التجهيز المهني', 'Équipement professionnel', 'Practice Equipment Financing')}
              </h2>
              <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
                {tr(
                  'مرافقة مالية لاقتناء المعدات الطبية، التقنية، أو تهيئة المكاتب المهنية.',
                  'Financement de matériel médical, technique ou aménagement de locaux professionnels.',
                  'Financing for medical, technical equipment, or office modernization.'
                )}
              </p>
            </div>
          </div>
        )}
      </section>
    </>
  );
};
