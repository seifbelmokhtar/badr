import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { Modal } from '../components/Modal';
import { SmartImage } from '../components/SmartImage';
import { useBadr } from '../context/BadrContext';
import { BADR_IMAGES } from '../data/seedData';

export const DigitalServicesPage: React.FC = () => {
  const { tr, showToast, navigate } = useBadr();
  const [portalModal, setPortalModal] = useState<'connect' | 'corporate' | null>(null);

  const portalUrl =
    portalModal === 'corporate' ? 'https://corporate.badrbank.dz' : 'https://connect.badrbank.dz';

  const handleCopyUrl = () => {
    navigator.clipboard?.writeText(portalUrl).catch(() => {});
    showToast(tr('تم نسخ رابط البوابة.', 'Lien copié.', 'Portal URL copied.'), 'info');
  };

  return (
    <>
      <section className="bg-tertiary-container border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-2xl lg:py-3xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center badr-reveal">
          <div className="lg:col-span-7 flex flex-col gap-md">
            <span className="font-label text-label-md text-banking-blue">
              {tr('فضاء منفصل عن الموقع التعريفي العام', 'Portail indépendant du site vitrine', 'Independent From Public Website')}
            </span>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-tertiary-container text-balance">
              {tr('بوابة الخدمات المصرفية الرقمية', 'Portail des services bancaires digitaux', 'Digital Banking Services Portal')}
            </h1>
            <p className="font-body text-body-lg text-on-tertiary-container/85 max-w-prose text-pretty">
              {tr(
                'نقطة ولوج مخصصة وآمنة تربط زوار الموقع الرسمي بخدمات البنك عن بعد، مع فصل كامل بين المحتوى المؤسساتي ومنظومة المعاملات البنكية.',
                'Point d’accès sécurisé reliant les visiteurs à la banque à distance, avec séparation stricte du contenu institutionnel.',
                'A dedicated gateway linking visitors to remote banking platforms while separating public information from transactional infrastructure.'
              )}
            </p>
          </div>

          <div className="lg:col-span-5 bg-surface border border-outline rounded-md p-lg sm:p-xl flex flex-col gap-lg">
            <div className="flex items-center justify-between border-b border-outline-variant pb-md">
              <div className="flex items-center gap-sm">
                <Icon name="verified_user" className="text-banking-blue text-[22px]" />
                <h2 className="font-title text-title-lg text-on-surface">
                  {tr('بوابة الولوج الآمن', 'Accès sécurisé', 'Secure Gateway')}
                </h2>
              </div>
              <span className="font-mono text-mono-md text-banking-blue">TLS 1.3</span>
            </div>
            <p className="font-body text-body-md text-on-surface-muted">
              {tr(
                'سيتم توجيهكم إلى المنصة الرسمية للخدمات المصرفية عن بعد. تأكدوا دائماً من عنوان النطاق الرسمي قبل إدخال بياناتكم.',
                'Vous serez orienté vers la plateforme officielle de banque à distance. Vérifiez toujours l’URL avant de vous authentifier.',
                'You will be directed to the official remote banking platform. Always verify the domain address before signing in.'
              )}
            </p>
            <div className="flex flex-col gap-sm">
              <button
                type="button"
                onClick={() => navigate('client')}
                className="w-full inline-flex items-center justify-center gap-sm px-lg py-sm min-h-[48px] rounded bg-primary text-on-primary hover:bg-primary-dark transition-colors font-label text-label-lg"
              >
                <Icon name="account_circle" className="text-[19px]" />
                <span>{tr('الدخول إلى فضاء الزبون التفاعلي', 'Ouvrir l’espace client interactif', 'Enter Interactive Client Space')}</span>
              </button>
              <button
                type="button"
                onClick={() => setPortalModal('connect')}
                className="w-full inline-flex items-center justify-center gap-sm px-lg py-sm min-h-[46px] rounded bg-banking-blue text-on-banking-blue hover:bg-primary-dark transition-colors font-label text-label-md"
              >
                <Icon name="person" className="text-[18px]" />
                <span>{tr('بوابة الأفراد — BADR Connect', 'Particuliers — BADR Connect', 'Retail — BADR Connect')}</span>
              </button>
              <button
                type="button"
                onClick={() => setPortalModal('corporate')}
                className="w-full inline-flex items-center justify-center gap-sm px-lg py-sm min-h-[46px] rounded bg-surface text-primary border border-primary/40 hover:border-primary hover:bg-primary-container transition-colors font-label text-label-md"
              >
                <Icon name="domain" className="text-[18px]" />
                <span>{tr('بوابة المؤسسات — BADR Corporate', 'Entreprises — BADR Corporate', 'Corporate — BADR Corporate')}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-sm">
            <span className="font-label text-label-md text-primary">
              {tr('القنوات المتاحة · MyBADR', 'Canaux disponibles · MyBADR', 'Available Channels · MyBADR')}
            </span>
            <h2 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-on-surface text-balance">
              {tr('الخدمات الرقمية لمتعاملي البنك', 'Services numériques MyBADR', 'MyBADR Digital Banking Channels')}
            </h2>
            <p className="font-body text-body-md text-on-surface-muted max-w-prose">
              {tr(
                'صُممت منصة MyBADR وتطبيق الهاتف لمتابعة حساباتكم وتحويلاتكم وبطاقاتكم البيبنكية بأمان تام على مدار الساعة.',
                'La plateforme MyBADR et son application mobile permettent de suivre vos comptes, virements et cartes CIB 24h/24 en toute sécurité.',
                'MyBADR web and mobile platforms let you monitor accounts, transfers, and CIB cards securely 24/7.'
              )}
            </p>
          </div>
          <div className="lg:col-span-6 rounded-lg overflow-hidden border border-outline-variant h-[260px] lg:h-[320px]">
            <SmartImage
              src={BADR_IMAGES.digitalMobileApp}
              alt={tr('تطبيق MyBADR للخدمات المصرفية عن بعد', 'Application mobile MyBADR', 'MyBADR mobile banking experience')}
              className="w-full h-full object-cover"
              fallbackIcon="smartphone"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
          {[
            {
              icon: 'language',
              title: tr('الخدمات البنكية عبر الويب', 'Banque en ligne', 'Web Banking'),
              desc: tr(
                'الاطلاع على كشوف الحسابات، تحميل بيانات الهوية البنكية (RIB)، ومتابعة العمليات المصرح بها رسمياً.',
                'Consultation des relevés, téléchargement du RIB et suivi des opérations autorisées.',
                'View account statements, download your RIB, and monitor authorized transactions.'
              ),
            },
            {
              icon: 'smartphone',
              title: tr('التطبيق البنكي للهاتف', 'Application mobile', 'Mobile App'),
              desc: tr(
                'إشعارات فورية للعمليات، إدارة بطاقة CIB، وتحديد مواقع الوكالات والموزعات الآلية القريبة.',
                'Alertes instantanées, gestion de la carte CIB et géolocalisation des agences.',
                'Instant activity alerts, CIB card management, and nearby branch locator.'
              ),
            },
            {
              icon: 'sms',
              title: tr('خدمة التنبيهات النصية (SMS)', 'Alertes SMS', 'SMS Alerts'),
              desc: tr(
                'استلام تنبيهات أمنية وفورية عند كل حركة مالية أو تسجيل دخول إلى فضاء الخدمات عن بعد.',
                'Notifications immédiates à chaque opération financière ou connexion à distance.',
                'Real-time security alerts for account movements and remote sign-ins.'
              ),
            },
          ].map((c) => (
            <article
              key={c.icon}
              className="p-lg sm:p-xl bg-surface border border-outline-variant rounded-md flex flex-col gap-md"
            >
              <Icon name={c.icon} className="text-banking-blue text-[28px]" />
              <h3 className="font-title text-title-lg text-on-surface">{c.title}</h3>
              <p className="font-body text-body-md text-on-surface-muted leading-relaxed">{c.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface-ivory border-t border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-section grid grid-cols-1 lg:grid-cols-2 gap-xl">
          <div className="bg-surface border border-outline-variant rounded-md p-lg sm:p-xl flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-on-surface">
              {tr('خطوات الاشتراك والتفعيل', 'Activation du service', 'How to Activate')}
            </h2>
            <ol className="flex flex-col gap-sm text-body-md text-on-surface">
              <li className="flex items-start gap-sm">
                <span className="font-mono text-mono-md text-primary tabular-nums">01.</span>
                <span>{tr('التقرب من وكالتكم البنكية لملء استمارة الاشتراك في الخدمات الرقمية.', 'Remplissez le formulaire d’adhésion auprès de votre agence.', 'Visit your branch to complete the digital banking enrollment form.')}</span>
              </li>
              <li className="flex items-start gap-sm">
                <span className="font-mono text-mono-md text-primary tabular-nums">02.</span>
                <span>{tr('استلام معرف الولوج الأولي وتفعيله عبر رقم الهاتف المسجل لدى البنك.', 'Recevez votre identifiant et activez-le via votre numéro enregistré.', 'Receive your initial access ID and activate it with your registered phone.')}</span>
              </li>
              <li className="flex items-start gap-sm">
                <span className="font-mono text-mono-md text-primary tabular-nums">03.</span>
                <span>{tr('تعيين كلمة مرور شخصية قوية وتفعيل التحقق الثنائي.', 'Définissez un mot de passe fort et activez la double authentification.', 'Create a strong password and enable two-factor verification.')}</span>
              </li>
            </ol>
          </div>

          <div className="bg-surface border border-outline-variant rounded-md p-lg sm:p-xl flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-banking-blue">
              {tr('إرشادات الأمان والحماية', 'Recommandations de sécurité', 'Security Guidelines')}
            </h2>
            <ul className="flex flex-col gap-sm text-body-md text-on-surface">
              <li className="flex items-center gap-sm">
                <Icon name="security" className="text-banking-blue text-[19px] shrink-0" />
                <span>{tr('لا يطلب بنك BADR أبداً رموزكم السرية أو أرقام البطاقة عبر البريد الإلكتروني أو الهاتف.', 'La BADR ne demande jamais vos codes secrets par e-mail ou téléphone.', 'BADR never asks for your PIN or card details by email or phone.')}</span>
              </li>
              <li className="flex items-center gap-sm">
                <Icon name="verified" className="text-banking-blue text-[19px] shrink-0" />
                <span>{tr('تحققوا دائماً من قفل الأمان في المتصفح والنطاق الرسمي للمؤسسة.', 'Vérifiez toujours le cadenas SSL et le nom de domaine officiel.', 'Always verify the browser security lock and official domain.')}</span>
              </li>
              <li className="flex items-center gap-sm">
                <Icon name="support_agent" className="text-banking-blue text-[19px] shrink-0" />
                <span>{tr('في حال الاشتباه بأي محاولة احتيال، تواصلوا فوراً مع وكالتكم.', 'En cas de suspicion de fraude, contactez immédiatement votre agence.', 'Report any suspicious message to your branch immediately.')}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(portalModal)}
        onClose={() => setPortalModal(null)}
        title={
          portalModal === 'corporate'
            ? tr('بوابة المؤسسات — BADR Corporate', 'BADR Corporate', 'BADR Corporate')
            : tr('بوابة الأفراد — BADR Connect', 'BADR Connect', 'BADR Connect')
        }
        subtitle={tr('توجيه آمن خارج الموقع التعريفي', 'Redirection sécurisée', 'Secure External Handoff')}
      >
        <div className="flex flex-col gap-lg">
          <div className="p-md rounded bg-tertiary-container flex items-start gap-sm">
            <Icon name="shield_lock" className="text-banking-blue text-[22px] shrink-0 mt-0.5" />
            <p className="font-body text-body-md text-on-tertiary-container">
              {tr(
                'تعرض هذه البوابة نقطة التوجيه الرسمية فقط دون أي ربط بحسابات مصرفية حية.',
                'Cet écran présente uniquement le point de redirection officiel, sans connexion à des comptes bancaires réels.',
                'This view presents the official handoff point only and does not connect to live bank accounts.'
              )}
            </p>
          </div>
          <div className="p-md rounded bg-surface-neutral border border-outline-variant flex flex-wrap sm:flex-nowrap items-center justify-between gap-sm" dir="ltr">
            <span className="font-mono text-mono-md text-banking-blue truncate min-w-0">{portalUrl}</span>
            <button
              type="button"
              onClick={handleCopyUrl}
              className="px-sm py-xs rounded border border-outline bg-surface text-on-surface hover:border-primary font-label text-label-sm whitespace-nowrap shrink-0"
            >
              {tr('نسخ الرابط', 'Copier', 'Copy')}
            </button>
          </div>
          <div className="flex flex-wrap justify-end gap-sm">
            <button
              type="button"
              onClick={() => {
                setPortalModal(null);
                navigate('client');
              }}
              className="px-lg py-sm min-h-[42px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-md transition-colors"
            >
              {tr('الدخول إلى فضاء الزبون MyBADR', 'Accéder à MyBADR', 'Open MyBADR')}
            </button>
            <button
              type="button"
              onClick={() => setPortalModal(null)}
              className="px-lg py-sm min-h-[42px] rounded bg-banking-blue text-on-banking-blue hover:bg-primary-dark font-label text-label-md transition-colors"
            >
              {tr('إغلاق', 'Fermer', 'Close')}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
