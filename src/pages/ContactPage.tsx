import React, { useEffect, useState } from 'react';
import { Icon } from '../components/Icon';
import { useBadr } from '../context/BadrContext';

export const ContactPage: React.FC = () => {
  const { addEnquiry, tr, contactPreset, clearContactPreset, showToast } = useBadr();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('استفسار عام للأفراد');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (contactPreset) {
      if (contactPreset.category) setCategory(contactPreset.category);
      if (contactPreset.message) setMessage(contactPreset.message);
      setSubmitted(false);
      clearContactPreset();
    }
  }, [contactPreset, clearContactPreset]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !message.trim()) {
      setError(
        tr(
          'يرجى تعبئة الاسم الكامل وتفاصيل الرسالة.',
          'Veuillez saisir votre nom complet et votre message.',
          'Please enter your full name and message details.'
        )
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        tr(
          'يرجى إدخال عنوان بريد إلكتروني صحيح.',
          'Veuillez saisir une adresse e-mail valide.',
          'Please provide a valid email address.'
        )
      );
      return;
    }
    setError('');
    addEnquiry({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      category,
      message: message.trim(),
    });
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSubmitted(true);
    showToast(
      tr('تم إرسال استفسارك بنجاح.', 'Votre demande a été envoyée.', 'Your enquiry has been submitted.')
    );
  };

  return (
    <>
      <section className="bg-surface-ivory border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-2xl flex flex-col gap-sm badr-reveal">
          <span className="font-label text-label-md text-primary">
            {tr('التواصل وخدمة المتعاملين', 'Contact & relation client', 'Contact & Support')}
          </span>
          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-surface-ivory">
            {tr('اتصل ببنك BADR', 'Contacter la BADR', 'Contact BADR Bank')}
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted max-w-prose">
            {tr(
              'نستقبل استفساراتكم وملاحظاتكم عبر القنوات الرسمية المخصصة للأفراد، الفلاحين، والمؤسسات.',
              'Notre équipe reçoit vos demandes concernant les services particuliers, agricoles et entreprises.',
              'Our team welcomes enquiries for personal, agricultural, and corporate banking services.'
            )}
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-section grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
        <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-lg sm:p-xl flex flex-col gap-lg">
          <h2 className="font-headline text-headline-md text-on-surface">
            {tr('نموذج إرسال استفسار', 'Formulaire de demande', 'Enquiry Form')}
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-md" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">
                  {tr('الاسم الكامل', 'Nom complet', 'Full Name')}
                </span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={tr('أدخل اسمك الكامل', 'Votre nom complet', 'Enter your full name')}
                  className="w-full px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">
                  {tr('البريد الإلكتروني', 'E-mail', 'Email Address')}
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="name@domain.dz"
                  dir="ltr"
                  className="w-full px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">
                  {tr('رقم الهاتف (اختياري)', 'Téléphone (optionnel)', 'Phone (optional)')}
                </span>
                <input
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+213 ..."
                  className="w-full px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">
                  {tr('فئة الطلب', 'Objet', 'Category')}
                </span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                >
                  <option value="استفسار عام للأفراد">
                    {tr('استفسار عام للأفراد', 'Particuliers', 'Personal Banking')}
                  </option>
                  <option value="تمويل فلاحي واستثمار ريفي">
                    {tr('تمويل فلاحي واستثمار ريفي', 'Financement agricole', 'Agricultural Financing')}
                  </option>
                  <option value="خدمات المؤسسات والتجارة الخارجية">
                    {tr('خدمات المؤسسات والتجارة الخارجية', 'Entreprises & export', 'Corporate & Trade')}
                  </option>
                  <option value="دعم البطاقات والخدمات الرقمية">
                    {tr('دعم البطاقات والخدمات الرقمية', 'Cartes & digital', 'Cards & Digital')}
                  </option>
                </select>
              </label>
            </div>
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">
                {tr('تفاصيل الرسالة', 'Votre message', 'Message')}
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError('');
                }}
                placeholder={tr(
                  'يرجى عدم تضمين أي معلومات سرية أو أرقام بطاقات بنكية...',
                  'Merci de ne pas inclure de codes secrets ou numéros de carte...',
                  'Please do not include passwords or bank card numbers...'
                )}
                className="w-full px-md py-sm rounded border border-outline bg-surface text-on-surface text-body-md"
              />
            </label>

            {error && (
              <div className="p-md rounded bg-error-container text-on-error-container font-label text-label-md flex items-center gap-sm">
                <Icon name="error" className="text-[20px] shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {submitted && (
              <div className="p-md rounded bg-primary-container text-on-primary-container font-label text-label-md flex items-center gap-sm">
                <Icon name="check_circle" className="text-primary text-[20px] shrink-0" />
                <span>
                  {tr(
                    'تم استلام استفساركم وتوجيهه مباشرة إلى صندوق الاستقبال في لوحة الإدارة.',
                    'Votre message a bien été enregistré dans la boîte de réception du portail.',
                    'Your enquiry has been received and routed to the Admin CMS inbox.'
                  )}
                </span>
              </div>
            )}

            <div>
              <button
                type="submit"
                className="inline-flex items-center justify-center px-xl py-sm min-h-[48px] rounded bg-primary text-on-primary hover:bg-primary-dark transition-colors font-label text-label-lg"
              >
                {tr('إرسال الاستفسار', 'Envoyer la demande', 'Send Enquiry')}
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-lg">
          <div className="p-lg sm:p-xl bg-surface-neutral border border-outline-variant rounded-md flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-on-surface">
              {tr('الوكالة الرئيسية — مستغانم (866)', 'Agence Principale — Mostaganem (866)', 'Main Branch — Mostaganem (866)')}
            </h2>
            <div className="flex items-start gap-sm">
              <Icon name="location_on" className="text-primary text-[20px] shrink-0 mt-0.5" />
              <span className="font-body text-body-md text-on-surface">
                {tr(
                  'طريق وهران، قرب دار الثقافة، مستغانم (27000)',
                  'Route d’Oran, près de la Cour de la Culture, 27000 Mostaganem',
                  'Route d’Oran, near Cour de la Culture, 27000 Mostaganem'
                )}
              </span>
            </div>
            <div className="flex items-start gap-sm">
              <Icon name="call" className="text-primary text-[20px] shrink-0 mt-0.5" />
              <span className="font-mono text-mono-md text-on-surface tabular-nums" dir="ltr">
                +213 (0) 45 40 92 74 / 98
              </span>
            </div>
            <div className="flex items-start gap-sm">
              <Icon name="schedule" className="text-primary text-[20px] shrink-0 mt-0.5" />
              <span className="font-body text-body-md text-on-surface-muted">
                {tr('الأحد إلى الخميس: 08:30 – 16:30', 'Dimanche – Jeudi : 08h30 – 16h30', 'Sunday – Thursday: 08:30 – 16:30')}
              </span>
            </div>
          </div>

          <div className="p-lg sm:p-xl bg-tertiary-container border border-outline-variant rounded-md flex flex-col gap-sm">
            <h3 className="font-title text-title-md text-banking-blue">
              {tr('تنبيه أمني', 'Alerte sécurité', 'Security Notice')}
            </h3>
            <p className="font-body text-body-md text-on-tertiary-container/85">
              {tr(
                'لا تشاركوا أبداً كلمات المرور أو رموز التأكيد البنكية عبر نماذج الاتصال العامة.',
                'Ne partagez jamais vos mots de passe ou codes OTP via un formulaire public.',
                'Never share passwords or banking verification codes through public forms.'
              )}
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
