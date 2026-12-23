import React, { useMemo, useState } from 'react';
import { BadrLogo } from '../components/BadrLogo';
import { Icon } from '../components/Icon';
import { Modal } from '../components/Modal';
import { SmartImage } from '../components/SmartImage';
import { useBadr } from '../context/BadrContext';
import { BADR_IMAGES } from '../data/seedData';
import { ClientAccount, Language, SimulationKind, SimulationRecord } from '../types/badr';

type PortalView =
  | 'overview'
  | 'accounts'
  | 'transfers'
  | 'cards'
  | 'simulations'
  | 'documents'
  | 'messages'
  | 'settings';

type TransferTab = 'internal' | 'external' | 'beneficiaries';

interface TransferReceipt {
  reference: string;
  date: string;
  fromLabel: string;
  toLabel: string;
  amount: number;
  label: string;
  kind: 'internal' | 'external';
}

interface BankDocument {
  id: string;
  titleAr: string;
  titleFr: string;
  titleEn: string;
  typeAr: string;
  typeFr: string;
  typeEn: string;
  date: string;
  size: string;
  body: string;
}

function downloadFile(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const ClientPortalPage: React.FC = () => {
  const {
    tr,
    language,
    setLanguage,
    navigate,
    branches,
    enquiries,
    addEnquiry,
    clientAuthenticated,
    clientProfile,
    clientAccounts,
    clientTransactions,
    clientCards,
    clientBeneficiaries,
    clientSecurity,
    savedSimulations,
    loginClient,
    logoutClient,
    updateClientProfile,
    updateClientSecurity,
    deleteSimulation,
    transferBetweenClientAccounts,
    executeExternalTransfer,
    addBeneficiary,
    deleteBeneficiary,
    toggleClientCardSetting,
    updateClientCardLimit,
    showToast,
  } = useBadr();

  const [view, setView] = useState<PortalView>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [hideBalances, setHideBalances] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  // Login states
  const [loginId, setLoginId] = useState(clientProfile.email);
  const [loginPass, setLoginPass] = useState('••••••••••');
  const [showPass, setShowPass] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  // Accounts & RIB states
  const [selectedAccountId, setSelectedAccountId] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [txSearch, setTxSearch] = useState('');
  const [ribModalAccount, setRibModalAccount] = useState<ClientAccount | null>(null);

  // Transfers states
  const [transferTab, setTransferTab] = useState<TransferTab>('internal');
  const [fromAcc, setFromAcc] = useState(clientAccounts[0]?.id ?? 'acc-chk');
  const [toAcc, setToAcc] = useState(clientAccounts[1]?.id ?? 'acc-sav');
  const [toBenId, setToBenId] = useState(clientBeneficiaries[0]?.id ?? '');
  const [transferAmount, setTransferAmount] = useState('');
  const [transferLabel, setTransferLabel] = useState('');
  const [transferError, setTransferError] = useState('');
  const [confirmStep, setConfirmStep] = useState(false);
  const [receipt, setReceipt] = useState<TransferReceipt | null>(null);

  // Add Beneficiary modal
  const [addBenOpen, setAddBenOpen] = useState(false);
  const [benName, setBenName] = useState('');
  const [benBank, setBenBank] = useState('BADR — بنك الفلاحة والتنمية الريفية');
  const [benRib, setBenRib] = useState('');
  const [benAlias, setBenAlias] = useState('');
  const [benError, setBenError] = useState('');

  // Cards state
  const [revealedCardId, setRevealedCardId] = useState<string | null>(null);
  const [cardLimitRequestOpen, setCardLimitRequestOpen] = useState(false);
  const [cardRequestNote, setCardRequestNote] = useState('');

  // Simulations delete confirm
  const [pendingDeleteSim, setPendingDeleteSim] = useState<SimulationRecord | null>(null);

  // Documents preview
  const [previewDoc, setPreviewDoc] = useState<BankDocument | null>(null);

  // Messages & Advisor states
  const [msgMode, setMsgMode] = useState<'message' | 'appointment'>('message');
  const [msgCategory, setMsgCategory] = useState('استفسار عام');
  const [msgBody, setMsgBody] = useState('');
  const [apptDate, setApptDate] = useState('2026-12-28');
  const [apptTime, setApptTime] = useState('10:00');

  // Settings states
  const [profName, setProfName] = useState(clientProfile.fullName);
  const [profEmail, setProfEmail] = useState(clientProfile.email);
  const [profPhone, setProfPhone] = useState(clientProfile.phone);
  const [profBranchCode, setProfBranchCode] = useState(clientProfile.branchCode);
  const [currPass, setCurrPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [otherSessionsActive, setOtherSessionsActive] = useState(true);

  const publishedBranches = useMemo(
    () => branches.filter((b) => b.status === 'published'),
    [branches]
  );

  const totalBalance = useMemo(
    () => clientAccounts.reduce((sum, a) => sum + a.balance, 0),
    [clientAccounts]
  );

  const cashflow = useMemo(() => {
    const inflows = clientTransactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
    const outflows = clientTransactions
      .filter((t) => t.amount < 0)
      .reduce((s, t) => s + Math.abs(t.amount), 0);
    return { inflows, outflows, net: inflows - outflows };
  }, [clientTransactions]);

  const filteredTx = useMemo(() => {
    const q = txSearch.trim().toLowerCase();
    return clientTransactions.filter((tx) => {
      if (selectedAccountId !== 'all' && tx.accountId !== selectedAccountId) return false;
      if (categoryFilter !== 'all' && tx.category !== categoryFilter) return false;
      if (
        q &&
        !tx.label.toLowerCase().includes(q) &&
        !(tx.reference || '').toLowerCase().includes(q) &&
        !(tx.counterparty || '').toLowerCase().includes(q) &&
        !tx.date.includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [clientTransactions, selectedAccountId, categoryFilter, txSearch]);

  const myEnquiries = useMemo(() => {
    const emailLower = clientProfile.email.trim().toLowerCase();
    return enquiries.filter((e) => e.email.trim().toLowerCase() === emailLower);
  }, [enquiries, clientProfile.email]);

  const formatDzd = (val: number, forceShow = false) => {
    if (hideBalances && !forceShow) return '•••••••• DA';
    return `${Math.round(val).toLocaleString('en-US')} DA`;
  };

  const getAccountLabel = (acc: ClientAccount) =>
    language === 'fr' ? acc.labelFr : language === 'en' ? acc.labelEn : acc.labelAr;

  const getAccountById = (id: string) => clientAccounts.find((a) => a.id === id);

  const copyText = (value: string, label: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    showToast(label, 'info');
  };

  const initials = useMemo(() => {
    const parts = clientProfile.fullName.trim().split(/\s+/);
    return parts.slice(0, 2).map((p) => p[0] ?? '').join('').toUpperCase() || 'BN';
  }, [clientProfile.fullName]);

  const documents: BankDocument[] = useMemo(() => {
    const primary = clientAccounts[0];
    return [
      {
        id: 'stmt-2026-12',
        titleAr: 'كشف الحساب الشهري — ديسمبر 2026',
        titleFr: 'Relevé mensuel — Décembre 2026',
        titleEn: 'Monthly e-Statement — December 2026',
        typeAr: 'كشف حساب',
        typeFr: 'Relevé',
        typeEn: 'Statement',
        date: '2026-12-22',
        size: '184 KB',
        body: [
          'BADR BANK — RELEVÉ DE COMPTE MENSUEL',
          `Titulaire: ${clientProfile.fullName}`,
          `ID Client: ${clientProfile.clientId}`,
          `Agence: ${clientProfile.branchName} (${clientProfile.branchCode})`,
          `RIB Principal: ${primary?.rib ?? ''}`,
          `Période: 01/12/2026 — 22/12/2026`,
          `Total Crédits: ${Math.round(cashflow.inflows).toLocaleString('en-US')} DA`,
          `Total Débits: ${Math.round(cashflow.outflows).toLocaleString('en-US')} DA`,
          `Solde Consolidé: ${Math.round(totalBalance).toLocaleString('en-US')} DA`,
        ].join('\n'),
      },
      {
        id: 'stmt-2026-11',
        titleAr: 'كشف الحساب الشهري — نوفمبر 2026',
        titleFr: 'Relevé mensuel — Novembre 2026',
        titleEn: 'Monthly e-Statement — November 2026',
        typeAr: 'كشف حساب',
        typeFr: 'Relevé',
        typeEn: 'Statement',
        date: '2026-11-30',
        size: '176 KB',
        body: [
          'BADR BANK — RELEVÉ DE COMPTE MENSUEL',
          `Titulaire: ${clientProfile.fullName}`,
          `Période: 01/11/2026 — 30/11/2026`,
          `RIB: ${primary?.rib ?? ''}`,
          'Statut: Arrêté mensuel validé.',
        ].join('\n'),
      },
      {
        id: 'doc-rib',
        titleAr: 'شهادة الهوية البنكية (RIB Officiel)',
        titleFr: 'Relevé d’Identité Bancaire (RIB)',
        titleEn: 'Official Bank Account Identity (RIB)',
        typeAr: 'شهادة رسمية',
        typeFr: 'Attestation',
        typeEn: 'Certificate',
        date: '2026-12-23',
        size: '92 KB',
        body: [
          'BANQUE DE L’AGRICULTURE ET DU DÉVELOPPEMENT RURAL (BADR)',
          'Route d’Oran, près de la Cour de la Culture, 27000 Mostaganem',
          'SWIFT: BADR DZA L',
          '----------------------------------------',
          `Titulaire: ${clientProfile.fullName}`,
          `Agence: ${clientProfile.branchName} (${clientProfile.branchCode})`,
          `RIB: ${primary?.rib ?? ''}`,
          `Code Banque: 003`,
        ].join('\n'),
      },
      {
        id: 'doc-ownership',
        titleAr: 'شهادة فتح وامتلاك حساب بنكي',
        titleFr: 'Attestation de détention de compte',
        titleEn: 'Account Ownership Certificate',
        typeAr: 'شهادة رسمية',
        typeFr: 'Attestation',
        typeEn: 'Certificate',
        date: '2026-12-10',
        size: '112 KB',
        body: [
          'ATTESTATION BANCAIRE',
          `La BADR atteste que Mme/M. ${clientProfile.fullName} (ID: ${clientProfile.clientId})`,
          `est titulaire du compte actif n° ${primary?.rib ?? ''}`,
          `domicilié auprès de l’agence ${clientProfile.branchName}.`,
          'Délivrée pour servir et valoir ce que de droit.',
        ].join('\n'),
      },
    ];
  }, [clientProfile, clientAccounts, cashflow, totalBalance]);

  const handleExportCsv = () => {
    const header = ['Date', 'Reference', 'Account', 'Description', 'Counterparty', 'Status', 'Amount (DA)'];
    const rows = filteredTx.map((tx) => {
      const acc = getAccountById(tx.accountId);
      return [
        tx.date,
        tx.reference ?? '',
        acc ? acc.labelFr : '',
        `"${tx.label.replace(/"/g, '""')}"`,
        `"${(tx.counterparty ?? '').replace(/"/g, '""')}"`,
        tx.status ?? 'settled',
        String(tx.amount),
      ].join(',');
    });
    downloadFile(`BADR-Statement-${new Date().toISOString().slice(0, 10)}.csv`, [header.join(','), ...rows].join('\n'), 'text/csv;charset=utf-8');
    showToast(tr('تم تصدير كشف الحساب بصيغة CSV.', 'Relevé exporté en CSV.', 'Statement exported as CSV.'));
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginId.trim()) {
      showToast(tr('أدخل البريد الإلكتروني أو رقم الزبون.', 'Veuillez saisir votre identifiant.', 'Please enter your account ID or email.'), 'error');
      return;
    }
    const emailPatch = loginId.includes('@') ? { email: loginId.trim() } : {};
    loginClient(emailPatch);
    setProfName(clientProfile.fullName);
    setProfEmail(emailPatch.email ?? clientProfile.email);
    setProfPhone(clientProfile.phone);
    setProfBranchCode(clientProfile.branchCode);
    setView('overview');
  };

  const handlePrepareTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    setTransferError('');
    const amt = Number(transferAmount);
    const source = getAccountById(fromAcc);
    if (!amt || amt <= 0) {
      setTransferError(tr('أدخل مبلغاً صحيحاً أكبر من الصفر.', 'Veuillez saisir un montant valide.', 'Enter an amount greater than zero.'));
      return;
    }
    if (!source || source.balance < amt) {
      setTransferError(tr('الرصيد المتاح غير كافٍ لإتمام العملية.', 'Solde disponible insuffisant.', 'Insufficient balance in source account.'));
      return;
    }
    if (transferTab === 'internal' && fromAcc === toAcc) {
      setTransferError(tr('اختر حسابين مختلفين.', 'Choisissez deux comptes différents.', 'Select two different accounts.'));
      return;
    }
    if (transferTab === 'external' && !clientBeneficiaries.some((b) => b.id === toBenId)) {
      setTransferError(tr('اختر مستفيداً مسجلاً.', 'Sélectionnez un bénéficiaire.', 'Select a registered beneficiary.'));
      return;
    }
    setConfirmStep(true);
  };

  const handleConfirmTransfer = () => {
    const amt = Number(transferAmount);
    const source = getAccountById(fromAcc);
    if (!source) return;
    const date = new Date().toISOString().slice(0, 10);

    if (transferTab === 'internal') {
      const target = getAccountById(toAcc);
      const ref = transferBetweenClientAccounts(fromAcc, toAcc, amt, transferLabel);
      if (ref && target) {
        setReceipt({
          reference: ref,
          date,
          fromLabel: getAccountLabel(source),
          toLabel: getAccountLabel(target),
          amount: amt,
          label: transferLabel.trim() || tr('تحويل داخلي', 'Virement interne', 'Internal transfer'),
          kind: 'internal',
        });
      }
    } else {
      const ben = clientBeneficiaries.find((b) => b.id === toBenId);
      const ref = executeExternalTransfer(fromAcc, toBenId, amt, transferLabel);
      if (ref && ben) {
        setReceipt({
          reference: ref,
          date,
          fromLabel: getAccountLabel(source),
          toLabel: `${ben.name} — ${ben.rib}`,
          amount: amt,
          label: transferLabel.trim() || tr(`تحويل إلى ${ben.name}`, `Virement vers ${ben.name}`, `Transfer to ${ben.name}`),
          kind: 'external',
        });
      }
    }
    setConfirmStep(false);
    setTransferAmount('');
    setTransferLabel('');
  };

  const handleAddBeneficiary = (e: React.FormEvent) => {
    e.preventDefault();
    setBenError('');
    const digits = benRib.replace(/\D/g, '');
    if (benName.trim().length < 2) {
      setBenError(tr('أدخل اسم المستفيد.', 'Saisissez le nom du bénéficiaire.', 'Enter beneficiary name.'));
      return;
    }
    if (digits.length !== 20) {
      setBenError(tr('يجب أن يتكون رقم RIB من 20 رقماً.', 'Le RIB doit comporter exactement 20 chiffres.', 'RIB must contain exactly 20 digits.'));
      return;
    }
    addBeneficiary({
      name: benName.trim(),
      bankName: benBank,
      rib: digits,
      alias: benAlias.trim() || benName.trim(),
    });
    setBenName('');
    setBenRib('');
    setBenAlias('');
    setAddBenOpen(false);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (msgMode === 'message' && msgBody.trim().length < 8) {
      showToast(tr('اكتب رسالة واضحة (8 أحرف على الأقل).', 'Veuillez préciser votre message.', 'Please write at least 8 characters.'), 'error');
      return;
    }
    const finalMessage =
      msgMode === 'appointment'
        ? tr(
            `طلب حجز موعد في وكالة ${clientProfile.branchName} يوم ${apptDate} الساعة ${apptTime}. ${msgBody.trim()}`,
            `Demande de rendez-vous à l’agence ${clientProfile.branchName} le ${apptDate} à ${apptTime}. ${msgBody.trim()}`,
            `Branch appointment request at ${clientProfile.branchName} on ${apptDate} at ${apptTime}. ${msgBody.trim()}`
          )
        : msgBody.trim();

    addEnquiry({
      fullName: clientProfile.fullName,
      email: clientProfile.email,
      phone: clientProfile.phone,
      category: msgMode === 'appointment' ? 'حجز موعد في الوكالة' : msgCategory,
      message: finalMessage,
    });
    setMsgBody('');
    showToast(
      msgMode === 'appointment'
        ? tr('تم تسجيل طلب الموعد لدى الوكالة.', 'Demande de rendez-vous enregistrée.', 'Appointment request submitted.')
        : tr('تم إرسال رسالتك إلى مستشار الوكالة.', 'Message transmis à votre conseiller.', 'Message sent to your advisor.')
    );
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = publishedBranches.find((b) => b.code === profBranchCode);
    updateClientProfile({
      fullName: profName.trim() || clientProfile.fullName,
      email: profEmail.trim() || clientProfile.email,
      phone: profPhone.trim() || clientProfile.phone,
      branchCode: chosen?.code ?? clientProfile.branchCode,
      branchName: chosen?.nameAr ?? clientProfile.branchName,
      wilayaName: chosen?.wilayaName ?? clientProfile.wilayaName,
    });
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currPass.trim()) {
      showToast(tr('أدخل كلمة المرور الحالية.', 'Saisissez le mot de passe actuel.', 'Enter current password.'), 'error');
      return;
    }
    if (newPass.length < 8 || newPass !== confirmPass) {
      showToast(
        tr('تحقق من مطابقة كلمة المرور الجديدة (8 أحرف على الأقل).', 'Le nouveau mot de passe doit contenir au moins 8 caractères et correspondre.', 'New password must be at least 8 characters and match confirmation.'),
        'error'
      );
      return;
    }
    setCurrPass('');
    setNewPass('');
    setConfirmPass('');
    showToast(tr('تم تحديث كلمة المرور بنجاح.', 'Mot de passe modifié avec succès.', 'Password updated successfully.'));
  };

  const passwordStrength = useMemo(() => {
    if (!newPass) return 0;
    let score = 0;
    if (newPass.length >= 8) score += 1;
    if (/[A-Z]/.test(newPass)) score += 1;
    if (/\d/.test(newPass)) score += 1;
    if (/[^A-Za-z0-9]/.test(newPass)) score += 1;
    return score;
  }, [newPass]);

  const simKindLabel = (k: SimulationKind) => {
    if (k === 'agricultural') return tr('تمويل فلاحي', 'Agricole', 'Agricultural');
    if (k === 'housing') return tr('سكن / شخصي', 'Immobilier', 'Housing / Personal');
    if (k === 'savings') return tr('ادخار', 'Épargne', 'Savings');
    return tr('مؤسسات PME/PMI', 'Entreprises', 'Business');
  };

  const categoryLabel = (c: string) => {
    if (c === 'income') return tr('إيداع / دخل', 'Crédit / Revenu', 'Income');
    if (c === 'transfer') return tr('تحويل', 'Virement', 'Transfer');
    if (c === 'card') return tr('بطاقة CIB', 'Carte CIB', 'Card');
    if (c === 'bill') return tr('فواتير', 'Facture', 'Bill');
    if (c === 'agri') return tr('فلاحة', 'Agricole', 'Agri');
    return c;
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'ar', label: 'AR' },
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
  ];

  // ---------------- FULL-VIEWPORT STANDALONE SIGN-IN SCREEN ----------------
  if (!clientAuthenticated) {
    return (
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-surface">
        {/* Start visual panel */}
        <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden bg-primary-dark flex-col justify-between p-2xl">
          <div className="absolute inset-0">
            <SmartImage
              src={BADR_IMAGES.mostaganemHq}
              alt={tr('وكالة بنك BADR الرئيسية في مستغانم', 'Agence principale BADR Mostaganem', 'BADR Bank Mostaganem flagship')}
              className="w-full h-full object-cover"
              fallbackIcon="account_balance"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#001F13]/96 via-[#002819]/75 to-[#002819]/55" />
          </div>

          <div className="relative z-10 flex items-center gap-sm">
            <BadrLogo size={42} variant="reversed" />
            <div className="flex flex-col leading-tight">
              <span className="font-title text-title-lg text-white">MyBADR</span>
              <span className="font-label text-label-sm text-wheat-yellow">
                {tr('بنك الفلاحة والتنمية الريفية — مستغانم (27)', 'BADR Banque — Wilaya de Mostaganem (27)', 'BADR Bank — Mostaganem (27)')}
              </span>
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-lg max-w-lg">
            <h1 className="font-display text-display-lg-mobile xl:text-display-lg text-white text-balance leading-[1.18]">
              {tr(
                'إدارة حساباتك البنكية بأمان ووضوح على مدار الساعة',
                'Gérez vos comptes bancaires en toute sérénité, 24h/24',
                'Secure, Effortless Online Banking Around the Clock'
              )}
            </h1>
            <p className="font-body text-body-lg text-white/80">
              {tr(
                'اطّلع على أرصدتك، حمّل كشوف الحسابات الرسمية و RIB، نفّذ تحويلاتك، وأدر بطاقات CIB الخاصة بك ضمن بيئة محمية.',
                'Consultez vos soldes, téléchargez vos RIB et relevés officiels, effectuez vos virements et pilotez vos cartes CIB.',
                'Track balances, download official RIB certificates and e-statements, send transfers, and control your CIB cards.'
              )}
            </p>
            <div className="grid grid-cols-2 gap-md pt-sm border-t border-white/15 font-label text-label-sm text-white/80">
              <span className="flex items-center gap-xs">
                <Icon name="verified_user" className="text-wheat-yellow text-[17px]" />
                {tr('تشفير TLS 1.3 والتحقق الثنائي', 'Chiffrement TLS 1.3 & 2FA', 'TLS 1.3 & 2FA Protection')}
              </span>
              <span className="flex items-center gap-xs">
                <Icon name="support_agent" className="text-wheat-yellow text-[17px]" />
                {tr('مرافقة مستشاري الوكالة', 'Conseiller dédié en agence', 'Dedicated Branch Advisor')}
              </span>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-white/60 font-label text-label-sm">
            <span>{tr('طريق وهران، قرب دار الثقافة — مستغانم (27)', 'Route d’Oran, Cour de la Culture — Mostaganem', 'Route d’Oran, Mostaganem (27)')}</span>
            <span className="font-mono tabular-nums" dir="ltr">SWIFT: BADR DZA L</span>
          </div>
        </div>

        {/* End form panel */}
        <div className="lg:col-span-6 flex flex-col justify-between p-lg sm:p-2xl">
          <div className="flex items-center justify-between gap-md">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-xs font-label text-label-md text-on-surface-muted hover:text-primary transition-colors"
            >
              <Icon name={language === 'ar' ? 'arrow_forward' : 'arrow_back'} className="text-[18px]" />
              <span>{tr('العودة إلى الموقع الرسمي', 'Retour au site officiel', 'Back to website')}</span>
            </button>
            <div className="flex items-center gap-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2 py-1 rounded-sm font-label text-label-sm transition-colors ${
                    language === lang.code ? 'bg-primary text-white' : 'text-on-surface-muted hover:text-primary'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full max-w-[420px] mx-auto my-2xl flex flex-col gap-xl badr-reveal">
            <div className="flex flex-col gap-xs">
              <div className="lg:hidden flex items-center gap-sm pb-sm">
                <BadrLogo size={36} />
                <span className="font-title text-title-lg text-primary">MyBADR</span>
              </div>
              <span className="font-label text-label-sm text-primary">
                {tr('بوابة الزبائن · MyBADR', 'Accès client · MyBADR', 'Client Access · MyBADR')}
              </span>
              <h2 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-on-surface">
                {tr('تسجيل الدخول', 'Connexion à votre espace', 'Sign in to your account')}
              </h2>
              <p className="font-body text-body-md text-on-surface-muted">
                {tr(
                  'أدخل بريدك الإلكتروني أو معرف الزبون وكلمة المرور للوصول إلى حساباتك.',
                  'Saisissez votre identifiant client et votre mot de passe.',
                  'Enter your client ID or email and password to access your accounts.'
                )}
              </p>
            </div>

            <form onSubmit={handleSignIn} className="flex flex-col gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">
                  {tr('البريد الإلكتروني أو رقم الزبون', 'Identifiant ou e-mail', 'Client ID or Email')}
                </span>
                <input
                  type="text"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  dir="ltr"
                  placeholder="n.benyoucef@badr-client.dz"
                  className="w-full px-md py-sm min-h-[46px] rounded border border-outline bg-surface text-on-surface text-body-md text-start"
                />
              </label>

              <label className="flex flex-col gap-xs">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface">
                    {tr('كلمة المرور', 'Mot de passe', 'Password')}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotEmail(loginId);
                      setForgotSent(false);
                      setForgotModalOpen(true);
                    }}
                    className="font-label text-label-sm text-primary hover:underline"
                  >
                    {tr('نسيت كلمة المرور؟', 'Mot de passe oublié ?', 'Forgot password?')}
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    dir="ltr"
                    className="w-full px-md pe-12 py-sm min-h-[46px] rounded border border-outline bg-surface text-on-surface text-body-md text-start"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={tr('إظهار أو إخفاء كلمة المرور', 'Afficher le mot de passe', 'Toggle password visibility')}
                    className="absolute inset-y-0 end-0 px-md flex items-center text-on-surface-muted hover:text-primary"
                  >
                    <Icon name={showPass ? 'visibility_off' : 'visibility'} className="text-[19px]" />
                  </button>
                </div>
              </label>

              <label className="flex items-center gap-sm cursor-pointer select-none pt-xs">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                  className="w-4 h-4 accent-[#005A3A]"
                />
                <span className="font-body text-body-sm text-on-surface-muted">
                  {tr('تذكّر هذا الجهاز للولوج السريع', 'Mémoriser cet appareil', 'Remember this device')}
                </span>
              </label>

              <button
                type="submit"
                className="w-full mt-xs inline-flex items-center justify-center gap-sm px-xl py-sm min-h-[48px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-lg transition-colors"
              >
                <Icon name="lock" className="text-[18px]" />
                <span>{tr('دخول آمن', 'Se connecter', 'Sign In Securely')}</span>
              </button>
            </form>

            <div className="pt-md border-t border-outline-variant flex items-center justify-between gap-sm">
              <button
                type="button"
                onClick={() => {
                  setLoginId('n.benyoucef@badr-client.dz');
                  setLoginPass('BadrClient2026!');
                }}
                className="font-label text-label-sm text-primary hover:underline"
              >
                {tr('تعبئة بيانات حساب مرجعي', 'Utiliser le compte exemple', 'Fill sample credentials')}
              </button>
              <button
                type="button"
                onClick={() => navigate('simulations')}
                className="font-label text-label-sm text-on-surface-muted hover:text-primary"
              >
                {tr('محاكيات التمويل', 'Simulateurs', 'Simulators')}
              </button>
            </div>
          </div>

          <p className="text-center font-label text-label-sm text-on-surface-muted">
            {tr(
              'لا تطلب BADR أبداً رمزك السري عبر الهاتف أو البريد الإلكتروني. تُحفظ بيانات هذه الجلسة محلياً داخل المتصفح.',
              'La BADR ne demande jamais vos codes secrets par e-mail ou téléphone. Données enregistrées localement.',
              'BADR never requests PIN codes by phone or email. Session data is stored locally in your browser.'
            )}
          </p>
        </div>

        {/* Forgot Password Modal */}
        <Modal
          open={forgotModalOpen}
          onClose={() => setForgotModalOpen(false)}
          title={tr('استعادة الوصول إلى الحساب', 'Récupération d’accès', 'Account Recovery')}
        >
          {forgotSent ? (
            <div className="flex flex-col gap-md">
              <p className="font-body text-body-md text-on-surface">
                {tr(
                  'تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك المسجل. يرجى مراجعة صندوق الوارد.',
                  'Un lien de réinitialisation a été envoyé à votre adresse e-mail enregistrée.',
                  'A password reset link has been sent to your registered email address.'
                )}
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(false)}
                  className="px-lg py-sm min-h-[42px] rounded bg-primary text-white font-label text-label-md"
                >
                  {tr('حسناً', 'Fermer', 'Done')}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!forgotEmail.includes('@')) {
                  showToast(tr('أدخل بريداً إلكترونياً صحيحاً.', 'E-mail invalide.', 'Enter a valid email.'), 'error');
                  return;
                }
                setForgotSent(true);
              }}
              className="flex flex-col gap-md"
            >
              <p className="font-body text-body-md text-on-surface-muted">
                {tr('أدخل بريدك الإلكتروني المرتبط بحساب MyBADR.', 'Saisissez l’e-mail associé à votre espace MyBADR.', 'Enter the email associated with your MyBADR account.')}
              </p>
              <input
                type="email"
                dir="ltr"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="name@domain.dz"
                className="w-full px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-body-md text-start"
              />
              <div className="flex justify-end gap-sm">
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(false)}
                  className="px-md py-sm min-h-[42px] rounded border border-outline font-label text-label-md"
                >
                  {tr('إلغاء', 'Annuler', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-lg py-sm min-h-[42px] rounded bg-primary text-white font-label text-label-md"
                >
                  {tr('إرسال رابط الاستعادة', 'Envoyer le lien', 'Send Reset Link')}
                </button>
              </div>
            </form>
          )}
        </Modal>
      </div>
    );
  }

  // ---------------- AUTHENTICATED STANDALONE MyBADR WORKSPACE ----------------
  const sidebarItems: { id: PortalView; icon: string; label: string; count?: number }[] = [
    { id: 'overview', icon: 'space_dashboard', label: tr('نظرة عامة', 'Aperçu', 'Overview') },
    { id: 'accounts', icon: 'account_balance_wallet', label: tr('الحسابات و RIB', 'Comptes & RIB', 'Accounts & RIB') },
    { id: 'transfers', icon: 'swap_horiz', label: tr('التحويلات والمستفيدون', 'Virements', 'Transfers') },
    { id: 'cards', icon: 'credit_card', label: tr('البطاقات البنكية', 'Mes cartes', 'Cards'), count: clientCards.length },
    { id: 'simulations', icon: 'calculate', label: tr('المحاكيات المحفوظة', 'Simulations', 'Simulations'), count: savedSimulations.length },
    { id: 'documents', icon: 'description', label: tr('الكشوف والوثائق', 'Relevés & Docs', 'Statements & Docs') },
    { id: 'messages', icon: 'support_agent', label: tr('مستشاري والطلبات', 'Conseiller', 'Advisor & Messages') },
    { id: 'settings', icon: 'shield_lock', label: tr('الأمان والملف الشخصي', 'Sécurité & Profil', 'Security & Profile') },
  ];

  const activeTitle = sidebarItems.find((i) => i.id === view)?.label ?? '';

  const SidebarContent = (
    <div className="h-full flex flex-col bg-primary-dark text-white">
      <div className="h-16 px-lg flex items-center justify-between border-b border-white/10 shrink-0">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-sm text-start"
        >
          <BadrLogo size={32} variant="reversed" />
          <div className="flex flex-col leading-tight">
            <span className="font-title text-title-md text-white">MyBADR</span>
            <span className="font-mono text-[10px] text-wheat-yellow/90" dir="ltr">
              {clientProfile.clientId}
            </span>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(false)}
          aria-label={tr('إغلاق القائمة', 'Fermer le menu', 'Close menu')}
          className="lg:hidden text-white/75 hover:text-white p-1"
        >
          <Icon name="close" className="text-[20px]" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-sm py-md flex flex-col gap-1">
        {sidebarItems.map((item) => {
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setView(item.id);
                setMobileSidebarOpen(false);
                setNotifOpen(false);
              }}
              className={`w-full px-md py-sm min-h-[42px] rounded flex items-center justify-between gap-sm text-start font-label text-label-md transition-colors ${
                active
                  ? 'bg-white/14 text-wheat-yellow'
                  : 'text-white/80 hover:bg-white/8 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-sm min-w-0">
                <Icon name={item.icon} className="text-[19px] shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.count !== undefined && (
                <span className="font-mono text-[11px] opacity-75 tabular-nums">{item.count}</span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-sm border-t border-white/10 flex flex-col gap-1 shrink-0">
        <div
          className="sm:hidden flex items-center gap-1 px-sm pb-xs"
          role="group"
          aria-label={tr('اختيار اللغة', 'Choix de langue', 'Language selector')}
        >
          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              aria-pressed={language === lang.code}
              className={`flex-1 py-1.5 rounded font-label text-label-sm transition-colors ${
                language === lang.code
                  ? 'bg-wheat-yellow text-on-wheat-yellow'
                  : 'bg-white/10 text-white/80 hover:text-white'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="w-full px-md py-sm min-h-[40px] rounded flex items-center gap-sm text-white/75 hover:bg-white/8 hover:text-white font-label text-label-sm transition-colors"
        >
          <Icon name="public" className="text-[18px]" />
          <span>{tr('الموقع الرسمي للبنك', 'Site officiel BADR', 'Official Website')}</span>
        </button>
        <button
          type="button"
          onClick={logoutClient}
          className="w-full px-md py-sm min-h-[40px] rounded flex items-center gap-sm text-white/75 hover:bg-white/8 hover:text-wheat-yellow font-label text-label-sm transition-colors"
        >
          <Icon name="logout" className="text-[18px]" />
          <span>{tr('تسجيل الخروج', 'Déconnexion', 'Sign Out')}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-surface-neutral text-on-surface overflow-x-clip">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-[262px] shrink-0 sticky top-0 h-[100dvh]">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-[268px] max-w-[82vw] h-[100dvh] shadow-xl">{SidebarContent}</div>
          <div
            className="flex-1 bg-black/45"
            onClick={() => setMobileSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Executive Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-surface border-b border-outline-variant px-md sm:px-xl flex items-center justify-between gap-md">
          <div className="flex items-center gap-sm min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label={tr('فتح القائمة', 'Ouvrir le menu', 'Open menu')}
              className="lg:hidden w-10 h-10 rounded border border-outline-variant flex items-center justify-center text-on-surface shrink-0"
            >
              <Icon name="menu" className="text-[20px]" />
            </button>
            <div className="flex flex-col leading-tight min-w-0">
              <span className="font-label text-[11px] text-on-surface-muted truncate">
                MyBADR / {activeTitle}
              </span>
              <span className="font-title text-title-md text-on-surface truncate">
                {activeTitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-sm shrink-0">
            <button
              type="button"
              onClick={() => setHideBalances((v) => !v)}
              aria-label={tr('إخفاء أو إظهار الأرصدة', 'Masquer les soldes', 'Toggle balance privacy')}
              className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center text-on-surface-muted hover:text-primary hover:border-primary transition-colors"
            >
              <Icon name={hideBalances ? 'visibility' : 'visibility_off'} className="text-[18px]" />
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                aria-label={tr('الإشعارات', 'Notifications', 'Notifications')}
                className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center text-on-surface-muted hover:text-primary hover:border-primary transition-colors"
              >
                <Icon name="notifications" className="text-[18px]" />
              </button>
              {notifOpen && (
                <div className="fixed sm:absolute inset-x-3 sm:inset-x-auto sm:end-0 top-[68px] sm:top-auto sm:mt-2 sm:w-80 bg-surface border border-outline-variant rounded-md shadow-lg z-40 overflow-hidden badr-reveal">
                  <div className="px-md py-sm border-b border-outline-variant flex items-center justify-between">
                    <span className="font-title text-label-md text-on-surface">
                      {tr('آخر الإشعارات', 'Notifications récentes', 'Recent Activity')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-on-surface-muted hover:text-on-surface text-sm"
                    >
                      ×
                    </button>
                  </div>
                  <div className="divide-y divide-outline-variant max-h-64 overflow-y-auto">
                    {clientTransactions.slice(0, 3).map((tx) => (
                      <div key={tx.id} className="px-md py-sm flex flex-col gap-0.5">
                        <span className="font-body text-body-sm text-on-surface">{tx.label}</span>
                        <span className="font-mono text-[11px] text-on-surface-muted tabular-nums" dir="ltr">
                          {tx.date} · {tx.amount >= 0 ? '+' : ''}
                          {formatDzd(tx.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-0.5 border border-outline-variant rounded p-0.5">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2 py-0.5 rounded-sm font-label text-[11px] transition-colors ${
                    language === lang.code ? 'bg-primary text-white' : 'text-on-surface-muted hover:text-primary'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setView('settings')}
              className="flex items-center gap-xs ps-xs pe-sm py-1 rounded hover:bg-surface-neutral transition-colors"
            >
              <span className="w-8 h-8 rounded bg-primary text-white font-label text-label-sm flex items-center justify-center shrink-0">
                {initials}
              </span>
              <span className="hidden md:inline font-label text-label-sm text-on-surface max-w-[130px] truncate">
                {clientProfile.fullName}
              </span>
            </button>
          </div>
        </header>

        {/* Active View Canvas */}
        <main className="flex-1 p-md sm:p-xl max-w-[1360px] w-full mx-auto badr-reveal">
          {/* ==================== VIEW: OVERVIEW ==================== */}
          {view === 'overview' && (
            <div className="flex flex-col gap-xl">
              {/* Top Welcome + Total Liquidity Strip */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch">
                <div className="lg:col-span-7 bg-primary text-white rounded-lg p-lg sm:p-xl flex flex-col justify-between gap-lg min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-sm sm:gap-md">
                    <div className="flex flex-col gap-xs min-w-0">
                      <span className="font-label text-label-sm text-white/75">
                        {tr('إجمالي الأرصدة المجمّعة (3 حسابات نشطة)', 'Solde consolidé (3 comptes actifs)', 'Consolidated Balance (3 Active Accounts)')}
                      </span>
                      <span className="font-display text-display-lg-mobile sm:text-display-lg text-wheat-yellow tabular-nums break-words" dir="ltr">
                        {formatDzd(totalBalance)}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-white/70 tabular-nums shrink-0" dir="ltr">
                      {tr('آخر دخول:', 'Dernier accès :', 'Last login:')} {clientSecurity.lastLogin}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-sm pt-sm border-t border-white/15">
                    <button
                      type="button"
                      onClick={() => {
                        setTransferTab('external');
                        setView('transfers');
                      }}
                      className="inline-flex items-center gap-xs px-md py-sm min-h-[40px] rounded bg-wheat-yellow text-on-wheat-yellow hover:bg-[#d8c15e] font-label text-label-md transition-colors"
                    >
                      <Icon name="swap_horiz" className="text-[18px]" />
                      <span>{tr('تحويل جديد', 'Nouveau virement', 'New Transfer')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRibModalAccount(clientAccounts[0] ?? null)}
                      className="inline-flex items-center gap-xs px-md py-sm min-h-[40px] rounded border border-white/35 text-white hover:bg-white/10 font-label text-label-md transition-colors"
                    >
                      <Icon name="badge" className="text-[18px]" />
                      <span>{tr('شهادة RIB', 'Mon RIB officiel', 'Official RIB')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('simulations')}
                      className="inline-flex items-center gap-xs px-md py-sm min-h-[40px] rounded border border-white/35 text-white hover:bg-white/10 font-label text-label-md transition-colors"
                    >
                      <Icon name="calculate" className="text-[18px]" />
                      <span>{tr('محاكاة تمويل', 'Simuler un crédit', 'Loan Simulator')}</span>
                    </button>
                  </div>
                </div>

                {/* Monthly Cashflow Summary */}
                <div className="lg:col-span-5 bg-surface border border-outline-variant rounded-lg p-lg sm:p-xl flex flex-col justify-between gap-md min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-title text-title-md text-on-surface">
                      {tr('التدفق المالي — ديسمبر 2026', 'Flux financiers — Décembre 2026', 'Cashflow — December 2026')}
                    </span>
                    <span className="font-label text-label-sm text-primary">
                      {cashflow.net >= 0 ? tr('فائض إيجابي', 'Positif', 'Surplus') : tr('عجز', 'Déficit', 'Deficit')}
                    </span>
                  </div>

                  <div className="flex flex-col gap-md">
                    <div className="flex flex-col gap-xs">
                      <div className="flex justify-between font-label text-label-sm">
                        <span className="text-on-surface-muted">{tr('الإيرادات والتحويلات الواردة', 'Entrées (crédits)', 'Inflows')}</span>
                        <span className="font-mono text-primary tabular-nums" dir="ltr">+{formatDzd(cashflow.inflows)}</span>
                      </div>
                      <div className="w-full h-2.5 rounded-sm bg-surface-neutral overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all duration-500"
                          style={{ width: `${Math.min(100, Math.round((cashflow.inflows / Math.max(1, cashflow.inflows + cashflow.outflows)) * 100))}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-xs">
                      <div className="flex justify-between font-label text-label-sm">
                        <span className="text-on-surface-muted">{tr('النفقات والسحوبات', 'Sorties (débits)', 'Outflows')}</span>
                        <span className="font-mono text-on-surface tabular-nums" dir="ltr">-{formatDzd(cashflow.outflows)}</span>
                      </div>
                      <div className="w-full h-2.5 rounded-sm bg-surface-neutral overflow-hidden">
                        <div
                          className="h-full bg-wheat-yellow transition-all duration-500"
                          style={{ width: `${Math.min(100, Math.round((cashflow.outflows / Math.max(1, cashflow.inflows + cashflow.outflows)) * 100))}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-sm border-t border-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-sm text-on-surface-muted">{tr('صافي الشهر', 'Solde net du mois', 'Net Cashflow')}</span>
                    <span className="font-mono text-title-md text-primary tabular-nums" dir="ltr">
                      {cashflow.net >= 0 ? '+' : ''}
                      {formatDzd(cashflow.net)}
                    </span>
                  </div>
                </div>
              </div>

              {/* 3 Account Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
                {clientAccounts.map((acc) => (
                  <div
                    key={acc.id}
                    className="bg-surface border border-outline-variant rounded-lg p-lg flex flex-col gap-md hover:border-primary transition-colors"
                  >
                    <div className="flex items-start justify-between gap-sm">
                      <div className="flex flex-col">
                        <span className="font-title text-title-md text-on-surface">{getAccountLabel(acc)}</span>
                        <span className="font-mono text-[11px] text-on-surface-muted tabular-nums" dir="ltr">
                          {acc.rib}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(acc.rib.replace(/\s+/g, ''), tr('تم نسخ RIB.', 'RIB copié.', 'RIB copied.'))}
                        aria-label={tr('نسخ RIB', 'Copier RIB', 'Copy RIB')}
                        className="text-on-surface-muted hover:text-primary"
                      >
                        <Icon name="content_copy" className="text-[17px]" />
                      </button>
                    </div>
                    <span className="font-display text-headline-lg text-on-surface tabular-nums" dir="ltr">
                      {formatDzd(acc.balance)}
                    </span>
                    <div className="flex items-center justify-between pt-sm border-t border-outline-variant">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAccountId(acc.id);
                          setView('accounts');
                        }}
                        className="font-label text-label-sm text-primary hover:underline"
                      >
                        {tr('عرض الكشف', 'Voir le relevé', 'View statement')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setRibModalAccount(acc)}
                        className="font-label text-label-sm text-on-surface-muted hover:text-primary"
                      >
                        RIB
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Operations Table + Card Meter */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
                <div className="lg:col-span-8 bg-surface border border-outline-variant rounded-lg overflow-hidden">
                  <div className="px-lg py-md border-b border-outline-variant flex items-center justify-between">
                    <h2 className="font-title text-title-lg text-on-surface">
                      {tr('آخر العمليات البنكية', 'Dernières opérations', 'Recent Transactions')}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setView('accounts')}
                      className="font-label text-label-sm text-primary hover:underline"
                    >
                      {tr('السجل الكامل', 'Tout afficher', 'Full ledger')}
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-start border-collapse min-w-[560px]">
                      <thead className="bg-surface-neutral border-b border-outline-variant font-label text-label-sm text-on-surface-muted">
                        <tr>
                          <th className="px-lg py-sm text-start">{tr('التاريخ', 'Date', 'Date')}</th>
                          <th className="px-lg py-sm text-start">{tr('العملية', 'Libellé', 'Description')}</th>
                          <th className="px-lg py-sm text-start">{tr('الحالة', 'Statut', 'Status')}</th>
                          <th className="px-lg py-sm text-end">{tr('المبلغ', 'Montant', 'Amount')}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant text-body-sm">
                        {clientTransactions.slice(0, 5).map((tx) => (
                          <tr key={tx.id} className="hover:bg-surface-tint transition-colors">
                            <td className="px-lg py-sm font-mono text-on-surface-muted tabular-nums whitespace-nowrap">{tx.date}</td>
                            <td className="px-lg py-sm">
                              <div className="font-medium text-on-surface">{tx.label}</div>
                              <div className="font-mono text-[11px] text-on-surface-muted tabular-nums">{tx.reference}</div>
                            </td>
                            <td className="px-lg py-sm whitespace-nowrap">
                              <span className={`font-label text-label-sm ${tx.status === 'pending' ? 'text-banking-blue' : 'text-primary'}`}>
                                {tx.status === 'pending' ? tr('قيد المعالجة', 'En cours', 'Pending') : tr('منفّذة', 'Comptabilisée', 'Settled')}
                              </span>
                            </td>
                            <td
                              dir="ltr"
                              className={`px-lg py-sm text-end font-mono font-medium tabular-nums whitespace-nowrap ${
                                tx.amount >= 0 ? 'text-primary' : 'text-on-surface'
                              }`}
                            >
                              {tx.amount >= 0 ? '+' : ''}
                              {formatDzd(tx.amount)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Primary Card Spending Snapshot */}
                {clientCards[0] && (
                  <div className="lg:col-span-4 bg-surface border border-outline-variant rounded-lg p-lg flex flex-col gap-md">
                    <div className="flex items-center justify-between">
                      <span className="font-title text-title-md text-on-surface">{tr('بطاقتي الرئيسية', 'Carte principale', 'Primary Card')}</span>
                      <button
                        type="button"
                        onClick={() => setView('cards')}
                        className="font-label text-label-sm text-primary hover:underline"
                      >
                        {tr('إدارة', 'Gérer', 'Manage')}
                      </button>
                    </div>
                    <div className={`rounded-md p-lg flex flex-col justify-between min-h-[146px] bg-primary-dark text-white ${clientCards[0].frozen ? 'opacity-60' : ''}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-sm text-wheat-yellow">{clientCards[0].brand}</span>
                        <span className="font-label text-[11px]">{clientCards[0].frozen ? tr('مجمّدة', 'Gelée', 'Frozen') : tr('مفعّلة', 'Active', 'Active')}</span>
                      </div>
                      <span className="font-mono text-title-md tracking-wider tabular-nums" dir="ltr">{clientCards[0].masked}</span>
                      <div className="flex justify-between font-mono text-[11px] opacity-80">
                        <span>{clientCards[0].holderName}</span>
                        <span>{clientCards[0].expiry}</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <div className="flex justify-between font-label text-label-sm">
                        <span className="text-on-surface-muted">{tr('الاستهلاك الشهري', 'Utilisé ce mois', 'Monthly spend')}</span>
                        <span className="font-mono text-on-surface tabular-nums" dir="ltr">
                          {formatDzd(clientCards[0].monthlySpend ?? 0)} / {formatDzd(clientCards[0].weeklyLimit)}
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-sm bg-surface-neutral overflow-hidden">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${Math.min(100, Math.round(((clientCards[0].monthlySpend ?? 0) / Math.max(1, clientCards[0].weeklyLimit)) * 100))}%` }}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleClientCardSetting(clientCards[0].id, 'frozen')}
                      className={`w-full py-sm min-h-[40px] rounded font-label text-label-sm border transition-colors ${
                        clientCards[0].frozen
                          ? 'bg-primary text-white border-primary'
                          : 'bg-surface border-outline text-on-surface hover:border-error hover:text-error'
                      }`}
                    >
                      {clientCards[0].frozen ? tr('إعادة تفعيل البطاقة', 'Débloquer la carte', 'Unfreeze Card') : tr('تجميد مؤقت للبطاقة', 'Geler temporairement', 'Freeze Card')}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== VIEW: ACCOUNTS & RIB ==================== */}
          {view === 'accounts' && (
            <div className="flex flex-col gap-xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
                {clientAccounts.map((acc) => {
                  const active = selectedAccountId === acc.id;
                  return (
                    <div
                      key={acc.id}
                      onClick={() => setSelectedAccountId(active ? 'all' : acc.id)}
                      className={`cursor-pointer rounded-lg p-lg border flex flex-col gap-sm transition-colors ${
                        active ? 'bg-primary-container border-primary' : 'bg-surface border-outline-variant hover:border-primary'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span className="font-title text-title-md text-on-surface">{getAccountLabel(acc)}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setRibModalAccount(acc);
                          }}
                          className="font-label text-label-sm text-primary hover:underline"
                        >
                          {tr('شهادة RIB', 'RIB', 'RIB')}
                        </button>
                      </div>
                      <span className="font-display text-headline-lg text-primary tabular-nums" dir="ltr">
                        {formatDzd(acc.balance)}
                      </span>
                      <span className="font-mono text-[11px] text-on-surface-muted tabular-nums" dir="ltr">
                        {acc.rib}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="bg-surface border border-outline-variant rounded-lg overflow-hidden">
                <div className="p-lg border-b border-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-md">
                  <div className="flex flex-wrap items-center gap-sm">
                    <select
                      value={selectedAccountId}
                      onChange={(e) => setSelectedAccountId(e.target.value)}
                      className="px-md py-1.5 min-h-[40px] rounded border border-outline bg-surface text-body-sm"
                    >
                      <option value="all">{tr('كل الحسابات', 'Tous les comptes', 'All accounts')}</option>
                      {clientAccounts.map((acc) => (
                        <option key={acc.id} value={acc.id}>{getAccountLabel(acc)}</option>
                      ))}
                    </select>
                    <select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="px-md py-1.5 min-h-[40px] rounded border border-outline bg-surface text-body-sm"
                    >
                      <option value="all">{tr('كل التصنيفات', 'Toutes catégories', 'All categories')}</option>
                      <option value="income">{categoryLabel('income')}</option>
                      <option value="transfer">{categoryLabel('transfer')}</option>
                      <option value="card">{categoryLabel('card')}</option>
                      <option value="bill">{categoryLabel('bill')}</option>
                      <option value="agri">{categoryLabel('agri')}</option>
                    </select>
                    <input
                      type="search"
                      value={txSearch}
                      onChange={(e) => setTxSearch(e.target.value)}
                      placeholder={tr('بحث بالمرجع أو البيان...', 'Rechercher libellé ou réf...', 'Search description or ref...')}
                      className="px-md py-1.5 min-h-[40px] w-full sm:w-60 rounded border border-outline bg-surface text-body-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center justify-center gap-xs px-md py-sm min-h-[40px] rounded border border-primary/40 text-primary hover:bg-primary-container font-label text-label-sm transition-colors whitespace-nowrap"
                  >
                    <Icon name="download" className="text-[17px]" />
                    <span>{tr('تصدير كشف CSV', 'Exporter CSV', 'Export CSV')}</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-start border-collapse min-w-[720px]">
                    <thead className="bg-surface-neutral border-b border-outline-variant font-label text-label-sm text-on-surface-muted">
                      <tr>
                        <th className="px-lg py-sm text-start">{tr('التاريخ', 'Date', 'Date')}</th>
                        <th className="px-lg py-sm text-start">{tr('المرجع', 'Référence', 'Reference')}</th>
                        <th className="px-lg py-sm text-start">{tr('البيان والطرف المقابل', 'Libellé / Contrepartie', 'Description / Party')}</th>
                        <th className="px-lg py-sm text-start">{tr('التصنيف', 'Type', 'Type')}</th>
                        <th className="px-lg py-sm text-start">{tr('الحالة', 'Statut', 'Status')}</th>
                        <th className="px-lg py-sm text-end">{tr('المبلغ', 'Montant', 'Amount')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant text-body-sm">
                      {filteredTx.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="p-xl text-center text-on-surface-muted">
                            {tr('لا توجد عمليات مطابقة لمعايير البحث.', 'Aucune opération trouvée.', 'No matching transactions.')}
                          </td>
                        </tr>
                      ) : (
                        filteredTx.map((tx) => (
                          <tr key={tx.id} className="hover:bg-surface-tint transition-colors">
                            <td className="px-lg py-sm font-mono text-on-surface-muted tabular-nums whitespace-nowrap">{tx.date}</td>
                            <td className="px-lg py-sm font-mono text-[12px] text-on-surface-muted tabular-nums whitespace-nowrap" dir="ltr">{tx.reference}</td>
                            <td className="px-lg py-sm">
                              <div className="font-medium text-on-surface">{tx.label}</div>
                              {tx.counterparty && <div className="text-[12px] text-on-surface-muted">{tx.counterparty}</div>}
                            </td>
                            <td className="px-lg py-sm text-on-surface-muted">{categoryLabel(tx.category)}</td>
                            <td className="px-lg py-sm">
                              <span className={`font-label text-label-sm ${tx.status === 'pending' ? 'text-banking-blue' : 'text-primary'}`}>
                                {tx.status === 'pending' ? tr('قيد المعالجة', 'En cours', 'Pending') : tr('منفّذة', 'Settled', 'Settled')}
                              </span>
                            </td>
                            <td dir="ltr" className={`px-lg py-sm text-end font-mono font-medium tabular-nums whitespace-nowrap ${tx.amount >= 0 ? 'text-primary' : 'text-on-surface'}`}>
                              {tx.amount >= 0 ? '+' : ''}
                              {formatDzd(tx.amount)}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== VIEW: TRANSFERS & BENEFICIARIES ==================== */}
          {view === 'transfers' && (
            <div className="flex flex-col gap-xl">
              <div className="flex items-center gap-lg border-b border-outline-variant overflow-x-auto">
                {(
                  [
                    ['internal', tr('بين حساباتي', 'Entre mes comptes', 'Internal Transfer')],
                    ['external', tr('إلى مستفيد مسجّل', 'Vers un bénéficiaire', 'External Transfer')],
                    ['beneficiaries', tr(`المستفيدون (${clientBeneficiaries.length})`, `Bénéficiaires (${clientBeneficiaries.length})`, `Beneficiaries (${clientBeneficiaries.length})`)],
                  ] as [TransferTab, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setTransferTab(id);
                      setConfirmStep(false);
                      setTransferError('');
                    }}
                    className={`pb-sm border-b-2 font-label text-label-md whitespace-nowrap transition-colors ${
                      transferTab === id ? 'border-primary text-primary' : 'border-transparent text-on-surface-muted hover:text-primary'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {transferTab === 'beneficiaries' ? (
                <div className="flex flex-col gap-lg">
                  <div className="flex items-center justify-between">
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {tr('دليل المستفيدين المعتمدين', 'Bénéficiaires enregistrés', 'Saved Beneficiaries')}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setAddBenOpen(true)}
                      className="inline-flex items-center gap-xs px-md py-sm min-h-[42px] rounded bg-primary text-white hover:bg-primary-dark font-label text-label-md transition-colors"
                    >
                      <Icon name="person_add" className="text-[18px]" />
                      <span>{tr('إضافة مستفيد', 'Ajouter', 'Add Beneficiary')}</span>
                    </button>
                  </div>
                  <div className="bg-surface border border-outline-variant rounded-lg overflow-hidden">
                    <table className="w-full text-start border-collapse min-w-[600px]">
                      <thead className="bg-surface-neutral border-b border-outline-variant font-label text-label-sm text-on-surface-muted">
                        <tr>
                          <th className="px-lg py-sm text-start">{tr('المستفيد', 'Nom', 'Beneficiary')}</th>
                          <th className="px-lg py-sm text-start">{tr('البنك', 'Banque', 'Bank')}</th>
                          <th className="px-lg py-sm text-start">RIB</th>
                          <th className="px-lg py-sm text-end">{tr('إجراء', 'Actions', 'Action')}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant text-body-sm">
                        {clientBeneficiaries.map((ben) => (
                          <tr key={ben.id} className="hover:bg-surface-tint">
                            <td className="px-lg py-md">
                              <div className="font-medium text-on-surface">{ben.name}</div>
                              <div className="text-[12px] text-on-surface-muted">{ben.alias}</div>
                            </td>
                            <td className="px-lg py-md text-on-surface-muted">{ben.bankName}</td>
                            <td className="px-lg py-md font-mono text-[12px] tabular-nums" dir="ltr">{ben.rib}</td>
                            <td className="px-lg py-md text-end whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => {
                                  setToBenId(ben.id);
                                  setTransferTab('external');
                                }}
                                className="font-label text-label-sm text-primary hover:underline me-md"
                              >
                                {tr('تحويل', 'Virer', 'Send')}
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteBeneficiary(ben.id)}
                                className="font-label text-label-sm text-on-surface-muted hover:text-error"
                              >
                                {tr('حذف', 'Supprimer', 'Remove')}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="max-w-2xl bg-surface border border-outline-variant rounded-lg p-md sm:p-xl flex flex-col gap-lg">
                  {confirmStep ? (
                    <div className="flex flex-col gap-lg">
                      <h2 className="font-headline text-headline-md text-on-surface">
                        {tr('مراجعة وتأكيد أمر التحويل', 'Confirmer votre virement', 'Review & Confirm Transfer')}
                      </h2>
                      <div className="divide-y divide-outline-variant border border-outline-variant rounded-md bg-surface-ivory">
                        <div className="p-md flex justify-between text-body-md">
                          <span className="text-on-surface-muted">{tr('من حساب', 'Compte source', 'From')}</span>
                          <span className="font-medium">{getAccountById(fromAcc) ? getAccountLabel(getAccountById(fromAcc)!) : ''}</span>
                        </div>
                        <div className="p-md flex justify-between text-body-md">
                          <span className="text-on-surface-muted">{tr('إلى', 'Destinataire', 'To')}</span>
                          <span className="font-medium">
                            {transferTab === 'internal'
                              ? getAccountById(toAcc)
                                ? getAccountLabel(getAccountById(toAcc)!)
                                : ''
                              : clientBeneficiaries.find((b) => b.id === toBenId)?.name}
                          </span>
                        </div>
                        <div className="p-md flex justify-between text-body-md">
                          <span className="text-on-surface-muted">{tr('المبلغ', 'Montant', 'Amount')}</span>
                          <span className="font-mono text-title-md text-primary tabular-nums" dir="ltr">
                            {formatDzd(Number(transferAmount), true)}
                          </span>
                        </div>
                        <div className="p-md flex justify-between text-body-md">
                          <span className="text-on-surface-muted">{tr('البيان', 'Motif', 'Reference')}</span>
                          <span>{transferLabel.trim() || '—'}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-end gap-sm">
                        <button
                          type="button"
                          onClick={() => setConfirmStep(false)}
                          className="px-lg py-sm min-h-[44px] rounded border border-outline font-label text-label-md"
                        >
                          {tr('تعديل', 'Modifier', 'Back')}
                        </button>
                        <button
                          type="button"
                          onClick={handleConfirmTransfer}
                          className="px-xl py-sm min-h-[44px] rounded bg-primary text-white hover:bg-primary-dark font-label text-label-md transition-colors"
                        >
                          {tr('تأكيد وتنفيذ التحويل', 'Confirmer l’ordre', 'Confirm Transfer')}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handlePrepareTransfer} className="flex flex-col gap-md">
                      <label className="flex flex-col gap-xs">
                        <span className="font-label text-label-sm text-on-surface">{tr('الحساب المرسل', 'Compte à débiter', 'From Account')}</span>
                        <select
                          value={fromAcc}
                          onChange={(e) => setFromAcc(e.target.value)}
                          className="w-full px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-body-md"
                        >
                          {clientAccounts.map((acc) => (
                            <option key={acc.id} value={acc.id}>
                              {getAccountLabel(acc)} — {formatDzd(acc.balance, true)}
                            </option>
                          ))}
                        </select>
                      </label>

                      {transferTab === 'internal' ? (
                        <label className="flex flex-col gap-xs">
                          <span className="font-label text-label-sm text-on-surface">{tr('الحساب المستلم', 'Compte à créditer', 'To Account')}</span>
                          <select
                            value={toAcc}
                            onChange={(e) => setToAcc(e.target.value)}
                            className="w-full px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-body-md"
                          >
                            {clientAccounts.map((acc) => (
                              <option key={acc.id} value={acc.id}>
                                {getAccountLabel(acc)} — {formatDzd(acc.balance, true)}
                              </option>
                            ))}
                          </select>
                        </label>
                      ) : (
                        <div className="flex flex-col gap-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-label text-label-sm text-on-surface">{tr('المستفيد', 'Bénéficiaire', 'Beneficiary')}</span>
                            <button
                              type="button"
                              onClick={() => setAddBenOpen(true)}
                              className="font-label text-label-sm text-primary hover:underline"
                            >
                              + {tr('مستفيد جديد', 'Nouveau bénéficiaire', 'Add new')}
                            </button>
                          </div>
                          <select
                            value={toBenId}
                            onChange={(e) => setToBenId(e.target.value)}
                            className="w-full px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-body-md"
                          >
                            {clientBeneficiaries.map((b) => (
                              <option key={b.id} value={b.id}>
                                {b.name} — {b.bankName.split('—')[0].trim()} ({b.rib.slice(-4)})
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      <label className="flex flex-col gap-xs">
                        <span className="font-label text-label-sm text-on-surface">{tr('المبلغ (دج)', 'Montant (DA)', 'Amount (DA)')}</span>
                        <input
                          type="number"
                          min={100}
                          step={500}
                          dir="ltr"
                          value={transferAmount}
                          onChange={(e) => setTransferAmount(e.target.value)}
                          placeholder="25000"
                          className="w-full px-md py-sm min-h-[44px] rounded border border-outline bg-surface font-mono text-body-md text-start tabular-nums"
                        />
                      </label>

                      <label className="flex flex-col gap-xs">
                        <span className="font-label text-label-sm text-on-surface">{tr('بيان العملية (اختياري)', 'Motif (optionnel)', 'Reference Note')}</span>
                        <input
                          type="text"
                          value={transferLabel}
                          onChange={(e) => setTransferLabel(e.target.value)}
                          placeholder={tr('تسوية فاتورة / ادخار...', 'Règlement facture...', 'Invoice / savings...')}
                          className="w-full px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-body-md"
                        />
                      </label>

                      {transferError && <p role="alert" className="font-label text-label-sm text-error">{transferError}</p>}

                      <button
                        type="submit"
                        className="w-full mt-xs py-sm min-h-[46px] rounded bg-primary text-white hover:bg-primary-dark font-label text-label-lg transition-colors"
                      >
                        {tr('مراجعة التحويل', 'Continuer vers la confirmation', 'Continue to Review')}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ==================== VIEW: CARDS ==================== */}
          {view === 'cards' && (
            <div className="flex flex-col gap-xl">
              <div className="flex flex-wrap items-center justify-between gap-md">
                <p className="font-body text-body-md text-on-surface-muted">
                  {tr('تحكم كامل في بطاقات الدفع البيبنكية والسقوف الأسبوعية.', 'Gérez vos cartes CIB, vos plafonds et options de sécurité en temps réel.', 'Manage your CIB cards, spending limits, and security controls.')}
                </p>
                <button
                  type="button"
                  onClick={() => setCardLimitRequestOpen(true)}
                  className="inline-flex items-center gap-xs px-md py-sm min-h-[42px] rounded border border-primary/40 text-primary hover:bg-primary-container font-label text-label-md transition-colors"
                >
                  <Icon name="add_card" className="text-[18px]" />
                  <span>{tr('طلب بطاقة / رفع سقف', 'Demander une carte / plafond', 'Request Card or Limit')}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-xl">
                {clientCards.map((card, idx) => {
                  const revealed = revealedCardId === card.id;
                  const pct = Math.min(100, Math.round(((card.monthlySpend ?? 0) / Math.max(1, card.weeklyLimit)) * 100));
                  return (
                    <article key={card.id} className="bg-surface border border-outline-variant rounded-lg p-md sm:p-xl flex flex-col gap-lg min-w-0">
                      {/* Realistic Bank Card */}
                      <div
                        className={`rounded-lg p-lg sm:p-xl flex flex-col justify-between min-h-[188px] sm:min-h-[204px] transition-opacity ${
                          card.frozen ? 'opacity-60' : 'opacity-100'
                        } ${idx === 0 ? 'bg-primary-dark text-white' : 'bg-[#172838] text-white'}`}
                      >
                        <div className="flex items-center justify-between gap-sm">
                          <div className="flex items-center gap-xs min-w-0">
                            <BadrLogo size={26} variant="reversed" />
                            <span className="font-title text-title-md tracking-wide truncate">{card.brand}</span>
                          </div>
                          <span className="font-label text-label-sm text-wheat-yellow shrink-0">
                            {card.frozen ? tr('مجمّدة', 'Gelée', 'Frozen') : tr('مفعّلة', 'Active', 'Active')}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-sm">
                          <svg width="38" height="28" viewBox="0 0 38 28" aria-hidden="true">
                            <rect x="1" y="1" width="36" height="26" rx="5" fill="#C9B14E" fillOpacity="0.9" />
                            <path d="M1 10H37M1 18H37M13 1V27M25 1V27" stroke="#705F17" strokeWidth="1" />
                          </svg>
                          <button
                            type="button"
                            onClick={() => setRevealedCardId(revealed ? null : card.id)}
                            className="inline-flex items-center gap-xs font-label text-label-sm text-white/80 hover:text-wheat-yellow whitespace-nowrap"
                          >
                            <Icon name={revealed ? 'visibility_off' : 'visibility'} className="text-[16px]" />
                            <span>{revealed ? tr('إخفاء', 'Masquer', 'Hide') : tr('إظهار الرقم', 'Afficher', 'Reveal')}</span>
                          </button>
                        </div>

                        <span className="font-mono text-base sm:text-headline-md tracking-[0.08em] sm:tracking-widest tabular-nums whitespace-nowrap" dir="ltr">
                          {revealed ? (idx === 0 ? '6280 5412 9083 8821' : '6280 7701 4412 3390') : card.masked}
                        </span>

                        <div className="flex items-center justify-between gap-sm font-mono text-[11px] sm:text-[12px] text-white/80">
                          <span className="truncate">{card.holderName}</span>
                          <span className="shrink-0 whitespace-nowrap">EXP {card.expiry}</span>
                        </div>
                      </div>

                      {/* Interactive Weekly Limit Slider */}
                      <div className="flex flex-col gap-xs pt-xs">
                        <div className="flex justify-between font-label text-label-sm">
                          <span className="text-on-surface-muted">{tr('السقف الأسبوعي للسحب والدفع', 'Plafond hebdomadaire', 'Weekly Limit')}</span>
                          <span className="font-mono text-primary tabular-nums" dir="ltr">{formatDzd(card.weeklyLimit, true)}</span>
                        </div>
                        <input
                          type="range"
                          min={20000}
                          max={idx === 0 ? 200000 : 400000}
                          step={10000}
                          value={card.weeklyLimit}
                          onChange={(e) => updateClientCardLimit(card.id, Number(e.target.value))}
                          className="w-full"
                        />
                        <div className="flex justify-between font-label text-[11px] text-on-surface-muted tabular-nums">
                          <span>{tr('المستخدم هذا الشهر:', 'Consommé ce mois :', 'Used this month:')} {formatDzd(card.monthlySpend ?? 0)} ({pct}%)</span>
                          <span>CIB Network</span>
                        </div>
                      </div>

                      {/* Security Controls */}
                      <div className="divide-y divide-outline-variant">
                        {(
                          [
                            ['frozen', 'lock', tr('تجميد البطاقة مؤقتاً', 'Geler temporairement', 'Freeze Card')],
                            ['onlineEnabled', 'language', tr('الدفع عبر الإنترنت (E-Paiement)', 'Paiement en ligne', 'Online E-Paiement')],
                            ['contactlessEnabled', 'contactless', tr('الدفع اللاتلامسي (NFC)', 'Sans contact (NFC)', 'Contactless NFC')],
                            ['internationalEnabled', 'flight', tr('العمليات الدولية / السفر', 'Paiements internationaux', 'Travel & International')],
                            ['smsAlerts', 'sms', tr('تنبيهات SMS الفورية', 'Alertes SMS', 'Instant SMS Alerts')],
                          ] as const
                        ).map(([field, icon, label]) => {
                          const checked = Boolean(card[field]);
                          return (
                            <div key={field} className="py-sm flex items-center justify-between gap-md">
                              <span className="flex items-center gap-sm font-body text-body-md text-on-surface">
                                <Icon name={icon} className="text-primary text-[19px]" />
                                {label}
                              </span>
                              <button
                                type="button"
                                role="switch"
                                aria-checked={checked}
                                aria-label={label}
                                onClick={() => toggleClientCardSetting(card.id, field)}
                                className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center shrink-0 ${
                                  checked
                                    ? field === 'frozen'
                                      ? 'bg-error justify-end'
                                      : 'bg-primary justify-end'
                                    : 'bg-outline-variant justify-start'
                                }`}
                              >
                                <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==================== VIEW: SAVED SIMULATIONS ==================== */}
          {view === 'simulations' && (
            <div className="flex flex-col gap-lg">
              <div className="flex flex-wrap items-center justify-between gap-md">
                <p className="font-body text-body-md text-on-surface-muted">
                  {tr('جميع المحاكيات المالية المحفوظة من حاسبات BADR.', 'Toutes vos simulations enregistrées.', 'All saved financing and savings simulations.')}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('simulations')}
                  className="inline-flex items-center gap-xs px-lg py-sm min-h-[42px] rounded bg-primary text-white hover:bg-primary-dark font-label text-label-md transition-colors"
                >
                  <Icon name="calculate" className="text-[18px]" />
                  <span>{tr('محاكاة جديدة', 'Nouvelle simulation', 'New Simulation')}</span>
                </button>
              </div>
              {savedSimulations.length === 0 ? (
                <div className="bg-surface border border-outline-variant rounded-lg p-2xl text-center">
                  <p className="font-body text-body-md text-on-surface-muted">{tr('لا توجد محاكيات محفوظة حالياً.', 'Aucune simulation enregistrée.', 'No saved simulations yet.')}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
                  {savedSimulations.map((sim) => (
                    <article key={sim.id} className="bg-surface border border-outline-variant rounded-lg p-md sm:p-xl flex flex-col gap-md">
                      <div className="flex items-start justify-between gap-md">
                        <div className="min-w-0">
                          <span className="font-label text-label-sm text-primary tabular-nums">{simKindLabel(sim.kind)} · {sim.createdAt}</span>
                          <h3 className="font-title text-title-lg text-on-surface">{sim.title}</h3>
                          <span className="font-label text-label-sm text-on-surface-muted">{sim.meta}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteSim(sim)}
                          className="text-on-surface-muted hover:text-error p-1 shrink-0"
                          aria-label={tr('حذف المحاكاة', 'Supprimer', 'Delete')}
                        >
                          <Icon name="delete" className="text-[19px]" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm sm:gap-md py-md border-y border-outline-variant font-mono text-mono-md tabular-nums" dir="ltr">
                        <div>
                          <div className="font-label text-[11px] text-on-surface-muted">{tr('المبلغ', 'Capital', 'Principal')}</div>
                          <div>{formatDzd(sim.amount, true)}</div>
                        </div>
                        <div>
                          <div className="font-label text-[11px] text-on-surface-muted">{sim.kind === 'savings' ? tr('النهائي', 'Final', 'Final') : tr('الشهري', 'Mensuel', 'Monthly')}</div>
                          <div className="text-primary">{formatDzd(sim.kind === 'savings' ? sim.totalValue : sim.monthlyValue, true)}</div>
                        </div>
                        <div>
                          <div className="font-label text-[11px] text-on-surface-muted">{sim.kind === 'savings' ? tr('الأرباح', 'Gains', 'Gains') : tr('الفوائد', 'Intérêts', 'Interest')}</div>
                          <div className="text-banking-blue">{formatDzd(sim.interestOrGain, true)}</div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-sm">
                        <button
                          type="button"
                          onClick={() => navigate('simulations', { simulationKind: sim.kind })}
                          className="px-md py-xs min-h-[38px] rounded border border-primary/40 text-primary font-label text-label-sm hover:bg-primary-container"
                        >
                          {tr('إعادة فتح', 'Rouvrir', 'Re-open')}
                        </button>
                        <button
                          type="button"
                          onClick={() => downloadFile(`BADR-Sim-${sim.id}.txt`, `${sim.title}\n${sim.meta}\nAmount: ${sim.amount} DA\nTotal: ${sim.totalValue} DA`)}
                          className="px-md py-xs min-h-[38px] rounded border border-outline font-label text-label-sm hover:border-primary"
                        >
                          {tr('تحميل', 'Télécharger', 'Download')}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMsgCategory('تمويل فلاحي واستثمار ريفي');
                            setMsgBody(tr(`أرغب في دراسة المحاكاة: ${sim.title} (${sim.meta})`, `Je souhaite étudier la simulation : ${sim.title} (${sim.meta})`, `Requesting review of simulation: ${sim.title} (${sim.meta})`));
                            setView('messages');
                          }}
                          className="px-md py-xs min-h-[38px] rounded border border-outline font-label text-label-sm hover:border-primary"
                        >
                          {tr('إرسال للمستشار', 'Transmettre au conseiller', 'Send to Advisor')}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==================== VIEW: DOCUMENTS & STATEMENTS ==================== */}
          {view === 'documents' && (
            <div className="bg-surface border border-outline-variant rounded-lg overflow-hidden">
              <div className="px-lg py-md border-b border-outline-variant">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {tr('الكشوف البنكية والوثائق الرسمية', 'Relevés électroniques & attestations', 'e-Statements & Official Documents')}
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-start border-collapse min-w-[640px]">
                  <thead className="bg-surface-neutral border-b border-outline-variant font-label text-label-sm text-on-surface-muted">
                    <tr>
                      <th className="px-lg py-sm text-start">{tr('الوثيقة', 'Document', 'Document')}</th>
                      <th className="px-lg py-sm text-start">{tr('النوع', 'Type', 'Type')}</th>
                      <th className="px-lg py-sm text-start">{tr('التاريخ', 'Date', 'Date')}</th>
                      <th className="px-lg py-sm text-start">{tr('الحجم', 'Taille', 'Size')}</th>
                      <th className="px-lg py-sm text-end">{tr('إجراء', 'Actions', 'Action')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant text-body-sm">
                    {documents.map((doc) => {
                      const title = language === 'fr' ? doc.titleFr : language === 'en' ? doc.titleEn : doc.titleAr;
                      const type = language === 'fr' ? doc.typeFr : language === 'en' ? doc.typeEn : doc.typeAr;
                      return (
                        <tr key={doc.id} className="hover:bg-surface-tint">
                          <td className="px-lg py-md font-medium text-on-surface">
                            <div className="flex items-center gap-sm">
                              <Icon name="description" className="text-primary text-[19px] shrink-0" />
                              <span>{title}</span>
                            </div>
                          </td>
                          <td className="px-lg py-md text-on-surface-muted">{type}</td>
                          <td className="px-lg py-md font-mono text-on-surface-muted tabular-nums">{doc.date}</td>
                          <td className="px-lg py-md font-mono text-on-surface-muted tabular-nums" dir="ltr">{doc.size}</td>
                          <td className="px-lg py-md text-end whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setPreviewDoc(doc)}
                              className="font-label text-label-sm text-primary hover:underline me-md"
                            >
                              {tr('معاينة', 'Aperçu', 'Preview')}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                downloadFile(`BADR-${doc.id}.txt`, doc.body);
                                showToast(tr('تم تحميل الوثيقة.', 'Document téléchargé.', 'Document downloaded.'));
                              }}
                              className="font-label text-label-sm text-on-surface hover:text-primary"
                            >
                              {tr('تحميل', 'Télécharger', 'Download')}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ==================== VIEW: ADVISOR & MESSAGES ==================== */}
          {view === 'messages' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
              <div className="lg:col-span-5 flex flex-col gap-lg">
                <div className="bg-surface border border-outline-variant rounded-lg p-lg sm:p-xl flex flex-col gap-sm">
                  <span className="font-label text-label-sm text-primary">{tr('مستشارك المعتمد', 'Votre conseiller dédié', 'Your Dedicated Advisor')}</span>
                  <h2 className="font-title text-title-lg text-on-surface">{tr('أ. كريم بن عيسى', 'M. Karim Benaïssa', 'Karim Benaïssa')}</h2>
                  <p className="font-body text-body-sm text-on-surface-muted">{clientProfile.branchName}</p>
                  <div className="pt-sm border-t border-outline-variant flex flex-col gap-xs font-mono text-[12px] text-on-surface-muted" dir="ltr">
                    <span>+213 (0) 45 40 92 74</span>
                    <span>Sun–Thu · 08:30 – 16:00</span>
                  </div>
                </div>

                <form onSubmit={handleSendMessage} className="bg-surface border border-outline-variant rounded-lg p-lg sm:p-xl flex flex-col gap-md">
                  <div className="flex items-center gap-md border-b border-outline-variant pb-sm">
                    <button
                      type="button"
                      onClick={() => setMsgMode('message')}
                      className={`font-label text-label-md pb-1 border-b-2 ${msgMode === 'message' ? 'border-primary text-primary' : 'border-transparent text-on-surface-muted'}`}
                    >
                      {tr('رسالة جديدة', 'Nouveau message', 'Message')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMsgMode('appointment')}
                      className={`font-label text-label-md pb-1 border-b-2 ${msgMode === 'appointment' ? 'border-primary text-primary' : 'border-transparent text-on-surface-muted'}`}
                    >
                      {tr('حجز موعد', 'Rendez-vous', 'Book Appointment')}
                    </button>
                  </div>

                  {msgMode === 'appointment' ? (
                    <div className="grid grid-cols-2 gap-sm">
                      <label className="flex flex-col gap-xs">
                        <span className="font-label text-label-sm">{tr('التاريخ', 'Date', 'Date')}</span>
                        <input type="date" value={apptDate} onChange={(e) => setApptDate(e.target.value)} className="px-sm py-sm rounded border border-outline bg-surface text-body-sm" />
                      </label>
                      <label className="flex flex-col gap-xs">
                        <span className="font-label text-label-sm">{tr('الوقت', 'Heure', 'Time')}</span>
                        <select value={apptTime} onChange={(e) => setApptTime(e.target.value)} className="px-sm py-sm rounded border border-outline bg-surface text-body-sm">
                          <option>09:00</option>
                          <option>10:00</option>
                          <option>11:30</option>
                          <option>14:00</option>
                          <option>15:00</option>
                        </select>
                      </label>
                    </div>
                  ) : (
                    <label className="flex flex-col gap-xs">
                      <span className="font-label text-label-sm">{tr('الموضوع', 'Objet', 'Category')}</span>
                      <select value={msgCategory} onChange={(e) => setMsgCategory(e.target.value)} className="px-md py-sm rounded border border-outline bg-surface text-body-sm">
                        <option value="استفسار عام">{tr('استفسار عام', 'Demande générale', 'General Enquiry')}</option>
                        <option value="تمويل فلاحي واستثمار ريفي">{tr('تمويل فلاحي واستثمار ريفي', 'Financement agricole', 'Agricultural Financing')}</option>
                        <option value="دعم البطاقات والخدمات الرقمية">{tr('دعم البطاقات والخدمات الرقمية', 'Cartes & digital', 'Cards & Digital')}</option>
                      </select>
                    </label>
                  )}

                  <textarea
                    rows={4}
                    value={msgBody}
                    onChange={(e) => setMsgBody(e.target.value)}
                    placeholder={tr('اكتب رسالتك هنا...', 'Écrivez votre message...', 'Write your message...')}
                    className="w-full p-md rounded border border-outline bg-surface text-body-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-sm min-h-[44px] rounded bg-primary text-white hover:bg-primary-dark font-label text-label-md transition-colors"
                  >
                    {msgMode === 'appointment' ? tr('تأكيد طلب الموعد', 'Demander le rendez-vous', 'Request Appointment') : tr('إرسال الرسالة', 'Envoyer', 'Send Message')}
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-lg overflow-hidden">
                <div className="px-lg py-md border-b border-outline-variant">
                  <h2 className="font-headline text-headline-md text-on-surface">{tr('المراسلات والطلبات السابقة', 'Historique des échanges', 'Request History')}</h2>
                </div>
                {myEnquiries.length === 0 ? (
                  <p className="p-xl text-center text-on-surface-muted font-body text-body-md">
                    {tr('لا توجد مراسلات مسجلة بعد.', 'Aucun message enregistré.', 'No messages yet.')}
                  </p>
                ) : (
                  <div className="divide-y divide-outline-variant">
                    {myEnquiries.map((enq) => (
                      <div key={enq.id} className="p-lg flex flex-col gap-xs">
                        <div className="flex items-center justify-between gap-sm">
                          <span className="font-title text-title-md text-on-surface">{enq.category}</span>
                          <span className={`font-label text-label-sm ${enq.status === 'reviewed' ? 'text-primary' : 'text-banking-blue'}`}>
                            {enq.status === 'reviewed' ? tr('تمت المعالجة', 'Traitée', 'Reviewed') : tr('قيد الدراسة', 'En cours', 'Pending')}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-on-surface-muted">{enq.message}</p>
                        <span className="font-mono text-[11px] text-on-surface-muted tabular-nums">{enq.createdAt}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== VIEW: SECURITY & PROFILE ==================== */}
          {view === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
              <form onSubmit={handleSaveProfile} className="lg:col-span-6 bg-surface border border-outline-variant rounded-lg p-lg sm:p-xl flex flex-col gap-md">
                <h2 className="font-headline text-headline-md text-on-surface pb-sm border-b border-outline-variant">
                  {tr('معلومات الحساب والوكالة', 'Informations personnelles', 'Profile & Branch')}
                </h2>
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm">{tr('الاسم الكامل', 'Nom complet', 'Full Name')}</span>
                  <input type="text" value={profName} onChange={(e) => setProfName(e.target.value)} className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-body-md" />
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-sm">{tr('البريد الإلكتروني', 'E-mail', 'Email')}</span>
                    <input type="email" dir="ltr" value={profEmail} onChange={(e) => setProfEmail(e.target.value)} className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-body-md text-start" />
                  </label>
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-sm">{tr('رقم الهاتف', 'Téléphone', 'Phone')}</span>
                    <input type="tel" dir="ltr" value={profPhone} onChange={(e) => setProfPhone(e.target.value)} className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface font-mono text-body-md text-start" />
                  </label>
                </div>
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm">{tr('وكالة التوطين', 'Agence de rattachement', 'Preferred Branch')}</span>
                  <select value={profBranchCode} onChange={(e) => setProfBranchCode(e.target.value)} className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-body-md">
                    {publishedBranches.map((b) => (
                      <option key={b.id} value={b.code}>{b.wilayaName} — {b.nameAr} ({b.code})</option>
                    ))}
                  </select>
                </label>
                <div className="flex justify-end pt-xs">
                  <button type="submit" className="px-xl py-sm min-h-[44px] rounded bg-primary text-white hover:bg-primary-dark font-label text-label-md">
                    {tr('حفظ التحديثات', 'Enregistrer', 'Save Changes')}
                  </button>
                </div>
              </form>

              <div className="lg:col-span-6 flex flex-col gap-lg">
                {/* Security Switches */}
                <div className="bg-surface border border-outline-variant rounded-lg p-lg sm:p-xl flex flex-col gap-md">
                  <h2 className="font-headline text-headline-md text-on-surface pb-sm border-b border-outline-variant">
                    {tr('حماية الحساب', 'Sécurité du compte', 'Account Security')}
                  </h2>
                  <div className="flex items-center justify-between gap-md">
                    <div>
                      <div className="font-title text-title-md text-on-surface">{tr('التحقق الثنائي (2FA)', 'Double authentification', 'Two-Factor Auth (2FA)')}</div>
                      <div className="font-body text-body-sm text-on-surface-muted">{tr('رمز تحقق SMS عند كل تحويل أو دخول جديد.', 'Code SMS requis pour les opérations sensibles.', 'SMS code required for sensitive actions.')}</div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={clientSecurity.twoFactorEnabled}
                      aria-label={tr('التحقق الثنائي (2FA)', 'Double authentification', 'Two-Factor Auth (2FA)')}
                      onClick={() => updateClientSecurity({ twoFactorEnabled: !clientSecurity.twoFactorEnabled })}
                      className={`w-11 h-6 rounded-full p-0.5 flex items-center shrink-0 transition-colors ${clientSecurity.twoFactorEnabled ? 'bg-primary justify-end' : 'bg-outline-variant justify-start'}`}
                    >
                      <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-md pt-sm border-t border-outline-variant">
                    <div>
                      <div className="font-title text-title-md text-on-surface">{tr('تنبيهات تسجيل الدخول', 'Alertes de connexion', 'Login Email Alerts')}</div>
                      <div className="font-body text-body-sm text-on-surface-muted">{tr('إشعار فوري عند أي دخول من متصفح جديد.', 'Notification en cas de nouvel appareil.', 'Alert when signing in from a new browser.')}</div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={clientSecurity.loginAlerts}
                      aria-label={tr('تنبيهات تسجيل الدخول', 'Alertes de connexion', 'Login Email Alerts')}
                      onClick={() => updateClientSecurity({ loginAlerts: !clientSecurity.loginAlerts })}
                      className={`w-11 h-6 rounded-full p-0.5 flex items-center shrink-0 transition-colors ${clientSecurity.loginAlerts ? 'bg-primary justify-end' : 'bg-outline-variant justify-start'}`}
                    >
                      <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
                    </button>
                  </div>
                </div>

                {/* Change Password */}
                <form onSubmit={handleChangePassword} className="bg-surface border border-outline-variant rounded-lg p-lg sm:p-xl flex flex-col gap-md">
                  <h3 className="font-title text-title-lg text-on-surface">{tr('تغيير كلمة المرور', 'Changer le mot de passe', 'Change Password')}</h3>
                  <input type="password" value={currPass} onChange={(e) => setCurrPass(e.target.value)} placeholder={tr('كلمة المرور الحالية', 'Mot de passe actuel', 'Current password')} className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-body-sm" />
                  <input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} placeholder={tr('كلمة المرور الجديدة (8 أحرف+)', 'Nouveau mot de passe', 'New password (8+ chars)')} className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-body-sm" />
                  {newPass && (
                    <div className="flex gap-1 h-1.5">
                      {[1, 2, 3, 4].map((lvl) => (
                        <div key={lvl} className={`flex-1 rounded-sm ${passwordStrength >= lvl ? (passwordStrength >= 3 ? 'bg-primary' : 'bg-wheat-yellow') : 'bg-outline-variant'}`} />
                      ))}
                    </div>
                  )}
                  <input type="password" value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)} placeholder={tr('تأكيد كلمة المرور الجديدة', 'Confirmer le mot de passe', 'Confirm new password')} className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-body-sm" />
                  <button type="submit" className="self-end px-lg py-sm min-h-[42px] rounded bg-primary text-white hover:bg-primary-dark font-label text-label-md">
                    {tr('تحديث كلمة المرور', 'Mettre à jour', 'Update Password')}
                  </button>
                </form>

                {/* Active Sessions */}
                <div className="bg-surface border border-outline-variant rounded-lg p-lg sm:p-xl flex flex-col gap-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="font-title text-title-md text-on-surface">{tr('الجلسات النشطة', 'Sessions actives', 'Active Sessions')}</h3>
                    {otherSessionsActive && (
                      <button
                        type="button"
                        onClick={() => {
                          setOtherSessionsActive(false);
                          showToast(tr('تم إنهاء الجلسات الأخرى.', 'Autres sessions déconnectées.', 'Other sessions revoked.'), 'info');
                        }}
                        className="font-label text-label-sm text-error hover:underline"
                      >
                        {tr('فصل الأجهزة الأخرى', 'Déconnecter tout', 'Sign out others')}
                      </button>
                    )}
                  </div>
                  <div className="divide-y divide-outline-variant text-body-sm">
                    <div className="py-sm flex justify-between">
                      <span>{tr('هذا المتصفح — مستغانم (27)', 'Cet appareil — Mostaganem', 'This browser — Mostaganem')}</span>
                      <span className="font-label text-label-sm text-primary">{tr('نشطة الآن', 'Active', 'Current')}</span>
                    </div>
                    {otherSessionsActive && (
                      <div className="py-sm flex justify-between text-on-surface-muted">
                        <span>MyBADR Mobile — iOS</span>
                        <span className="font-mono text-[11px] tabular-nums">2026-12-22</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ==================== MODALS ==================== */}
      {/* Official RIB Certificate Modal */}
      <Modal
        open={Boolean(ribModalAccount)}
        onClose={() => setRibModalAccount(null)}
        title={tr('شهادة الهوية البنكية الرسمية (RIB)', 'Relevé d’Identité Bancaire (RIB)', 'Official RIB Certificate')}
        subtitle="BANQUE DE L’AGRICULTURE ET DU DÉVELOPPEMENT RURAL — SWIFT: BADR DZA L"
      >
        {ribModalAccount && (
          <div className="flex flex-col gap-lg">
            <div className="p-lg bg-surface-ivory border border-outline rounded-md flex flex-col gap-md">
              <div className="flex items-center justify-between border-b border-outline-variant pb-sm">
                <BadrLogo size={32} />
                <span className="font-mono text-[11px] text-on-surface-muted" dir="ltr">003 · {clientProfile.branchCode}</span>
              </div>
              <div className="grid grid-cols-2 gap-md text-body-sm">
                <div>
                  <span className="font-label text-[11px] text-on-surface-muted">{tr('صاحب الحساب', 'Titulaire', 'Account Holder')}</span>
                  <div className="font-title text-title-md text-on-surface">{clientProfile.fullName}</div>
                </div>
                <div>
                  <span className="font-label text-[11px] text-on-surface-muted">{tr('الوكالة', 'Agence', 'Branch')}</span>
                  <div className="font-medium text-on-surface">{clientProfile.branchName}</div>
                </div>
              </div>
              <div className="pt-sm border-t border-outline-variant">
                <span className="font-label text-[11px] text-on-surface-muted">{tr('رقم الحساب الكامل (RIB)', 'Clé RIB complète', 'Full RIB Number')}</span>
                <div className="font-mono text-headline-md text-primary tracking-wider tabular-nums" dir="ltr">
                  {ribModalAccount.rib}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-sm">
              <button
                type="button"
                onClick={() => copyText(ribModalAccount.rib.replace(/\s+/g, ''), tr('تم نسخ رقم RIB.', 'RIB copié.', 'RIB copied.'))}
                className="px-md py-sm min-h-[42px] rounded border border-primary text-primary font-label text-label-md"
              >
                {tr('نسخ RIB', 'Copier RIB', 'Copy RIB')}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-md py-sm min-h-[42px] rounded border border-outline font-label text-label-md"
              >
                {tr('طباعة', 'Imprimer', 'Print')}
              </button>
              <button
                type="button"
                onClick={() => {
                  downloadFile(
                    `BADR-RIB-${ribModalAccount.id}.txt`,
                    `BADR BANK — RIB\nHolder: ${clientProfile.fullName}\nBranch: ${clientProfile.branchName}\nRIB: ${ribModalAccount.rib}\nSWIFT: BADR DZA L`
                  );
                }}
                className="px-lg py-sm min-h-[42px] rounded bg-primary text-white font-label text-label-md"
              >
                {tr('تحميل الشهادة', 'Télécharger', 'Download')}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Transfer Receipt Modal */}
      <Modal
        open={Boolean(receipt)}
        onClose={() => setReceipt(null)}
        title={tr('تم تنفيذ التحويل بنجاح', 'Ordre de virement exécuté', 'Transfer Receipt')}
        subtitle={receipt ? `${receipt.reference} · ${receipt.date}` : undefined}
      >
        {receipt && (
          <div className="flex flex-col gap-lg">
            <div className="p-lg rounded-md bg-primary-container text-on-primary-container flex items-center gap-sm">
              <Icon name="check_circle" className="text-primary text-[24px]" />
              <span className="font-mono text-headline-md text-primary tabular-nums" dir="ltr">
                {formatDzd(receipt.amount, true)}
              </span>
            </div>
            <div className="divide-y divide-outline-variant text-body-sm">
              <div className="py-sm flex justify-between"><span className="text-on-surface-muted">{tr('المرجع', 'Référence', 'Reference')}</span><span className="font-mono" dir="ltr">{receipt.reference}</span></div>
              <div className="py-sm flex justify-between"><span className="text-on-surface-muted">{tr('من', 'De', 'From')}</span><span>{receipt.fromLabel}</span></div>
              <div className="py-sm flex justify-between"><span className="text-on-surface-muted">{tr('إلى', 'Vers', 'To')}</span><span className="text-end max-w-[60%] truncate">{receipt.toLabel}</span></div>
              <div className="py-sm flex justify-between"><span className="text-on-surface-muted">{tr('البيان', 'Motif', 'Note')}</span><span>{receipt.label}</span></div>
            </div>
            <div className="flex justify-end gap-sm">
              <button
                type="button"
                onClick={() => downloadFile(`BADR-Receipt-${receipt.reference}.txt`, `BADR TRANSFER RECEIPT\nRef: ${receipt.reference}\nDate: ${receipt.date}\nFrom: ${receipt.fromLabel}\nTo: ${receipt.toLabel}\nAmount: ${receipt.amount} DA\nNote: ${receipt.label}`)}
                className="px-md py-sm min-h-[42px] rounded border border-primary text-primary font-label text-label-md"
              >
                {tr('تحميل الإيصال', 'Télécharger le reçu', 'Download Receipt')}
              </button>
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="px-lg py-sm min-h-[42px] rounded bg-primary text-white font-label text-label-md"
              >
                {tr('إغلاق', 'Fermer', 'Done')}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Beneficiary Modal */}
      <Modal
        open={addBenOpen}
        onClose={() => setAddBenOpen(false)}
        title={tr('إضافة مستفيد جديد', 'Ajouter un bénéficiaire', 'Add Beneficiary')}
      >
        <form onSubmit={handleAddBeneficiary} className="flex flex-col gap-md">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-sm">{tr('الاسم الكامل أو اسم الشركة', 'Nom / Raison sociale', 'Full Name or Company')}</span>
            <input type="text" value={benName} onChange={(e) => setBenName(e.target.value)} className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-body-md" />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-sm">{tr('البنك', 'Banque', 'Bank')}</span>
            <select value={benBank} onChange={(e) => setBenBank(e.target.value)} className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-body-md">
              <option>BADR — بنك الفلاحة والتنمية الريفية</option>
              <option>CPA — القرض الشعبي الجزائري</option>
              <option>BNA — البنك الوطني الجزائري</option>
              <option>BEA — بنك الجزائر الخارجي</option>
              <option>BDL — بنك التنمية المحلية</option>
            </select>
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-sm">{tr('رقم RIB (20 رقماً)', 'Numéro RIB (20 chiffres)', 'RIB Number (20 digits)')}</span>
            <input type="text" dir="ltr" maxLength={24} value={benRib} onChange={(e) => setBenRib(e.target.value)} placeholder="00300104000482910472" className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface font-mono text-body-md text-start tabular-nums" />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-sm">{tr('تسمية مختصرة (اختياري)', 'Libellé court', 'Nickname (Optional)')}</span>
            <input type="text" value={benAlias} onChange={(e) => setBenAlias(e.target.value)} className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-body-md" />
          </label>
          {benError && <p role="alert" className="font-label text-label-sm text-error">{benError}</p>}
          <div className="flex justify-end gap-sm">
            <button type="button" onClick={() => setAddBenOpen(false)} className="px-md py-sm min-h-[42px] rounded border border-outline font-label text-label-md">{tr('إلغاء', 'Annuler', 'Cancel')}</button>
            <button type="submit" className="px-lg py-sm min-h-[42px] rounded bg-primary text-white font-label text-label-md">{tr('حفظ المستفيد', 'Enregistrer', 'Save')}</button>
          </div>
        </form>
      </Modal>

      {/* Card Limit / New Card Request Modal */}
      <Modal
        open={cardLimitRequestOpen}
        onClose={() => setCardLimitRequestOpen(false)}
        title={tr('طلب بطاقة أو رفع السقف', 'Demande de carte / plafond', 'Request Card or Limit Increase')}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addEnquiry({
              fullName: clientProfile.fullName,
              email: clientProfile.email,
              phone: clientProfile.phone,
              category: 'دعم البطاقات والخدمات الرقمية',
              message: cardRequestNote.trim() || tr('طلب مراجعة سقف البطاقة البنكية أو إصدار بطاقة إضافية.', 'Demande de révision de plafond ou nouvelle carte.', 'Request for card limit review or new card.'),
            });
            setCardRequestNote('');
            setCardLimitRequestOpen(false);
            showToast(tr('تم إرسال طلبك إلى الوكالة.', 'Demande transmise à votre agence.', 'Request submitted to your branch.'));
          }}
          className="flex flex-col gap-md"
        >
          <textarea rows={4} value={cardRequestNote} onChange={(e) => setCardRequestNote(e.target.value)} placeholder={tr('اذكر نوع البطاقة أو السقف المطلوب...', 'Précisez la carte ou le plafond souhaité...', 'Specify card type or desired limit...')} className="p-md rounded border border-outline bg-surface text-body-sm" />
          <div className="flex justify-end gap-sm">
            <button type="button" onClick={() => setCardLimitRequestOpen(false)} className="px-md py-sm min-h-[42px] rounded border border-outline font-label text-label-md">{tr('إلغاء', 'Annuler', 'Cancel')}</button>
            <button type="submit" className="px-lg py-sm min-h-[42px] rounded bg-primary text-white font-label text-label-md">{tr('إرسال الطلب', 'Envoyer', 'Submit Request')}</button>
          </div>
        </form>
      </Modal>

      {/* Document Preview Modal */}
      <Modal
        open={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc ? (language === 'fr' ? previewDoc.titleFr : language === 'en' ? previewDoc.titleEn : previewDoc.titleAr) : ''}
        subtitle={previewDoc ? `${previewDoc.date} · ${previewDoc.size}` : undefined}
      >
        {previewDoc && (
          <div className="flex flex-col gap-lg">
            <pre className="p-lg bg-surface-ivory border border-outline-variant rounded-md font-mono text-[12px] text-on-surface whitespace-pre-wrap leading-relaxed" dir="ltr">
              {previewDoc.body}
            </pre>
            <div className="flex justify-end gap-sm">
              <button type="button" onClick={() => window.print()} className="px-md py-sm min-h-[42px] rounded border border-outline font-label text-label-md">{tr('طباعة', 'Imprimer', 'Print')}</button>
              <button type="button" onClick={() => downloadFile(`BADR-${previewDoc.id}.txt`, previewDoc.body)} className="px-lg py-sm min-h-[42px] rounded bg-primary text-white font-label text-label-md">{tr('تحميل', 'Télécharger', 'Download')}</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Simulation Modal */}
      <Modal
        open={Boolean(pendingDeleteSim)}
        onClose={() => setPendingDeleteSim(null)}
        title={tr('تأكيد الحذف', 'Supprimer la simulation ?', 'Delete Simulation?')}
        maxWidthClass="max-w-[440px]"
      >
        {pendingDeleteSim && (
          <div className="flex flex-col gap-lg">
            <p className="font-body text-body-md text-on-surface">
              {tr(`هل تريد حذف «${pendingDeleteSim.title}»؟`, `Supprimer « ${pendingDeleteSim.title} » ?`, `Remove “${pendingDeleteSim.title}”?`)}
            </p>
            <div className="flex justify-end gap-sm">
              <button type="button" onClick={() => setPendingDeleteSim(null)} className="px-md py-sm min-h-[42px] rounded border border-outline font-label text-label-md">{tr('إلغاء', 'Annuler', 'Cancel')}</button>
              <button
                type="button"
                onClick={() => {
                  deleteSimulation(pendingDeleteSim.id);
                  setPendingDeleteSim(null);
                }}
                className="px-lg py-sm min-h-[42px] rounded bg-error text-white font-label text-label-md"
              >
                {tr('حذف', 'Supprimer', 'Delete')}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
