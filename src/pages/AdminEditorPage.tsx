import React, { useState } from 'react';
import { AdminLayout } from '../components/AdminLayout';
import { Icon } from '../components/Icon';
import { SmartImage } from '../components/SmartImage';
import { useBadr } from '../context/BadrContext';
import { BADR_IMAGES, NEWS_IMAGE_OPTIONS } from '../data/seedData';
import {
  BranchItem,
  CareerItem,
  ContentStatus,
  NewsArticle,
  PublicationItem,
} from '../types/badr';

export const AdminEditorPage: React.FC = () => {
  const {
    editorTarget,
    news,
    branches,
    publications,
    careers,
    upsertNews,
    upsertBranch,
    upsertPublication,
    upsertCareer,
    navigate,
    showToast,
  } = useBadr();

  const existingNews =
    editorTarget.type === 'news' ? news.find((n) => n.id === editorTarget.id) : undefined;
  const existingBranch =
    editorTarget.type === 'branch' ? branches.find((b) => b.id === editorTarget.id) : undefined;
  const existingPub =
    editorTarget.type === 'publication'
      ? publications.find((p) => p.id === editorTarget.id)
      : undefined;
  const existingCareer =
    editorTarget.type === 'career' ? careers.find((c) => c.id === editorTarget.id) : undefined;

  const isEditing = Boolean(editorTarget.id);
  const today = new Date().toISOString().slice(0, 10);

  // Cleanly empty when creating a new item, populated when editing
  const [titleAr, setTitleAr] = useState(
    existingNews?.titleAr ??
      existingBranch?.nameAr ??
      existingPub?.titleAr ??
      existingCareer?.titleAr ??
      ''
  );
  const [titleFr, setTitleFr] = useState(existingNews?.titleFr ?? '');
  const [titleEn, setTitleEn] = useState(existingNews?.titleEn ?? '');
  const [category, setCategory] = useState<string>(
    existingNews?.category ??
      existingBranch?.wilayaName ??
      existingPub?.category ??
      existingCareer?.locationAr ??
      (editorTarget.type === 'news'
        ? 'تمويل فلاحي'
        : editorTarget.type === 'publication'
          ? 'تقارير سنوية'
          : '')
  );
  const [date, setDate] = useState(
    existingNews?.date ??
      existingBranch?.updatedAt ??
      existingPub?.updatedAt ??
      existingCareer?.deadline ??
      today
  );
  const [body, setBody] = useState(
    existingNews?.bodyAr ??
      existingBranch?.addressAr ??
      existingPub?.summaryAr ??
      existingCareer?.descriptionAr ??
      ''
  );
  const [image, setImage] = useState(existingNews?.image ?? BADR_IMAGES.agriModernIrrigation);
  const [extraCode, setExtraCode] = useState(
    existingBranch?.code ?? existingCareer?.ref ?? existingPub?.fileSize ?? ''
  );
  const [wilayaCode, setWilayaCode] = useState(existingBranch?.wilayaCode ?? '16');
  const [phone, setPhone] = useState(existingBranch?.phone ?? '021 00 00 00');
  const [hoursAr, setHoursAr] = useState(existingBranch?.hoursAr ?? 'الأحد–الخميس 08:30–16:00');
  const [branchType, setBranchType] = useState<'open' | 'agri'>(existingBranch?.type ?? 'open');
  const [pages, setPages] = useState(String(existingPub?.pages ?? 24));
  const [contractType, setContractType] = useState(
    existingCareer?.contractType ?? 'عقد غير محدد المدة (CDI)'
  );
  const [requirements, setRequirements] = useState(existingCareer?.requirementsAr ?? '');
  const [status, setStatus] = useState<ContentStatus>(
    existingNews?.status ??
      existingBranch?.status ??
      existingPub?.status ??
      existingCareer?.status ??
      'published'
  );
  const [error, setError] = useState('');

  const saveRecord = (nextStatus: ContentStatus) => {
    if (!titleAr.trim()) {
      setError('يرجى إدخال العنوان الرئيسي قبل الحفظ.');
      return;
    }
    if (!body.trim()) {
      setError(
        editorTarget.type === 'branch'
          ? 'يرجى إدخال عنوان الوكالة.'
          : 'يرجى إدخال التفاصيل أو النص قبل الحفظ.'
      );
      return;
    }

    setError('');
    setStatus(nextStatus);
    const id = editorTarget.id ?? `${editorTarget.type}-${Date.now()}`;

    if (editorTarget.type === 'news') {
      const item: NewsArticle = {
        id,
        titleAr: titleAr.trim(),
        titleFr: titleFr.trim() || titleAr.trim(),
        titleEn: titleEn.trim() || titleFr.trim() || titleAr.trim(),
        category: (category as NewsArticle['category']) || 'تمويل فلاحي',
        date,
        displayDateAr: date,
        summaryAr: body.trim().slice(0, 140),
        summaryFr: existingNews?.summaryFr ?? body.trim().slice(0, 140),
        summaryEn: existingNews?.summaryEn ?? body.trim().slice(0, 140),
        bodyAr: body.trim(),
        image,
        status: nextStatus,
        featured: existingNews?.featured,
      };
      upsertNews(item);
    } else if (editorTarget.type === 'branch') {
      const item: BranchItem = {
        id,
        code: extraCode.trim() || `AG-${wilayaCode || '866'}`,
        wilayaCode: wilayaCode.trim() || '27000',
        wilayaName: category.trim() || 'مستغانم',
        nameAr: titleAr.trim(),
        addressAr: body.trim(),
        phone: phone.trim() || '045 40 92 74',
        hoursAr: hoursAr.trim() || 'الأحد–الخميس 08:30–16:00',
        type: branchType,
        typeLabelAr: branchType === 'agri' ? 'قطب فلاحي' : 'وكالة تجارية',
        mapX: existingBranch?.mapX ?? 260,
        mapY: existingBranch?.mapY ?? 185,
        status: nextStatus,
        updatedAt: date,
      };
      upsertBranch(item);
    } else if (editorTarget.type === 'publication') {
      const year = date.slice(0, 4) || '2026';
      const item: PublicationItem = {
        id,
        titleAr: titleAr.trim(),
        category: (category as PublicationItem['category']) || 'تقارير سنوية',
        year,
        badgeLabel: `${category} · ${year}`,
        summaryAr: body.trim(),
        fileSize: extraCode.trim() || '2.0 MB',
        pages: Number(pages) || 24,
        status: nextStatus,
        updatedAt: date,
      };
      upsertPublication(item);
    } else {
      const item: CareerItem = {
        id,
        ref: extraCode.trim() || `REF-${today.slice(0, 4)}-${Math.floor(10 + Math.random() * 89)}`,
        locationAr: category.trim() || 'مستغانم (27)',
        titleAr: titleAr.trim(),
        requirementsAr: requirements.trim() || body.trim().slice(0, 120),
        descriptionAr: body.trim(),
        contractType: contractType.trim() || 'عقد غير محدد المدة (CDI)',
        deadline: date,
        status: nextStatus === 'published' ? 'open' : nextStatus,
        updatedAt: today,
      };
      upsertCareer(item);
    }

    showToast(
      nextStatus === 'draft'
        ? 'تم حفظ المسودة بنجاح.'
        : 'تم الحفظ والنشر في الموقع بنجاح.'
    );
    navigate('admin');
  };

  const typeLabel =
    editorTarget.type === 'branch'
      ? 'الوكالات الجهوية'
      : editorTarget.type === 'publication'
        ? 'المنشورات والتقارير'
        : editorTarget.type === 'career'
          ? 'عروض التوظيف'
          : 'الأخبار والبيانات';

  return (
    <AdminLayout
      activeSection={
        editorTarget.type === 'branch'
          ? 'branches'
          : editorTarget.type === 'publication'
            ? 'publications'
            : editorTarget.type === 'career'
              ? 'careers'
              : 'news'
      }
      title={isEditing ? `تعديل — ${typeLabel}` : `إضافة جديد — ${typeLabel}`}
      subtitle="التغييرات تُحفظ فوراً وتنعكس مباشرة على الموقع العمومي عند النشر"
      headerActions={
        <>
          <button
            type="button"
            onClick={() => navigate('admin')}
            className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-on-surface hover:bg-surface-neutral font-label text-label-md transition-colors"
          >
            إلغاء والعودة
          </button>
          <button
            type="button"
            onClick={() => saveRecord('draft')}
            className="px-md py-sm min-h-[42px] rounded border border-outline bg-surface text-on-surface hover:bg-surface-neutral font-label text-label-md transition-colors"
          >
            حفظ كمسودة
          </button>
        </>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveRecord(editorTarget.type === 'career' ? 'open' : 'published');
          }}
          className="lg:col-span-8 bg-surface border border-outline-variant rounded-md p-xl flex flex-col gap-lg"
          noValidate
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">
                {editorTarget.type === 'branch'
                  ? 'اسم الولاية'
                  : editorTarget.type === 'career'
                    ? 'موقع العمل'
                    : 'التصنيف المؤسساتي'}
              </span>
              {editorTarget.type === 'news' ? (
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                >
                  <option>تمويل فلاحي</option>
                  <option>بيانات صحفية</option>
                  <option>خدمات رقمية</option>
                  <option>مؤسسات</option>
                  <option>حوكمة</option>
                </select>
              ) : editorTarget.type === 'publication' ? (
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                >
                  <option>تقارير سنوية</option>
                  <option>بيانات مالية</option>
                  <option>أدلة وكتيبات</option>
                </select>
              ) : (
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder={editorTarget.type === 'branch' ? 'مثال: سيدي علي / عشعاشة' : 'مثال: مستغانم (27)'}
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                />
              )}
            </label>
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">
                {editorTarget.type === 'career' ? 'آخر أجل للترشح' : 'التاريخ'}
              </span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                dir="ltr"
                className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface font-mono text-mono-md"
              />
            </label>
          </div>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">العنوان الرئيسي (بالعربية)</span>
            <input
              type="text"
              value={titleAr}
              onChange={(e) => {
                setTitleAr(e.target.value);
                if (error) setError('');
              }}
              placeholder={
                editorTarget.type === 'branch'
                  ? 'مثال: وكالة تلمسان الرئيسية'
                  : editorTarget.type === 'career'
                    ? 'مثال: مسؤول علاقات المؤسسات'
                    : 'أدخل العنوان الرئيسي...'
              }
              className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
            />
          </label>

          {editorTarget.type === 'news' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-on-surface">العنوان بالفرنسية</span>
                  <input
                    type="text"
                    dir="ltr"
                    value={titleFr}
                    onChange={(e) => setTitleFr(e.target.value)}
                    placeholder="Titre en français..."
                    className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-on-surface">العنوان بالإنجليزية</span>
                  <input
                    type="text"
                    dir="ltr"
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    placeholder="English headline..."
                    className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                  />
                </label>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">صورة المقال</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-sm">
                  {NEWS_IMAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setImage(opt.src)}
                      className={`p-xs rounded border text-start transition-colors ${
                        image === opt.src
                          ? 'border-primary bg-primary-container'
                          : 'border-outline-variant hover:border-primary'
                      }`}
                    >
                      <SmartImage
                        src={opt.src}
                        alt={opt.labelAr}
                        className="w-full h-16 object-cover rounded-sm"
                      />
                      <span className="block pt-1 font-label text-label-sm text-on-surface truncate">
                        {opt.labelAr}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {editorTarget.type === 'branch' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">رمز الوكالة</span>
                <input
                  type="text"
                  dir="ltr"
                  value={extraCode}
                  onChange={(e) => setExtraCode(e.target.value)}
                  placeholder="AG-1301"
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface font-mono text-mono-md"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">رقم الولاية</span>
                <input
                  type="text"
                  dir="ltr"
                  value={wilayaCode}
                  onChange={(e) => setWilayaCode(e.target.value)}
                  placeholder="13"
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface font-mono text-mono-md"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">رقم الهاتف</span>
                <input
                  type="text"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface font-mono text-mono-md"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">نوع الوكالة</span>
                <select
                  value={branchType}
                  onChange={(e) => setBranchType(e.target.value as 'open' | 'agri')}
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                >
                  <option value="open">وكالة تجارية</option>
                  <option value="agri">قطب فلاحي</option>
                </select>
              </label>
              <label className="flex flex-col gap-xs md:col-span-2">
                <span className="font-label text-label-md text-on-surface">أوقات الاستقبال</span>
                <input
                  type="text"
                  value={hoursAr}
                  onChange={(e) => setHoursAr(e.target.value)}
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                />
              </label>
            </div>
          )}

          {editorTarget.type === 'publication' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">حجم الملف</span>
                <input
                  type="text"
                  dir="ltr"
                  value={extraCode}
                  onChange={(e) => setExtraCode(e.target.value)}
                  placeholder="2.4 MB"
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface font-mono text-mono-md"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">عدد الصفحات</span>
                <input
                  type="number"
                  min={1}
                  dir="ltr"
                  value={pages}
                  onChange={(e) => setPages(e.target.value)}
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface font-mono text-mono-md"
                />
              </label>
            </div>
          )}

          {editorTarget.type === 'career' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">الرقم المرجعي</span>
                <input
                  type="text"
                  dir="ltr"
                  value={extraCode}
                  onChange={(e) => setExtraCode(e.target.value)}
                  placeholder="REF-2026-04"
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface font-mono text-mono-md"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">نوع العقد</span>
                <input
                  type="text"
                  value={contractType}
                  onChange={(e) => setContractType(e.target.value)}
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                />
              </label>
              <label className="flex flex-col gap-xs md:col-span-2">
                <span className="font-label text-label-md text-on-surface">الشروط والمؤهلات المطلوبة</span>
                <input
                  type="text"
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="مثال: ماستر في المالية وخبرة 3 سنوات..."
                  className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface text-body-md"
                />
              </label>
            </div>
          )}

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">
              {editorTarget.type === 'branch'
                ? 'عنوان الوكالة الكامل'
                : editorTarget.type === 'publication'
                  ? 'ملخص الوثيقة'
                  : 'النص والتفاصيل'}
            </span>
            <textarea
              rows={5}
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
                if (error) setError('');
              }}
              placeholder="اكتب التفاصيل الكاملة هنا..."
              className="px-md py-sm rounded border border-outline bg-surface text-on-surface text-body-md"
            />
          </label>

          {error && (
            <div className="p-md rounded bg-error-container text-on-error-container flex items-center gap-sm font-label text-label-sm">
              <Icon name="error" className="text-[18px] shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="pt-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-md">
            <span className="font-label text-label-sm text-on-surface-muted">
              الحالة الحالية: {status === 'published' || status === 'open' ? 'منشور' : status === 'review' ? 'قيد المراجعة' : 'مسودة'}
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-xs px-lg py-sm min-h-[44px] rounded bg-primary text-on-primary hover:bg-primary-dark transition-colors"
            >
              <Icon name="publish" className="text-[18px]" />
              <span className="font-label text-label-md">اعتماد ونشر</span>
            </button>
          </div>
        </form>

        {/* Live Preview Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-lg">
          <div className="bg-surface border border-outline-variant rounded-md p-lg flex flex-col gap-md">
            <span className="font-label text-label-md text-primary">معاينة البطاقة</span>
            <div className="rounded-md border border-outline-variant overflow-hidden bg-surface-ivory">
              {editorTarget.type === 'news' && (
                <SmartImage
                  src={image}
                  alt={titleAr || 'معاينة الصورة'}
                  className="w-full h-36 object-cover border-b border-outline-variant"
                />
              )}
              <div className="p-md flex flex-col gap-xs">
                <span className="font-label text-label-sm text-primary">
                  {category || typeLabel}
                </span>
                <h2 className="font-title text-title-md text-on-surface text-balance">
                  {titleAr || 'عنوان البطاقة سيظهر هنا'}
                </h2>
                <p className="font-body text-body-md text-on-surface-muted line-clamp-3">
                  {body || 'ملخص النص أو العنوان التفصيلي.'}
                </p>
                <span className="font-mono text-label-sm text-on-surface-muted tabular-nums pt-xs" dir="ltr">
                  {date}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-surface border border-outline-variant rounded-md p-lg flex flex-col gap-md">
            <span className="font-title text-title-md text-on-surface">ضوابط النشر المؤسساتي</span>
            <ul className="flex flex-col gap-sm">
              <li className="flex items-center gap-sm font-body text-body-md text-on-surface-muted">
                <Icon name="check_circle" className="text-[18px] text-primary shrink-0" />
                <span>وضوح الصياغة العربية والفرنسية</span>
              </li>
              <li className="flex items-center gap-sm font-body text-body-md text-on-surface-muted">
                <Icon name="check_circle" className="text-[18px] text-primary shrink-0" />
                <span>توثيق التاريخ والمرجع الرسمي</span>
              </li>
              <li className="flex items-center gap-sm font-body text-body-md text-on-surface-muted">
                <Icon name="check_circle" className="text-[18px] text-primary shrink-0" />
                <span>الالتزام بالهوية البصرية لـ BADR</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </AdminLayout>
  );
};
