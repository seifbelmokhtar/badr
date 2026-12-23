import React, { useState } from 'react';
import { useBadr } from '../context/BadrContext';
import { BadrLogo } from './BadrLogo';
import { Icon } from './Icon';

export type AdminSection =
  | 'overview'
  | 'news'
  | 'publications'
  | 'branches'
  | 'careers'
  | 'enquiries'
  | 'applications'
  | 'settings';

interface AdminLayoutProps {
  activeSection: AdminSection;
  onSelectSection?: (sec: AdminSection) => void;
  title: string;
  subtitle: string;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  activeSection,
  onSelectSection,
  title,
  subtitle,
  headerActions,
  children,
}) => {
  const { navigate, logoutAdmin } = useBadr();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems: { id: AdminSection; label: string; icon: string }[] = [
    { id: 'overview', label: 'نظرة عامة', icon: 'dashboard' },
    { id: 'news', label: 'الأخبار والبيانات', icon: 'newspaper' },
    { id: 'publications', label: 'المنشورات والتقارير', icon: 'description' },
    { id: 'branches', label: 'شبكة الوكالات', icon: 'location_on' },
    { id: 'careers', label: 'عروض التوظيف', icon: 'work' },
    { id: 'enquiries', label: 'الاستفسارات الواردة', icon: 'inbox' },
    { id: 'applications', label: 'ملفات الترشح', icon: 'group_add' },
    { id: 'settings', label: 'الإعدادات والأمان', icon: 'admin_panel_settings' },
  ];

  const handleNavClick = (id: AdminSection) => {
    setSidebarOpen(false);
    if (onSelectSection) {
      onSelectSection(id);
    } else {
      navigate('admin');
    }
  };

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full">
      <div className="flex flex-col gap-lg p-lg overflow-y-auto">
        <div className="flex items-center justify-between pb-md border-b border-on-primary-dark/15">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-sm text-start"
          >
            <BadrLogo size={34} variant="sidebar" />
            <div className="flex flex-col leading-tight">
              <span className="font-title text-title-md text-on-primary-dark">إدارة BADR</span>
              <span className="font-mono text-[11px] text-wheat-yellow">CMS</span>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="إغلاق القائمة"
            className="lg:hidden text-on-primary-dark hover:text-wheat-yellow p-xs"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </div>

        <nav aria-label="قائمة الإدارة" className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-sm px-md py-sm min-h-[42px] rounded font-label text-label-md transition-colors text-start ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'text-on-primary-dark/85 hover:bg-primary/35 hover:text-on-primary-dark'
                }`}
              >
                <Icon name={item.icon} className="text-[19px]" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-md border-t border-on-primary-dark/15">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="w-full flex items-center gap-sm px-md py-sm min-h-[40px] rounded text-on-primary-dark/80 hover:text-wheat-yellow font-label text-label-sm transition-colors"
          >
            <Icon name="public" className="text-[18px]" />
            <span>عرض الموقع العمومي</span>
          </button>
        </div>
      </div>

      <div className="p-lg border-t border-on-primary-dark/15 flex flex-col gap-sm">
        <div className="flex items-center gap-sm">
          <div className="w-9 h-9 rounded-full bg-wheat-yellow text-on-wheat-yellow flex items-center justify-center font-label text-label-sm shrink-0">
            أب
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-label text-label-md text-on-primary-dark">أمين بن علي</span>
            <span className="font-label text-label-sm text-wheat-yellow">مدير النشر الرقمي</span>
          </div>
        </div>
        <button
          type="button"
          onClick={logoutAdmin}
          className="inline-flex items-center gap-xs font-label text-label-sm text-on-primary-dark/80 hover:text-on-primary-dark transition-colors text-start"
        >
          <Icon name="logout" className="text-[16px]" />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex w-full bg-surface-neutral text-on-surface overflow-x-clip">
      <aside className="hidden lg:flex w-[256px] shrink-0 bg-primary-dark text-on-primary-dark min-h-[100dvh] flex-col sticky top-0 h-[100dvh]">
        {sidebarContent}
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-black/50"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="w-[260px] max-w-[85vw] bg-primary-dark text-on-primary-dark h-full shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-surface border-b border-outline-variant px-md sm:px-xl py-md flex flex-wrap items-center justify-between gap-sm sm:gap-md sticky top-0 z-20">
          <div className="flex items-center gap-sm sm:gap-md min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="فتح قائمة الإدارة"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant text-on-surface hover:border-primary"
            >
              <Icon name="menu" className="text-[20px]" />
            </button>
            <div className="flex flex-col gap-0.5 min-w-0">
              <h1 className="font-display text-headline-md text-on-surface truncate">{title}</h1>
              <span className="font-label text-label-sm text-on-surface-muted truncate">
                {subtitle}
              </span>
            </div>
          </div>
          {headerActions && <div className="flex items-center gap-sm flex-wrap">{headerActions}</div>}
        </header>

        <main className="p-md sm:p-xl flex-1 badr-reveal">{children}</main>
      </div>
    </div>
  );
};
