import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { SmartImage } from '../components/SmartImage';
import { useBadr } from '../context/BadrContext';
import { BADR_IMAGES } from '../data/seedData';

export const IndividualsPage: React.FC = () => {
  const { tr, navigate } = useBadr();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: tr(
        'ما هي الوثائق المطلوبة لفتح حساب جاري للأفراد؟',
        'Quels documents sont nécessaires pour ouvrir un compte particulier ?',
        'What documents are required to open a personal checking account?'
      ),
      a: tr(
        'بطاقة التعريف الوطنية البيومترية سارية المفعول، شهادة إقامة، وصورتان شمسيتان مع ملء استمارة فتح الحساب في الوكالة.',
        'Une pièce d’identité biométrique valide, un certificat de résidence et deux photos avec le formulaire d’ouverture en agence.',
        'A valid biometric national ID card, proof of residence, two passport photos, and the signed branch application form.'
      ),
    },
    {
      q: tr(
        'هل يمكن توطين الراتب الشهري مباشرة لدى بنك BADR؟',
        'Puis-je domicilier mon salaire mensuel à la BADR ?',
        'Can I deposit my monthly salary directly with BADR?'
      ),
      a: tr(
        'نعم، بمجرد استلام شهادة الهوية البنكية (RIB)، يمكنكم تسليمها لهيئتكم المستخدمة لتوطين الراتب والاستفادة من كافة المزايا.',
        'Oui, dès réception de votre RIB, il suffit de le remettre à votre employeur pour domicilier votre salaire.',
        'Yes. Once you receive your RIB bank details, simply submit them to your employer to activate direct deposit.'
      ),
    },
    {
      q: tr(
        'كيف يمكنني طلب بطاقة الدفع البيبنكية CIB بعد فتح الحساب؟',
        'Comment commander une carte CIB après ouverture de compte ?',
        'How do I request a CIB payment card after opening an account?'
      ),
      a: tr(
        'يمكن تقديم طلب البطاقة مباشرة لدى الوكالة الحاملة لحسابكم عبر استمارة مخصصة، ويتم إشعاركم فور جاهزيتها للاستلام.',
        'La demande s’effectue directement auprès de votre agence via le formulaire dédié. Vous êtes notifié dès qu’elle est prête.',
        'Submit the card request directly at your branch; you will be notified as soon as your CIB card is ready for pickup.'
      ),
    },
  ];

  const scrollToAccounts = () => {
    document.getElementById('accounts')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className="bg-surface-ivory border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-2xl lg:py-3xl grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-stretch badr-reveal">
          <div className="lg:col-span-6 flex flex-col justify-center gap-md">
            <span className="font-label text-label-md text-primary">
              {tr('الأفراد والعائلات', 'Particuliers & familles', 'Individuals & Families')}
            </span>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-surface-ivory text-balance">
              {tr(
                'خدمات مصرفية يومية مبنية على الثقة والقرب',
                'La banque au quotidien fondée sur la confiance et la proximité',
                'Everyday Banking Built on Trust and Proximity'
              )}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {tr(
                'من فتح الحساب الجاري ودفاتر الادخار إلى البطاقات البنكية وحلول التمويل الشخصي، نرافق المواطنين في كل مراحل حياتهم المالية.',
                'Comptes courants, livrets d’épargne, cartes bancaires et financements personnels pour chaque étape de votre vie.',
                'From checking accounts and savings passbooks to payment cards and personal financing, we support every stage of life.'
              )}
            </p>
            <div className="flex flex-wrap items-center gap-md pt-xs">
              <button
                type="button"
                onClick={scrollToAccounts}
                className="inline-flex items-center justify-center px-xl py-sm min-h-[46px] rounded bg-primary text-on-primary hover:bg-primary-dark transition-colors font-label text-label-lg"
              >
                {tr('استكشف الحسابات والادخار', 'Découvrir nos comptes', 'Explore Accounts')}
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate('contact', {
                    contactPreset: {
                      category: 'استفسار عام للأفراد',
                      message: tr(
                        'أرغب في الاستفسار حول فتح حساب جاري أو دفتر ادخار.',
                        'Je souhaite des informations pour ouvrir un compte particulier.',
                        'I would like information about opening a personal banking account.'
                      ),
                    },
                  })
                }
                className="inline-flex items-center justify-center px-lg py-sm min-h-[46px] rounded border border-primary/40 text-primary hover:border-primary hover:bg-primary-container transition-colors font-label text-label-md"
              >
                {tr('اطلب استشارة', 'Demander conseil', 'Ask an Advisor')}
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[240px] sm:min-h-[300px] lg:min-h-[350px] border border-outline-variant rounded-lg overflow-hidden bg-surface">
              <SmartImage
                src={BADR_IMAGES.individualsAdvisory}
                alt={tr(
                  'مستشار بنكي يستقبل زبائن في وكالة BADR',
                  'Conseiller bancaire accueillant des clients BADR',
                  'Bank advisor consulting with clients at a BADR branch'
                )}
                className="w-full h-full object-cover"
                fallbackIcon="person"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="accounts" className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-xl scroll-mt-20">
        <div>
          <span className="font-label text-label-md text-primary">
            {tr('منتجات الأفراد', 'Offres particuliers', 'Retail Offerings')}
          </span>
          <h2 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-on-surface mt-xs">
            {tr('الحسابات، الادخار، والتمويل', 'Comptes, épargne et financement', 'Accounts, Savings & Financing')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
          {[
            {
              icon: 'account_balance_wallet',
              title: tr('الحساب الجاري وحساب الشيكات', 'Compte chèque et courant', 'Checking Account'),
              desc: tr(
                'تسيير يومي للرواتب والتحويلات مع إمكانية الحصول على دفتر شيكات وبطاقة CIB.',
                'Gestion quotidienne des revenus et virements avec chéquier et carte CIB.',
                'Daily salary and transfer management with optional checkbook and CIB card.'
              ),
              meta: tr('بالدينار والعملة الصعبة', 'DZD et devises', 'DZD & Foreign Currency'),
            },
            {
              icon: 'savings',
              title: tr('حسابات ودفاتر الادخار', 'Comptes et livrets d’épargne', 'Savings Accounts'),
              desc: tr(
                'تنمية مدخرات العائلة بأمان تام مع عوائد دورية وسيولة متاحة عند الحاجة.',
                'Faites fructifier votre épargne en toute sécurité avec une liquidité disponible.',
                'Grow family savings securely with periodic returns and accessible liquidity.'
              ),
              meta: tr('بفائدة أو بدون فائدة', 'Avec ou sans intérêt', 'Conventional or Participatory'),
            },
            {
              icon: 'credit_card',
              title: tr('البطاقات البنكية CIB', 'Cartes bancaires CIB', 'CIB Payment Cards'),
              desc: tr(
                'سحب ودفع إلكتروني آمن عبر كافة الموزعات الآلية ونقاط البيع الوطنية.',
                'Retraits et paiements sécurisés sur l’ensemble du réseau national DAB/TPE.',
                'Secure withdrawals and e-payments across national ATMs and merchant terminals.'
              ),
              meta: tr('كلاسيكية وذهبية', 'Classic et Gold', 'Classic & Gold'),
              onClick: () => navigate('cards'),
            },
            {
              icon: 'home',
              title: tr('التمويل العقاري والاستهلاكي', 'Crédits immobilier & conso', 'Home & Personal Loans'),
              desc: tr(
                'مرافقة مشاريع اقتناء أو تهيئة السكن وتجهيز المنزل وفق شروط واضحة.',
                'Accompagnement pour l’acquisition ou l’aménagement immobilier à des conditions claires.',
                'Structured financing for purchasing or renovating a home with transparent terms.'
              ),
              meta: tr('دراسة مخصصة لكل ملف', 'Étude personnalisée', 'Tailored Assessment'),
            },
          ].map((item) => (
            <article
              key={item.title}
              onClick={item.onClick}
              className={`p-lg bg-surface border border-outline-variant rounded-md flex flex-col justify-between gap-md transition-all duration-200 hover:-translate-y-0.5 hover:border-primary ${
                item.onClick ? 'cursor-pointer' : ''
              }`}
            >
              <div className="flex flex-col gap-sm">
                <Icon name={item.icon} className="text-primary text-[26px]" />
                <h3 className="font-title text-title-lg text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface-muted">{item.desc}</p>
              </div>
              <span className="font-label text-label-sm text-primary">{item.meta}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface-neutral border-t border-outline-variant">
        <div className="max-w-[920px] mx-auto px-md sm:px-lg py-section flex flex-col gap-lg">
          <h2 className="font-headline text-headline-lg text-on-surface">
            {tr('الأسئلة الشائعة للأفراد', 'Questions fréquentes', 'Frequently Asked Questions')}
          </h2>
          <div className="flex flex-col divide-y divide-outline-variant border border-outline-variant rounded-md bg-surface overflow-hidden">
            {faqs.map((faq, idx) => {
              const expanded = openIndex === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenIndex(expanded ? null : idx)}
                    className="w-full px-lg py-md flex items-center justify-between gap-md text-start hover:bg-surface-tint transition-colors"
                  >
                    <span
                      className={`font-title text-title-md ${
                        expanded ? 'text-primary' : 'text-on-surface'
                      }`}
                    >
                      {faq.q}
                    </span>
                    <Icon
                      name={expanded ? 'expand_less' : 'expand_more'}
                      className={
                        expanded ? 'text-primary text-[20px] shrink-0' : 'text-on-surface-muted text-[20px] shrink-0'
                      }
                    />
                  </button>
                  {expanded && (
                    <div className="px-lg pb-lg font-body text-body-md text-on-surface-muted leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
