import React, { useMemo, useState } from 'react';
import { AdminLayout, AdminSection } from '../components/AdminLayout';
import { Icon } from '../components/Icon';
import { Modal } from '../components/Modal';
import { useBadr } from '../context/BadrContext';
import { ApplicationStatus, ContentStatus } from '../types/badr';

type ContentTab = 'news' | 'branches' | 'careers' | 'publications' | 'enquiries' | 'applications';

const STATUS_LABEL: Record<ContentStatus, { label: string; cls: string }> = {
  published: { label: 'منشور', cls: 'text-primary' },
  open: { label: 'مفتوح', cls: 'text-primary' },
  review: { label: 'قيد المراجعة', cls: 'text-warning' },
  draft: { label: 'مسودة', cls: 'text-on-surface-muted' },
};

const APP_STATUS_LABEL: Record<ApplicationStatus, string> = {
  new: 'جديد',
  reviewed: 'تمت المراجعة',
  shortlisted: 'مقبول مبدئياً',
};

interface PendingDelete {
  kind: ContentTab;
  id: string;
  label: string;
}

export const AdminDashboardPage: React.FC = () => {
  const {
    news,
    publications,
    branches,
    careers,
    enquiries,
    applications,
    openEditor,
    markEnquiryReviewed,
    deleteEnquiry,
    updateApplicationStatus,
    deleteApplication,
    deleteNews,
    deleteBranch,
    deletePublication,
    deleteCareer,
    resetDemoData,
    showToast,
  } = useBadr();

  const [sidebarSection, setSidebarSection] = useState<AdminSection>('overview');
  const [activeTab, setActiveTab] = useState<ContentTab>('news');
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSelectSidebar = (sec: AdminSection) => {
    setSidebarSection(sec);
    if (
      sec === 'news' ||
      sec === 'branches' ||
      sec === 'publications' ||
      sec === 'careers' ||
      sec === 'enquiries' ||
      sec === 'applications'
    ) {
      setActiveTab(sec);
    }
  };

  const q = searchQuery.trim().toLowerCase();

  const filteredNews = useMemo(
    () =>
      news.filter(
        (n) => !q || n.titleAr.toLowerCase().includes(q) || n.category.toLowerCase().includes(q)
      ),
    [news, q]
  );

  const filteredBranches = useMemo(
    () =>
      branches.filter(
        (b) =>
          !q ||
          b.nameAr.toLowerCase().includes(q) ||
          b.wilayaName.toLowerCase().includes(q) ||
          b.code.toLowerCase().includes(q)
      ),
    [branches, q]
  );

  const filteredCareers = useMemo(
    () =>
      careers.filter(
        (c) =>
          !q ||
          c.titleAr.toLowerCase().includes(q) ||
          c.ref.toLowerCase().includes(q) ||
          c.locationAr.toLowerCase().includes(q)
      ),
    [careers, q]
  );

  const filteredPubs = useMemo(
    () =>
      publications.filter(
        (p) => !q || p.titleAr.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      ),
    [publications, q]
  );

  const filteredEnquiries = useMemo(
    () =>
      enquiries.filter(
        (e) =>
          !q ||
          e.fullName.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.message.toLowerCase().includes(q)
      ),
    [enquiries, q]
  );

  const filteredApps = useMemo(
    () =>
      applications.filter(
        (a) =>
          !q ||
          a.fullName.toLowerCase().includes(q) ||
          a.jobTitle.toLowerCase().includes(q) ||
          a.jobRef.toLowerCase().includes(q)
      ),
    [applications, q]
  );

  const canAdd =
    activeTab === 'news' ||
    activeTab === 'branches' ||
    activeTab === 'publications' ||
    activeTab === 'careers';

  const addButtonLabel =
    activeTab === 'branches'
      ? 'إضافة وكالة جديدة'
      : activeTab === 'publications'
        ? 'إضافة منشور جديد'
        : activeTab === 'careers'
          ? 'إضافة وظيفة جديدة'
          : 'إضافة خبر جديد';

  const handleAddNew = () => {
    if (activeTab === 'branches') openEditor({ type: 'branch' });
    else if (activeTab === 'publications') openEditor({ type: 'publication' });
    else if (activeTab === 'careers') openEditor({ type: 'career' });
    else openEditor({ type: 'news' });
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    if (pendingDelete.kind === 'news') deleteNews(pendingDelete.id);
    if (pendingDelete.kind === 'branches') deleteBranch(pendingDelete.id);
    if (pendingDelete.kind === 'publications') deletePublication(pendingDelete.id);
    if (pendingDelete.kind === 'careers') deleteCareer(pendingDelete.id);
    if (pendingDelete.kind === 'enquiries') deleteEnquiry(pendingDelete.id);
    if (pendingDelete.kind === 'applications') deleteApplication(pendingDelete.id);
    setPendingDelete(null);
    showToast('تم حذف العنصر بنجاح.', 'info');
  };

  const publishedNewsCount = news.filter((n) => n.status === 'published').length;
  const activeBranchesCount = branches.filter((b) => b.status === 'published').length;
  const newInboxCount =
    enquiries.filter((e) => e.status === 'new').length +
    applications.filter((a) => a.status === 'new').length;

  const currentCount =
    activeTab === 'news'
      ? filteredNews.length
      : activeTab === 'branches'
        ? filteredBranches.length
        : activeTab === 'careers'
          ? filteredCareers.length
          : activeTab === 'publications'
            ? filteredPubs.length
            : activeTab === 'enquiries'
              ? filteredEnquiries.length
              : filteredApps.length;

  return (
    <AdminLayout
      activeSection={sidebarSection}
      onSelectSection={handleSelectSidebar}
      title="لوحة إدارة المحتوى المؤسساتي"
      subtitle="التحكم الفوري في أخبار البنك، المنشورات، الوكالات، التوظيف وصندوق الاستقبال"
      headerActions={
        canAdd && sidebarSection !== 'settings' ? (
          <button
            type="button"
            onClick={handleAddNew}
            className="inline-flex items-center gap-xs px-md py-sm min-h-[42px] rounded bg-primary text-on-primary hover:bg-primary-dark transition-colors whitespace-nowrap"
          >
            <Icon name="add" className="text-[18px]" />
            <span className="font-label text-label-md">{addButtonLabel}</span>
          </button>
        ) : undefined
      }
    >
      <div className="flex flex-col gap-xl">
        {/* Accurate Live KPI Row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg" aria-label="ملخص المحتوى">
          <div className="bg-surface border border-outline-variant rounded-md p-lg flex flex-col gap-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface-muted">الأخبار المنشورة</span>
              <Icon name="newspaper" className="text-[20px] text-primary" />
            </div>
            <span className="font-display text-headline-lg text-on-surface tabular-nums">
              {publishedNewsCount}
            </span>
            <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
              إجمالي {news.length} سجل
            </span>
          </div>

          <div className="bg-surface border border-outline-variant rounded-md p-lg flex flex-col gap-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface-muted">التقارير والمنشورات</span>
              <Icon name="description" className="text-[20px] text-banking-blue" />
            </div>
            <span className="font-display text-headline-lg text-on-surface tabular-nums">
              {publications.length}
            </span>
            <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
              {publications.filter((p) => p.status === 'published').length} متاحة للتحميل
            </span>
          </div>

          <div className="bg-surface border border-outline-variant rounded-md p-lg flex flex-col gap-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface-muted">الوكالات المفعّلة</span>
              <Icon name="location_on" className="text-[20px] text-primary" />
            </div>
            <span className="font-display text-headline-lg text-on-surface tabular-nums">
              {activeBranchesCount}
            </span>
            <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
              إجمالي {branches.length} وكالة
            </span>
          </div>

          <div className="bg-surface border border-outline-variant rounded-md p-lg flex flex-col gap-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface-muted">
                الاستفسارات والترشحات
              </span>
              <Icon name="inbox" className="text-[20px] text-banking-blue" />
            </div>
            <span className="font-display text-headline-lg text-on-surface tabular-nums">
              {enquiries.length + applications.length}
            </span>
            <span className="font-label text-label-sm text-banking-blue tabular-nums">
              {newInboxCount} بانتظار المراجعة
            </span>
          </div>
        </section>

        {sidebarSection === 'settings' ? (
          <section className="bg-surface border border-outline-variant rounded-md p-xl flex flex-col gap-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              إعدادات الأمان وإدارة البيانات
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
              <div className="p-lg bg-surface-neutral border border-outline-variant rounded-md flex flex-col gap-xs">
                <span className="font-title text-title-md text-primary">المصادقة الثنائية (OTP)</span>
                <p className="font-body text-body-md text-on-surface-muted">
                  مفعّلة كشرط أساسي لدخول مسؤولي النشر المؤسساتي في النسخة الإنتاجية.
                </p>
              </div>
              <div className="p-lg bg-surface-neutral border border-outline-variant rounded-md flex flex-col gap-xs">
                <span className="font-title text-title-md text-primary">فصل الموقع عن المعاملات</span>
                <p className="font-body text-body-md text-on-surface-muted">
                  لوحة CMS مستقلة تماماً عن قاعدة بيانات الحسابات المصرفية للزبائن.
                </p>
              </div>
            </div>
            <div className="pt-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-md">
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-title-md text-on-surface">
                  استعادة البيانات الافتراضية
                </span>
                <span className="font-body text-body-md text-on-surface-muted">
                  يعيد جميع الأخبار، المنشورات، الوكالات، الوظائف والرسائل إلى حالتها الأولية.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="px-lg py-sm min-h-[42px] rounded border border-error text-error hover:bg-error-container font-label text-label-md transition-colors"
              >
                إعادة ضبط البيانات
              </button>
            </div>
          </section>
        ) : (
          <section className="bg-surface border border-outline-variant rounded-md flex flex-col">
            <div className="px-lg pt-md border-b border-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-md">
              <div className="flex items-center gap-md overflow-x-auto" role="tablist" aria-label="أقسام المحتوى">
                {(
                  [
                    { id: 'news', label: 'الأخبار' },
                    { id: 'branches', label: 'الوكالات' },
                    { id: 'careers', label: 'الوظائف' },
                    { id: 'publications', label: 'المنشورات' },
                    { id: 'enquiries', label: `الاستفسارات (${enquiries.length})` },
                    { id: 'applications', label: `الترشحات (${applications.length})` },
                  ] as { id: ContentTab; label: string }[]
                ).map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setSidebarSection(tab.id);
                      }}
                      className={`px-sm pb-md border-b-2 font-label text-label-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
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
              <div className="pb-sm">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث في السجلات..."
                  className="w-full lg:w-64 px-md py-xs min-h-[40px] rounded border border-outline bg-surface-neutral text-on-surface placeholder:text-on-surface-muted text-body-md"
                />
              </div>
            </div>

            {currentCount === 0 ? (
              <div className="p-2xl text-center flex flex-col items-center gap-sm">
                <p className="font-title text-title-md text-on-surface">
                  لا توجد سجلات مطابقة حالياً.
                </p>
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="font-label text-label-md text-primary hover:underline"
                  >
                    مسح البحث
                  </button>
                ) : canAdd ? (
                  <button
                    type="button"
                    onClick={handleAddNew}
                    className="font-label text-label-md text-primary hover:underline"
                  >
                    {addButtonLabel}
                  </button>
                ) : null}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-start border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-surface-neutral border-b border-outline-variant">
                      <th className="px-lg py-sm text-start font-label text-label-sm text-on-surface-muted">
                        العنوان / التفاصيل
                      </th>
                      <th className="px-lg py-sm text-start font-label text-label-sm text-on-surface-muted">
                        التصنيف / المرجع
                      </th>
                      <th className="px-lg py-sm text-start font-label text-label-sm text-on-surface-muted">
                        التاريخ
                      </th>
                      <th className="px-lg py-sm text-start font-label text-label-sm text-on-surface-muted">
                        الحالة
                      </th>
                      <th className="px-lg py-sm text-start font-label text-label-sm text-on-surface-muted">
                        إجراءات
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {activeTab === 'news' &&
                      filteredNews.map((item) => {
                        const st = STATUS_LABEL[item.status];
                        return (
                          <tr key={item.id} className="hover:bg-surface-tint transition-colors">
                            <td className="px-lg py-md font-title text-title-md text-on-surface">
                              {item.titleAr}
                            </td>
                            <td className="px-lg py-md font-body text-body-md text-on-surface-muted">
                              {item.category}
                            </td>
                            <td className="px-lg py-md font-mono text-mono-md text-on-surface-muted tabular-nums">
                              {item.date}
                            </td>
                            <td className="px-lg py-md font-label text-label-sm">
                              <span className={st.cls}>{st.label}</span>
                            </td>
                            <td className="px-lg py-md">
                              <div className="flex items-center gap-md">
                                <button
                                  type="button"
                                  onClick={() => openEditor({ type: 'news', id: item.id })}
                                  className="font-label text-label-md text-banking-blue hover:text-primary"
                                >
                                  {item.status === 'review' ? 'مراجعة' : 'تعديل'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPendingDelete({ kind: 'news', id: item.id, label: item.titleAr })
                                  }
                                  className="font-label text-label-md text-error hover:underline"
                                >
                                  حذف
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}

                    {activeTab === 'branches' &&
                      filteredBranches.map((br) => {
                        const st = STATUS_LABEL[br.status];
                        return (
                          <tr key={br.id} className="hover:bg-surface-tint transition-colors">
                            <td className="px-lg py-md font-title text-title-md text-on-surface">
                              {br.nameAr}
                            </td>
                            <td className="px-lg py-md font-mono text-mono-md text-on-surface-muted">
                              {br.code} · {br.wilayaName}
                            </td>
                            <td className="px-lg py-md font-mono text-mono-md text-on-surface-muted tabular-nums">
                              {br.updatedAt}
                            </td>
                            <td className="px-lg py-md font-label text-label-sm">
                              <span className={st.cls}>{st.label}</span>
                            </td>
                            <td className="px-lg py-md">
                              <div className="flex items-center gap-md">
                                <button
                                  type="button"
                                  onClick={() => openEditor({ type: 'branch', id: br.id })}
                                  className="font-label text-label-md text-banking-blue hover:text-primary"
                                >
                                  تعديل
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPendingDelete({ kind: 'branches', id: br.id, label: br.nameAr })
                                  }
                                  className="font-label text-label-md text-error hover:underline"
                                >
                                  حذف
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}

                    {activeTab === 'careers' &&
                      filteredCareers.map((job) => {
                        const st = STATUS_LABEL[job.status];
                        return (
                          <tr key={job.id} className="hover:bg-surface-tint transition-colors">
                            <td className="px-lg py-md font-title text-title-md text-on-surface">
                              {job.titleAr}
                            </td>
                            <td className="px-lg py-md font-mono text-mono-md text-on-surface-muted">
                              {job.ref} · {job.locationAr}
                            </td>
                            <td className="px-lg py-md font-mono text-mono-md text-on-surface-muted tabular-nums">
                              {job.deadline}
                            </td>
                            <td className="px-lg py-md font-label text-label-sm">
                              <span className={st.cls}>{st.label}</span>
                            </td>
                            <td className="px-lg py-md">
                              <div className="flex items-center gap-md">
                                <button
                                  type="button"
                                  onClick={() => openEditor({ type: 'career', id: job.id })}
                                  className="font-label text-label-md text-banking-blue hover:text-primary"
                                >
                                  تعديل
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPendingDelete({ kind: 'careers', id: job.id, label: job.titleAr })
                                  }
                                  className="font-label text-label-md text-error hover:underline"
                                >
                                  حذف
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}

                    {activeTab === 'publications' &&
                      filteredPubs.map((pub) => {
                        const st = STATUS_LABEL[pub.status];
                        return (
                          <tr key={pub.id} className="hover:bg-surface-tint transition-colors">
                            <td className="px-lg py-md font-title text-title-md text-on-surface">
                              {pub.titleAr}
                            </td>
                            <td className="px-lg py-md font-body text-body-md text-on-surface-muted">
                              {pub.category} · {pub.year}
                            </td>
                            <td className="px-lg py-md font-mono text-mono-md text-on-surface-muted tabular-nums">
                              {pub.updatedAt}
                            </td>
                            <td className="px-lg py-md font-label text-label-sm">
                              <span className={st.cls}>{st.label}</span>
                            </td>
                            <td className="px-lg py-md">
                              <div className="flex items-center gap-md">
                                <button
                                  type="button"
                                  onClick={() => openEditor({ type: 'publication', id: pub.id })}
                                  className="font-label text-label-md text-banking-blue hover:text-primary"
                                >
                                  تعديل
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPendingDelete({
                                      kind: 'publications',
                                      id: pub.id,
                                      label: pub.titleAr,
                                    })
                                  }
                                  className="font-label text-label-md text-error hover:underline"
                                >
                                  حذف
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}

                    {activeTab === 'enquiries' &&
                      filteredEnquiries.map((enq) => (
                        <tr key={enq.id} className="hover:bg-surface-tint transition-colors">
                          <td className="px-lg py-md max-w-md">
                            <div className="flex flex-col gap-0.5">
                              <span className="font-title text-title-md text-on-surface">
                                {enq.fullName}
                              </span>
                              <span className="font-mono text-label-sm text-on-surface-muted" dir="ltr">
                                {enq.email}
                                {enq.phone ? ` · ${enq.phone}` : ''}
                              </span>
                              <span className="font-body text-body-md text-on-surface-muted">
                                {enq.message}
                              </span>
                            </div>
                          </td>
                          <td className="px-lg py-md font-body text-body-md text-on-surface-muted">
                            {enq.category}
                          </td>
                          <td className="px-lg py-md font-mono text-mono-md text-on-surface-muted tabular-nums">
                            {enq.createdAt}
                          </td>
                          <td className="px-lg py-md font-label text-label-sm">
                            <span className={enq.status === 'new' ? 'text-warning' : 'text-primary'}>
                              {enq.status === 'new' ? 'جديد' : 'تمت المراجعة'}
                            </span>
                          </td>
                          <td className="px-lg py-md">
                            <div className="flex items-center gap-md">
                              {enq.status === 'new' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    markEnquiryReviewed(enq.id);
                                    showToast('تم تحديث حالة الاستفسار.');
                                  }}
                                  className="font-label text-label-md text-banking-blue hover:text-primary"
                                >
                                  اعتماد المراجعة
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingDelete({
                                    kind: 'enquiries',
                                    id: enq.id,
                                    label: enq.fullName,
                                  })
                                }
                                className="font-label text-label-md text-error hover:underline"
                              >
                                حذف
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                    {activeTab === 'applications' &&
                      filteredApps.map((app) => (
                        <tr key={app.id} className="hover:bg-surface-tint transition-colors">
                          <td className="px-lg py-md max-w-md">
                            <div className="flex flex-col gap-0.5">
                              <span className="font-title text-title-md text-on-surface">
                                {app.fullName}
                              </span>
                              <span className="font-mono text-label-sm text-on-surface-muted" dir="ltr">
                                {app.email}
                                {app.phone ? ` · ${app.phone}` : ''}
                              </span>
                              {app.note && (
                                <span className="font-body text-body-md text-on-surface-muted">
                                  {app.note}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-lg py-md">
                            <div className="flex flex-col">
                              <span className="font-body text-body-md text-on-surface">
                                {app.jobTitle}
                              </span>
                              <span className="font-mono text-label-sm text-primary">
                                {app.jobRef}
                              </span>
                            </div>
                          </td>
                          <td className="px-lg py-md font-mono text-mono-md text-on-surface-muted tabular-nums">
                            {app.submittedAt}
                          </td>
                          <td className="px-lg py-md">
                            <select
                              aria-label="تحديث حالة الترشح"
                              value={app.status}
                              onChange={(e) => {
                                updateApplicationStatus(app.id, e.target.value as ApplicationStatus);
                                showToast('تم تحديث حالة الترشح.');
                              }}
                              className="px-sm py-xs rounded border border-outline bg-surface text-on-surface font-label text-label-sm"
                            >
                              {(Object.keys(APP_STATUS_LABEL) as ApplicationStatus[]).map((s) => (
                                <option key={s} value={s}>
                                  {APP_STATUS_LABEL[s]}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-lg py-md">
                            <button
                              type="button"
                              onClick={() =>
                                setPendingDelete({
                                  kind: 'applications',
                                  id: app.id,
                                  label: app.fullName,
                                })
                              }
                              className="font-label text-label-md text-error hover:underline"
                            >
                              حذف
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        open={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        title="تأكيد الحذف"
        maxWidthClass="max-w-[440px]"
      >
        <div className="flex flex-col gap-lg">
          <p className="font-body text-body-md text-on-surface">
            هل أنت متأكد من حذف «{pendingDelete?.label}»؟ لا يمكن التراجع عن هذا الإجراء.
          </p>
          <div className="flex justify-end gap-sm">
            <button
              type="button"
              onClick={() => setPendingDelete(null)}
              className="px-md py-sm min-h-[40px] rounded border border-outline bg-surface text-on-surface font-label text-label-md"
            >
              إلغاء
            </button>
            <button
              type="button"
              onClick={confirmDelete}
              className="px-lg py-sm min-h-[40px] rounded bg-error text-on-error font-label text-label-md"
            >
              تأكيد الحذف
            </button>
          </div>
        </div>
      </Modal>

      {/* Restore Default Data Modal */}
      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="استعادة البيانات الافتراضية"
        maxWidthClass="max-w-[460px]"
      >
        <div className="flex flex-col gap-lg">
          <p className="font-body text-body-md text-on-surface">
            سيؤدي هذا الإجراء إلى استرجاع الأخبار، الوكالات، المنشورات، الوظائف وصندوق الاستقبال الافتراضي.
          </p>
          <div className="flex justify-end gap-sm">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-md py-sm min-h-[40px] rounded border border-outline bg-surface text-on-surface font-label text-label-md"
            >
              إلغاء
            </button>
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setConfirmReset(false);
              }}
              className="px-lg py-sm min-h-[40px] rounded bg-primary text-on-primary font-label text-label-md"
            >
              تأكيد الاستعادة
            </button>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  );
};
