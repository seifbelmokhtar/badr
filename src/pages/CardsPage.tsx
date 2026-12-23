import React, { useState } from 'react';
import { BadrLogo } from '../components/BadrLogo';
import { Icon } from '../components/Icon';
import { Modal } from '../components/Modal';
import { SmartImage } from '../components/SmartImage';
import { useBadr } from '../context/BadrContext';
import { BADR_IMAGES } from '../data/seedData';

interface CardSpec {
  id: string;
  brand: string;
  tierLabel: string;
  title: string;
  desc: string;
  number: string;
  withdrawal: string;
  payment: string;
  docs: string;
  surfaceCls: string;
  cardCls: string;
  brandTextCls: string;
  numTextCls: string;
  accentBtn?: boolean;
}

export const CardsPage: React.FC = () => {
  const { tr, addEnquiry, showToast } = useBadr();
  const [requestCard, setRequestCard] = useState<CardSpec | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const cards: CardSpec[] = [
    {
      id: 'classic',
      brand: 'BADR CIB',
      tierLabel: tr('كلاسيكية', 'Classic', 'Classic'),
      title: tr('البطاقة الكلاسيكية (CIB)', 'Carte CIB Classic', 'CIB Classic Card'),
      desc: tr(
        'للسحب عبر جميع الموزعات الآلية والدفع الإلكتروني عبر الإنترنت ونقاط البيع التجارية.',
        'Retraits DAB et paiements en ligne ou sur TPE partout en Algérie.',
        'Everyday ATM withdrawals, online payments, and merchant purchases nationwide.'
      ),
      number: '•••• •••• •••• 1042',
      withdrawal: '50,000 DA',
      payment: tr('متاح', 'Inclus', 'Enabled'),
      docs: tr('حساب جاري نشط', 'Compte courant actif', 'Active checking account'),
      surfaceCls: 'bg-surface border-outline-variant',
      cardCls: 'bg-primary text-on-primary border-primary-dark',
      brandTextCls: 'text-on-primary',
      numTextCls: 'text-on-primary/85',
    },
    {
      id: 'gold',
      brand: 'BADR GOLD',
      tierLabel: tr('ذهبية', 'Gold', 'Gold'),
      title: tr('البطاقة الذهبية (CIB Gold)', 'Carte CIB Gold', 'CIB Gold Card'),
      desc: tr(
        'سقوف سحب ودفع مرتفعة مع أولوية الخدمة في الوكالات ومزايا مرافقة للمهنيين.',
        'Plafonds élevés, service prioritaire en agence et avantages dédiés.',
        'Higher withdrawal and payment limits with priority branch service.'
      ),
      number: '•••• •••• •••• 8821',
      withdrawal: '100,000 DA',
      payment: tr('متاح بسقف مريح', 'Plafond étendu', 'Extended limit'),
      docs: tr('حساب جاري + إثبات دخل', 'Compte + justificatif de revenu', 'Account + income proof'),
      surfaceCls: 'bg-surface-tint border-primary/50',
      cardCls: 'bg-primary-dark text-on-primary-dark border-primary',
      brandTextCls: 'text-wheat-yellow',
      numTextCls: 'text-on-primary-dark/85',
      accentBtn: true,
    },
    {
      id: 'business',
      brand: 'BADR BUSINESS',
      tierLabel: tr('أعمال', 'Business', 'Business'),
      title: tr('بطاقة الأعمال والمؤسسات', 'Carte Business', 'Business Card'),
      desc: tr(
        'مخصصة للمؤسسات، التعاونيات الفلاحية، والمهنيين لإدارة النفقات والمدفوعات التجارية.',
        'Conçue pour les entreprises, coopératives agricoles et professionnels.',
        'Built for companies, agricultural cooperatives, and professionals.'
      ),
      number: '•••• •••• •••• 3390',
      withdrawal: '200,000 DA',
      payment: tr('سقف مؤسساتي مرتفع', 'Plafond entreprise', 'Corporate limit'),
      docs: tr('حساب تجاري أو فلاحي', 'Compte commercial ou agricole', 'Commercial or agri account'),
      surfaceCls: 'bg-surface border-outline-variant',
      cardCls: 'bg-surface-ivory text-on-surface-ivory border-outline',
      brandTextCls: 'text-primary',
      numTextCls: 'text-on-surface-muted',
    },
  ];

  const scrollToCompare = () => {
    document.getElementById('compare')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenRequest = (card: CardSpec) => {
    setRequestCard(card);
    setFullName('');
    setEmail('');
    setPhone('');
    setFormError('');
    setSubmitted(false);
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestCard || !fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(
        tr(
          'يرجى إدخال الاسم الكامل وبريد إلكتروني صحيح.',
          'Veuillez saisir votre nom complet et une adresse e-mail valide.',
          'Please enter your full name and a valid email address.'
        )
      );
      return;
    }
    addEnquiry({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      category: 'دعم البطاقات والخدمات الرقمية',
      message: `${tr('طلب إصدار بطاقة', 'Demande de carte', 'Card request')}: ${requestCard.title}`,
    });
    setFormError('');
    setSubmitted(true);
    showToast(
      tr('تم تسجيل طلب البطاقة بنجاح.', 'Demande de carte enregistrée.', 'Card request submitted.')
    );
  };

  return (
    <>
      <section className="bg-surface-ivory border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-2xl lg:py-3xl grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-stretch badr-reveal">
          <div className="lg:col-span-6 flex flex-col justify-center gap-md">
            <span className="font-label text-label-md text-primary">
              {tr('البطاقات البنكية · CIB', 'Cartes bancaires · CIB', 'Payment Cards · CIB')}
            </span>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-surface-ivory text-balance">
              {tr('بطاقات الدفع والسحب الآمن', 'Cartes de paiement et retrait sécurisées', 'Secure Payment & Withdrawal Cards')}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {tr(
                'مجموعة متكاملة من البطاقات البنكية البيبنكية (CIB) وبطاقات الأعمال المصممة لتسهيل معاملاتكم اليومية والمهنية داخل الوطن.',
                'Une gamme complète de cartes interbancaires (CIB) et Business conçue pour simplifier vos paiements quotidiens et professionnels.',
                'A full suite of interbank (CIB) and Business cards designed for smooth everyday and commercial transactions across Algeria.'
              )}
            </p>
            <div className="pt-xs">
              <button
                type="button"
                onClick={scrollToCompare}
                className="inline-flex items-center gap-xs font-label text-label-md text-primary hover:underline"
              >
                <span>{tr('الانتقال إلى جدول المقارنة', 'Comparer les caractéristiques', 'Jump to comparison table')}</span>
                <Icon name="arrow_downward" className="text-[16px]" />
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] lg:min-h-[340px] border border-outline-variant rounded-lg overflow-hidden bg-surface">
              <SmartImage
                src={BADR_IMAGES.cibCardsStudio}
                alt={tr(
                  'مجموعة بطاقات الدفع البنكية لبنك BADR',
                  'Gamme de cartes bancaires BADR CIB sur pierre travertin',
                  'BADR CIB Classic, Gold, and Business cards on travertine stone'
                )}
                className="w-full h-full object-cover"
                fallbackIcon="credit_card"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-section grid grid-cols-1 md:grid-cols-3 gap-xl items-stretch">
        {cards.map((card) => (
          <article
            key={card.id}
            className={`flex flex-col justify-between border rounded-md p-lg sm:p-xl gap-lg transition-transform duration-200 hover:-translate-y-0.5 ${card.surfaceCls}`}
          >
            <div className="flex flex-col gap-md">
              <div className={`rounded-md p-md sm:p-lg flex flex-col justify-between h-44 border ${card.cardCls}`}>
                <div className="flex items-center justify-between gap-sm">
                  <div className="flex items-center gap-xs">
                    <BadrLogo
                      size={24}
                      variant={card.id === 'business' ? 'default' : 'reversed'}
                    />
                    <span className={`font-title text-title-md tracking-wide ${card.brandTextCls}`}>
                      {card.brand}
                    </span>
                  </div>
                  <span className={`font-label text-label-sm opacity-85 ${card.numTextCls}`}>
                    {card.tierLabel}
                  </span>
                </div>
                <div className="flex items-end justify-between">
                  <span
                    className={`font-mono text-xs sm:text-mono-md tabular-nums whitespace-nowrap ${card.numTextCls}`}
                    dir="ltr"
                  >
                    {card.number}
                  </span>
                  <span className={`font-label text-label-sm ${card.brandTextCls}`}>CIB</span>
                </div>
              </div>
              <h2 className="font-headline text-headline-md text-on-surface">{card.title}</h2>
              <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
                {card.desc}
              </p>
            </div>
            <div className="flex flex-col gap-xs">
              <button
                type="button"
                onClick={() => handleOpenRequest(card)}
                className={`w-full inline-flex items-center justify-center px-lg py-sm min-h-[44px] rounded font-label text-label-md transition-colors ${
                  card.accentBtn
                    ? 'bg-primary text-on-primary hover:bg-primary-dark'
                    : 'bg-surface text-primary border border-primary/40 hover:border-primary hover:bg-primary-container'
                }`}
              >
                {tr('طلب هذه البطاقة', 'Demander cette carte', 'Request This Card')}
              </button>
              <button
                type="button"
                onClick={scrollToCompare}
                className="w-full py-xs font-label text-label-sm text-on-surface-muted hover:text-primary transition-colors"
              >
                {tr('مقارنة السقوف', 'Comparer les plafonds', 'Compare limits')}
              </button>
            </div>
          </article>
        ))}
      </section>

      <section id="compare" className="bg-surface-neutral border-y border-outline-variant scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-xl">
          <div className="flex flex-wrap items-end justify-between gap-sm">
            <h2 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-on-surface">
              {tr('مقارنة البطاقات', 'Tableau comparatif', 'Card Comparison')}
            </h2>
            <span className="font-label text-label-sm text-on-surface-muted">
              {tr('أرقام استرشادية أسبوعية', 'Plafonds hebdomadaires indicatifs', 'Indicative weekly limits')}
            </span>
          </div>

          <div className="w-full overflow-x-auto border border-outline-variant rounded-md bg-surface">
            <table className="w-full text-start border-collapse min-w-[600px]">
              <thead className="bg-primary text-on-primary">
                <tr>
                  <th scope="col" className="px-lg py-md text-start font-label text-label-md">
                    {tr('الخاصية', 'Caractéristique', 'Feature')}
                  </th>
                  {cards.map((c) => (
                    <th key={c.id} scope="col" className="px-lg py-md text-start font-label text-label-md">
                      {c.brand}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                <tr>
                  <td className="px-lg py-md font-label text-label-lg text-on-surface">
                    {tr('سقف السحب الأسبوعي', 'Plafond de retrait hebdomadaire', 'Weekly ATM Limit')}
                  </td>
                  {cards.map((c) => (
                    <td
                      key={c.id}
                      className={`px-lg py-md font-mono text-mono-md tabular-nums ${
                        c.id === 'gold' ? 'text-primary font-semibold' : 'text-on-surface'
                      }`}
                    >
                      {c.withdrawal}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-lg py-md font-label text-label-lg text-on-surface">
                    {tr('الدفع الإلكتروني (E-Paiement)', 'Paiement en ligne', 'Online Payment')}
                  </td>
                  {cards.map((c) => (
                    <td key={c.id} className="px-lg py-md font-body text-body-md text-primary">
                      {c.payment}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-lg py-md font-label text-label-lg text-on-surface">
                    {tr('الوثائق المطلوبة', 'Conditions d’accès', 'Eligibility')}
                  </td>
                  {cards.map((c) => (
                    <td key={c.id} className="px-lg py-md font-body text-body-md text-on-surface-muted">
                      {c.docs}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-lg">
        <h2 className="font-headline text-headline-lg text-on-surface">
          {tr('الأسئلة الشائعة حول البطاقات', 'Questions fréquentes', 'Card FAQs')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <div className="p-lg bg-surface border border-outline-variant rounded-md flex flex-col gap-xs">
            <h3 className="font-title text-title-md text-primary">
              {tr('كيف أطلب بطاقة BADR CIB؟', 'Comment obtenir une carte BADR CIB ?', 'How do I request a BADR CIB card?')}
            </h3>
            <p className="font-body text-body-md text-on-surface-muted">
              {tr(
                'يمكنكم تقديم الطلب عبر الزر أعلاه أو مباشرة لدى وكالتكم البنكية مع إحضار بطاقة الهوية.',
                'Faites votre demande via le bouton ci-dessus ou directement en agence avec votre pièce d’identité.',
                'Submit your request above or visit your branch with a valid ID document.'
              )}
            </p>
          </div>
          <div className="p-lg bg-surface border border-outline-variant rounded-md flex flex-col gap-xs">
            <h3 className="font-title text-title-md text-primary">
              {tr('ماذا أفعل في حالة ضياع البطاقة؟', 'Que faire en cas de perte ou de vol ?', 'What if my card is lost or stolen?')}
            </h3>
            <p className="font-body text-body-md text-on-surface-muted">
              {tr(
                'يجب التبليغ الفوري لدى الوكالة البنكية أو عبر مركز الاتصال المخصص لإيقاف البطاقة وحماية الحساب.',
                'Signalez immédiatement la perte auprès de votre agence ou du centre d’appel pour opposition.',
                'Report the loss immediately at your branch or via support to freeze the card and protect your account.'
              )}
            </p>
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(requestCard)}
        onClose={() => setRequestCard(null)}
        title={requestCard ? requestCard.title : ''}
        subtitle={tr('تسجيل طلب أولي للبطاقة', 'Pré-demande de carte bancaire', 'Card pre-application')}
      >
        {requestCard &&
          (submitted ? (
            <div className="flex flex-col gap-md">
              <div className="p-lg rounded bg-primary-container text-on-primary-container flex items-center gap-sm">
                <Icon name="check_circle" className="text-primary text-[22px]" />
                <span className="font-label text-label-md">
                  {tr(
                    'تم استلام طلبك المبدئي وإرساله إلى فريق الاستقبال في لوحة الإدارة.',
                    'Votre pré-demande a été enregistrée et transmise à l’équipe.',
                    'Your card pre-request has been logged in the CMS inbox.'
                  )}
                </span>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setRequestCard(null)}
                  className="px-lg py-sm min-h-[42px] rounded bg-primary text-on-primary font-label text-label-md"
                >
                  {tr('إغلاق', 'Fermer', 'Close')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitRequest} className="flex flex-col gap-md" noValidate>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">
                  {tr('الاسم الكامل', 'Nom complet', 'Full Name')}
                </span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-on-surface">
                    {tr('البريد الإلكتروني', 'E-mail', 'Email')}
                  </span>
                  <input
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.dz"
                    className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-on-surface">
                    {tr('رقم الهاتف', 'Téléphone', 'Phone')}
                  </span>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0550 00 00 00"
                    className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                  />
                </label>
              </div>
              {formError && (
                <p className="font-label text-label-sm text-error">{formError}</p>
              )}
              <div className="flex justify-end gap-sm pt-xs">
                <button
                  type="button"
                  onClick={() => setRequestCard(null)}
                  className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-on-surface font-label text-label-md"
                >
                  {tr('إلغاء', 'Annuler', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-lg py-sm min-h-[42px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-md transition-colors"
                >
                  {tr('إرسال الطلب', 'Envoyer la demande', 'Submit Request')}
                </button>
              </div>
            </form>
          ))}
      </Modal>
    </>
  );
};
