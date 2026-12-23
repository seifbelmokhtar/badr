import React, { useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { Modal } from '../components/Modal';
import { SmartImage } from '../components/SmartImage';
import { useBadr } from '../context/BadrContext';
import { BADR_IMAGES } from '../data/seedData';
import { CareerItem } from '../types/badr';

export const CareersPage: React.FC = () => {
  const { careers, addJobApplication, language, tr, showToast } = useBadr();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<CareerItem | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [appSubmitted, setAppSubmitted] = useState(false);

  const getTitle = (job: CareerItem) =>
    language === 'fr' ? job.titleFr || job.titleAr : language === 'en' ? job.titleEn || job.titleAr : job.titleAr;

  const openJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return careers.filter((c) => {
      const active = c.status === 'open' || c.status === 'published';
      const matchQ =
        !q ||
        getTitle(c).toLowerCase().includes(q) ||
        c.locationAr.toLowerCase().includes(q) ||
        c.ref.toLowerCase().includes(q);
      return active && matchQ;
    });
  }, [careers, searchQuery, language]);

  const handleOpenJob = (job: CareerItem) => {
    setSelectedJob(job);
    setAppSubmitted(false);
    setError('');
    setFullName('');
    setEmail('');
    setPhone('');
    setNote('');
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob || !fullName.trim()) {
      setError(tr('يرجى إدخال الاسم الكامل.', 'Veuillez saisir votre nom complet.', 'Please enter your full name.'));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        tr('يرجى إدخال بريد إلكتروني صحيح.', 'Veuillez saisir une adresse e-mail valide.', 'Please enter a valid email address.')
      );
      return;
    }
    addJobApplication({
      jobId: selectedJob.id,
      jobRef: selectedJob.ref,
      jobTitle: selectedJob.titleAr,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      note: note.trim(),
    });
    setError('');
    setAppSubmitted(true);
    showToast(
      tr('تم تسجيل ترشحك بنجاح.', 'Candidature enregistrée.', 'Application submitted successfully.')
    );
  };

  return (
    <>
      <section className="bg-surface-ivory border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-2xl lg:py-3xl grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-stretch badr-reveal">
          <div className="lg:col-span-6 flex flex-col justify-center gap-md">
            <span className="font-label text-label-md text-primary">
              {tr('الموارد البشرية والكفاءات', 'Ressources humaines', 'Human Resources & Talent')}
            </span>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-surface-ivory text-balance">
              {tr('انضم إلى فرق العمل في بنك BADR', 'Rejoignez les équipes BADR', 'Join the Teams at BADR Bank')}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {tr(
                'نبحث عن كفاءات جزائرية في مجالات التحليل المالي، التمويل الفلاحي، الأمن السيبراني، وخدمة المتعاملين عبر شبكة وكالاتنا.',
                'Nous recrutons des talents en analyse financière, financement agricole, cybersécurité et relation client.',
                'We seek Algerian professionals across credit risk, agricultural finance, cybersecurity, and client advisory.'
              )}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[340px] rounded-lg overflow-hidden border border-outline-variant bg-surface">
              <SmartImage
                src={BADR_IMAGES.careersBankingTeam}
                alt={tr(
                  'فريق العمل المصرفي في بنك BADR',
                  'Équipe bancaire BADR',
                  'BADR banking team collaborating in a sunlit office'
                )}
                className="w-full h-full object-cover"
                fallbackIcon="groups"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-md sm:px-lg py-section flex flex-col gap-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
          <div>
            <h2 className="font-headline text-headline-xl-mobile sm:text-headline-xl text-on-surface">
              {tr('الوظائف المفتوحة حالياً', 'Offres d’emploi ouvertes', 'Open Positions')}
            </h2>
            <span className="font-label text-label-sm text-primary tabular-nums">
              {openJobs.length} {tr('مناصب متاحة', 'postes ouverts', 'open roles')}
            </span>
          </div>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={tr('ابحث بالمنصب أو الولاية...', 'Poste ou ville...', 'Role or location...')}
            className="w-full md:w-72 px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface placeholder:text-on-surface-muted text-body-md"
          />
        </div>

        {openJobs.length === 0 ? (
          <div className="p-2xl bg-surface-neutral border border-outline-variant rounded-md text-center flex flex-col items-center gap-sm">
            <p className="font-title text-title-md text-on-surface">
              {tr('لا توجد وظائف مطابقة لبحثك.', 'Aucune offre trouvée.', 'No matching positions found.')}
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="font-label text-label-md text-primary hover:underline"
            >
              {tr('عرض كافة الوظائف', 'Voir toutes les offres', 'View all roles')}
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-md">
            {openJobs.map((job) => (
              <article
                key={job.id}
                className="p-lg sm:p-xl bg-surface border border-outline-variant rounded-md flex flex-col md:flex-row md:items-center justify-between gap-lg hover:border-primary transition-colors"
              >
                <div className="flex flex-col gap-xs">
                  <div className="flex items-center gap-xs font-mono text-mono-md text-primary">
                    <span>{job.ref}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.locationAr}</span>
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">{getTitle(job)}</h3>
                  <p className="font-body text-body-md text-on-surface-muted">{job.requirementsAr}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenJob(job)}
                  className="inline-flex items-center justify-center px-lg py-sm min-h-[44px] rounded bg-primary text-on-primary hover:bg-primary-dark shrink-0 transition-colors font-label text-label-md whitespace-nowrap"
                >
                  {tr('تفاصيل الترشح', 'Postuler', 'View & Apply')}
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      <Modal
        open={Boolean(selectedJob)}
        onClose={() => setSelectedJob(null)}
        title={selectedJob ? getTitle(selectedJob) : ''}
        subtitle={selectedJob ? `${selectedJob.ref} · ${selectedJob.locationAr}` : undefined}
        maxWidthClass="max-w-[680px]"
      >
        {selectedJob && (
          <div className="flex flex-col gap-lg">
            <p className="font-body text-body-md text-on-surface leading-relaxed">
              {selectedJob.descriptionAr}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md p-md bg-surface-neutral border border-outline-variant rounded">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">
                  {tr('نوع العقد', 'Type de contrat', 'Contract Type')}
                </span>
                <span className="font-title text-title-md text-on-surface">
                  {selectedJob.contractType}
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">
                  {tr('آخر أجل', 'Date limite', 'Deadline')}
                </span>
                <span className="font-mono text-mono-md text-on-surface tabular-nums" dir="ltr">
                  {selectedJob.deadline}
                </span>
              </div>
            </div>

            {appSubmitted ? (
              <div className="flex flex-col gap-md">
                <div className="p-lg rounded bg-primary-container flex items-center gap-sm text-on-primary-container">
                  <Icon name="check_circle" className="text-primary text-[22px] shrink-0" />
                  <span className="font-label text-label-md">
                    {tr(
                      'تم تسجيل ترشحك بنجاح وتوجيهه إلى قسم الترشحات في لوحة الإدارة.',
                      'Votre candidature a été transmise au portail RH.',
                      'Your application has been sent directly to the CMS Applications queue.'
                    )}
                  </span>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="px-lg py-sm min-h-[42px] rounded bg-primary text-on-primary font-label text-label-md"
                  >
                    {tr('إغلاق', 'Fermer', 'Close')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApply} className="flex flex-col gap-md pt-md border-t border-outline-variant" noValidate>
                <h3 className="font-title text-title-md text-primary">
                  {tr('استمارة الترشح السريع', 'Candidature rapide', 'Quick Application')}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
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
                      className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-on-surface text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-on-surface">
                      {tr('البريد الإلكتروني', 'E-mail', 'Email')}
                    </span>
                    <input
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="candidate@domain.dz"
                      className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-on-surface text-body-md"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-on-surface">
                    {tr('رقم الهاتف', 'Téléphone', 'Phone')}
                  </span>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+213 ..."
                    className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-on-surface text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-on-surface">
                    {tr('نبذة عن الخبرة', 'Résumé du profil', 'Experience Summary')}
                  </span>
                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="px-md py-sm rounded border border-outline bg-surface text-on-surface text-body-md"
                  />
                </label>
                {error && <p className="font-label text-label-sm text-error">{error}</p>}
                <div className="flex justify-end gap-sm">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-on-surface hover:bg-surface-neutral font-label text-label-md"
                  >
                    {tr('إلغاء', 'Annuler', 'Cancel')}
                  </button>
                  <button
                    type="submit"
                    className="px-lg py-sm min-h-[42px] rounded bg-primary text-on-primary hover:bg-primary-dark font-label text-label-md transition-colors"
                  >
                    {tr('إرسال الترشح', 'Envoyer', 'Submit Application')}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </Modal>
    </>
  );
};
