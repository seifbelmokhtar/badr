import React, { useState } from 'react';
import { useBadr } from '../context/BadrContext';
import { Language, RouteId } from '../types/badr';
import { BadrLogo } from './BadrLogo';
import { Icon } from './Icon';

interface PublicLayoutProps {
  children: React.ReactNode;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  const { route, navigate, language, setLanguage, copy, tr } = useBadr();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Clean Top Bar Contract: concise single-line links
  const navItems: { id: RouteId; label: string }[] = [
    { id: 'individuals', label: copy.nav.individuals },
    { id: 'agriculture', label: copy.nav.agriculture },
    { id: 'businesses', label: copy.nav.businesses },
    { id: 'cards', label: copy.nav.cards },
    { id: 'simulations', label: tr('المحاكيات', 'Simulateurs', 'Simulators') },
    { id: 'news', label: copy.nav.news },
  ];

  const handleNav = (id: RouteId) => {
    setMobileMenuOpen(false);
    navigate(id);
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'ar', label: 'العربية' },
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface overflow-x-clip">
      {/* Slim Architectural Utility Bar */}
      <div className="bg-primary-dark text-on-primary-dark">
        <div className="max-w-[1320px] mx-auto px-md sm:px-lg h-9 flex items-center justify-between gap-sm">
          <span className="font-label text-label-sm text-wheat-yellow/95 truncate">
            <span className="sm:hidden">
              {tr('ولاية مستغانم (27)', 'Mostaganem (27)', 'Mostaganem (27)')}
            </span>
            <span className="hidden sm:inline">
              {tr(
                'ولاية مستغانم (27) · طريق وهران، قرب دار الثقافة · وكالات 866 · 867 · 872 · 874 · 878',
                'Wilaya de Mostaganem (27) · Route d’Oran, Cour de la Culture · Agences 866 à 878',
                'Wilaya of Mostaganem (27) · Route d’Oran · Branches 866 · 867 · 872 · 874 · 878'
              )}
            </span>
          </span>
          <div className="flex items-center gap-md shrink-0">
            <button
              type="button"
              onClick={() => handleNav('about')}
              className={`hidden md:inline font-label text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                route === 'about'
                  ? 'text-wheat-yellow'
                  : 'text-on-primary-dark/80 hover:text-wheat-yellow'
              }`}
            >
              {copy.nav.about}
            </button>
            <button
              type="button"
              onClick={() => handleNav('branches')}
              className={`hidden sm:inline-flex items-center gap-xs font-label text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                route === 'branches'
                  ? 'text-wheat-yellow'
                  : 'text-on-primary-dark/80 hover:text-wheat-yellow'
              }`}
            >
              <Icon name="location_on" className="text-[14px]" />
              <span>{copy.branches}</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={`hidden sm:inline font-label text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                route === 'contact'
                  ? 'text-wheat-yellow'
                  : 'text-on-primary-dark/80 hover:text-wheat-yellow'
              }`}
            >
              {copy.contact}
            </button>
            <div
              className="flex items-center gap-1 border-s border-on-primary-dark/20 ps-sm"
              role="group"
              aria-label={tr('اختيار اللغة', 'Choix de langue', 'Language selector')}
            >
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  aria-pressed={language === lang.code}
                  className={`px-2 py-0.5 rounded-sm font-label text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                    language === lang.code
                      ? 'bg-wheat-yellow text-on-wheat-yellow'
                      : 'text-on-primary-dark/80 hover:text-on-primary-dark'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pure Glass Architectural Header — 3 balanced zones */}
      <header className="bg-surface/92 backdrop-blur-md border-b border-outline-variant sticky top-0 z-30">
        <div className="max-w-[1320px] mx-auto px-md sm:px-lg h-[68px] flex items-center justify-between gap-lg">
          {/* Zone 1: Brand Mark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-sm shrink-0 text-start group"
          >
            <BadrLogo size={38} className="transition-transform duration-300 ease-out group-hover:scale-105" />
            <span className="font-title text-title-md text-primary whitespace-nowrap tracking-tight">
              {copy.bankName}
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Typography Navigation */}
          <nav
            aria-label={tr('التنقل الرئيسي', 'Navigation principale', 'Primary navigation')}
            className="hidden lg:flex items-center gap-lg"
          >
            {navItems.map((item) => {
              const active =
                route === item.id ||
                (item.id === 'news' && (route === 'publications' || route === 'careers'));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`font-label text-label-lg py-1.5 border-b-[2px] transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-primary border-primary'
                      : 'text-on-surface/80 border-transparent hover:text-primary hover:border-primary/35'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-sm shrink-0">
            <button
              type="button"
              onClick={() => handleNav('client')}
              className={`inline-flex items-center justify-center gap-xs px-md sm:px-lg py-sm min-h-[42px] rounded transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                route === 'client'
                  ? 'bg-primary-dark text-on-primary-dark'
                  : 'bg-primary text-on-primary hover:bg-primary-dark'
              }`}
            >
              <Icon name="account_circle" className="text-[18px]" />
              <span className="font-label text-label-md hidden sm:inline">
                {tr('فضاء الزبون', 'Espace client', 'Client Space')}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={tr('قائمة التنقل', 'Menu de navigation', 'Navigation menu')}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors"
            >
              <Icon name={mobileMenuOpen ? 'close' : 'menu'} className="text-[22px]" />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-surface border-t border-outline-variant px-md py-md flex flex-col gap-1 max-h-[75dvh] overflow-y-auto badr-reveal shadow-lg">
            {[
              { id: 'home' as RouteId, label: copy.nav.home },
              { id: 'about' as RouteId, label: copy.nav.about },
              { id: 'individuals' as RouteId, label: copy.nav.individuals },
              { id: 'agriculture' as RouteId, label: copy.nav.agriculture },
              { id: 'businesses' as RouteId, label: copy.nav.businesses },
              { id: 'cards' as RouteId, label: copy.nav.cards },
              { id: 'simulations' as RouteId, label: tr('المحاكيات', 'Simulateurs', 'Simulators') },
              { id: 'client' as RouteId, label: tr('فضاء الزبون', 'Espace client', 'Client Space') },
              { id: 'digital' as RouteId, label: copy.digitalPortalBtn },
              { id: 'news' as RouteId, label: copy.nav.news },
              { id: 'publications' as RouteId, label: copy.nav.publications },
              { id: 'branches' as RouteId, label: copy.branches },
              { id: 'careers' as RouteId, label: copy.nav.careers },
              { id: 'contact' as RouteId, label: copy.contact },
              { id: 'brand' as RouteId, label: copy.footerBrandLink },
              { id: 'admin' as RouteId, label: copy.footerAdminLink },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-start px-md py-sm min-h-[44px] rounded font-label text-label-lg transition-colors ${
                  route === item.id
                    ? 'bg-primary-container text-primary'
                    : 'text-on-surface hover:bg-surface-neutral'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1">
        {children}
      </main>

      {/* Pure Institutional Deep-Forest Footer */}
      <footer className="bg-primary-dark text-on-primary-dark">
        <div className="max-w-[1320px] mx-auto px-md sm:px-lg py-2xl lg:py-3xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-xl">
          <div className="lg:col-span-4 flex flex-col gap-md">
            <div className="flex items-center gap-sm">
              <BadrLogo size={40} variant="reversed" />
              <div className="flex flex-col leading-tight">
                <span className="font-title text-title-md text-wheat-yellow">{copy.bankName}</span>
                <span className="font-mono text-[11px] text-on-primary-dark/65 tracking-wider" dir="ltr">
                  EST. 1982 · MOSTAGANEM (27)
                </span>
              </div>
            </div>
            <p className="font-body text-body-md text-on-primary-dark/80 max-w-sm leading-relaxed">
              {copy.footerAbout}
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-sm items-start">
            <span className="font-label text-label-sm text-wheat-yellow pb-xs">
              {copy.footerCol1}
            </span>
            {(
              [
                ['individuals', copy.nav.individuals],
                ['agriculture', copy.nav.agriculture],
                ['businesses', copy.nav.businesses],
                ['cards', copy.nav.cards],
              ] as [RouteId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className="font-body text-body-md text-on-primary-dark/75 hover:text-on-primary-dark transition-colors text-start"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="lg:col-span-3 flex flex-col gap-sm items-start">
            <span className="font-label text-label-sm text-wheat-yellow pb-xs">
              {copy.footerCol2}
            </span>
            {(
              [
                ['about', copy.nav.about],
                ['news', copy.nav.news],
                ['publications', copy.nav.publications],
                ['careers', copy.nav.careers],
                ['brand', copy.footerBrandLink],
              ] as [RouteId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className="font-body text-body-md text-on-primary-dark/75 hover:text-on-primary-dark transition-colors text-start"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="lg:col-span-3 flex flex-col gap-sm items-start">
            <span className="font-label text-label-sm text-wheat-yellow pb-xs">
              {copy.footerCol3}
            </span>
            <button
              type="button"
              onClick={() => handleNav('client')}
              className="font-body text-body-md text-on-primary-dark/90 hover:text-wheat-yellow transition-colors text-start"
            >
              {tr('فضاء الزبون MyBADR', 'Espace client MyBADR', 'MyBADR Client Portal')}
            </button>
            <button
              type="button"
              onClick={() => handleNav('simulations')}
              className="font-body text-body-md text-on-primary-dark/75 hover:text-on-primary-dark transition-colors text-start"
            >
              {tr('محاكيات التمويل والادخار', 'Simulateurs clients', 'Client Simulators')}
            </button>
            <button
              type="button"
              onClick={() => handleNav('digital')}
              className="font-body text-body-md text-on-primary-dark/75 hover:text-on-primary-dark transition-colors text-start"
            >
              {tr('بوابة MyBADR الرقمية', 'Portail MyBADR', 'MyBADR Digital Portal')}
            </button>
            <button
              type="button"
              onClick={() => handleNav('branches')}
              className="font-body text-body-md text-on-primary-dark/75 hover:text-on-primary-dark transition-colors text-start"
            >
              {copy.branches}
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="font-body text-body-md text-on-primary-dark/75 hover:text-on-primary-dark transition-colors text-start"
            >
              {copy.contact}
            </button>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className="font-body text-body-md text-wheat-yellow hover:underline transition-colors text-start pt-xs"
            >
              {copy.footerAdminLink}
            </button>
          </div>
        </div>
        <div className="border-t border-on-primary-dark/12">
          <div className="max-w-[1320px] mx-auto px-md sm:px-lg py-md flex flex-col sm:flex-row items-center justify-between gap-sm">
            <span className="font-label text-label-sm text-on-primary-dark/70">
              {copy.footerCopyright}
            </span>
            <span className="font-mono text-mono-md text-wheat-yellow/90 tabular-nums" dir="ltr">
              SWIFT: BADR DZA L
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
