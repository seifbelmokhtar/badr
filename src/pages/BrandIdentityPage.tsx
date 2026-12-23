import React from 'react';
import { BadrLogo } from '../components/BadrLogo';
import { Icon } from '../components/Icon';
import { SmartImage } from '../components/SmartImage';
import { useBadr } from '../context/BadrContext';
import { BADR_IMAGES } from '../data/seedData';

export const BrandIdentityPage: React.FC = () => {
  const { navigate, showToast } = useBadr();

  const colors = [
    { name: 'Royal Green', role: 'Dominant Brand', hex: '#006B45', cls: 'bg-royal-green text-on-royal-green' },
    { name: 'Wheat Yellow', role: 'Selective Accent', hex: '#D7C257', cls: 'bg-wheat-yellow text-on-wheat-yellow' },
    { name: 'Pure White', role: 'Clean Surfaces', hex: '#FFFFFF', cls: 'bg-surface text-on-surface border-b border-outline-variant' },
    { name: 'Warm Ivory', role: 'Editorial Bands', hex: '#F6F3EC', cls: 'bg-warm-ivory text-on-warm-ivory' },
    { name: 'Charcoal', role: 'Primary Text', hex: '#22292D', cls: 'bg-charcoal text-on-primary' },
    { name: 'Banking Blue', role: 'Digital Portal', hex: '#174A78', cls: 'bg-banking-blue text-on-banking-blue' },
  ];

  const copyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    showToast(`Copied ${hex}`, 'info');
  };

  return (
    <div dir="ltr" className="bg-surface text-on-surface">
      <div className="bg-primary-dark text-on-primary-dark border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-md flex flex-wrap items-center justify-between gap-md">
          <div className="flex flex-wrap items-center gap-md">
            <span className="font-label text-label-sm text-wheat-yellow tracking-wide">
              BRAND FOUNDATION
            </span>
            <span className="font-title text-title-md text-on-primary-dark">
              BADR Institutional Digital Identity System
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-label text-label-md text-wheat-yellow hover:underline"
          >
            Back to Public Site
          </button>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-md sm:px-lg py-2xl flex flex-col gap-3xl badr-reveal">
        {/* 1. Strategy */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start pb-2xl border-b border-outline-variant">
          <div className="lg:col-span-7 flex flex-col gap-md">
            <span className="font-label text-label-md text-primary">
              01. Brand Strategy &amp; Positioning
            </span>
            <h1 className="font-display text-headline-xl sm:text-latin-display text-on-surface text-balance">
              Heritage of the Land. Precision of Modern Banking.
            </h1>
            <p className="font-body text-latin-body text-on-surface-muted max-w-prose text-pretty">
              BADR (Banque de l’Agriculture et du Développement Rural — بنك الفلاحة والتنمية الريفية) bridges Algeria’s agricultural heritage with institutional financial stability. The visual language balances warm editorial authority with pure contemporary clarity.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-md pt-sm">
              <div className="p-md bg-surface-ivory border border-outline-variant rounded-md">
                <p className="font-label text-label-md text-primary">Trust &amp; Stability</p>
                <p className="font-body text-body-md text-on-surface-muted mt-xs">
                  Structured grids, hairline dividers, zero visual noise.
                </p>
              </div>
              <div className="p-md bg-surface-ivory border border-outline-variant rounded-md">
                <p className="font-label text-label-md text-primary">Algerian Heritage</p>
                <p className="font-body text-body-md text-on-surface-muted mt-xs">
                  Refined wheat geometry and native Arabic RTL craft.
                </p>
              </div>
              <div className="p-md bg-surface-ivory border border-outline-variant rounded-md">
                <p className="font-label text-label-md text-primary">Digital Precision</p>
                <p className="font-body text-body-md text-on-surface-muted mt-xs">
                  Accessible AA contrast, tabular figures, smooth motion.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-neutral border border-outline-variant rounded-md p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface">
                Vector Seal Construction
              </span>
              <span className="font-mono text-mono-md text-primary">1:1 Grid</span>
            </div>
            <div className="grid grid-cols-2 gap-md items-center bg-surface p-lg rounded border border-outline-variant">
              <div className="flex flex-col items-center gap-xs">
                <BadrLogo size={68} variant="detailed" />
                <span className="font-mono text-label-sm text-on-surface-muted">Detailed Seal</span>
              </div>
              <div className="flex flex-col items-center gap-xs">
                <BadrLogo size={68} variant="monochrome" />
                <span className="font-mono text-label-sm text-on-surface-muted">Stamp Ink</span>
              </div>
            </div>
            <p className="font-body text-body-md text-on-surface-muted">
              Scalable vector geometry replaces raster emblems across web, mobile, and official print communications.
            </p>
          </div>
        </section>

        {/* 2. Logo System */}
        <section className="flex flex-col gap-xl pb-2xl border-b border-outline-variant">
          <div>
            <span className="font-label text-label-md text-primary">02. Logo System &amp; Lockups</span>
            <h2 className="font-headline text-latin-headline text-on-surface mt-xs">
              Multilingual Lockups &amp; Polarity
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-lg items-stretch">
            <div className="bg-surface border border-outline-variant rounded-md p-lg flex flex-col items-center justify-between gap-md">
              <span className="self-start font-label text-label-sm text-on-surface-muted">
                Standalone Seal
              </span>
              <BadrLogo size={84} variant="detailed" />
              <span className="font-mono text-label-sm text-on-surface-muted">24px – 96px</span>
            </div>

            <div className="bg-surface border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md">
              <span className="font-label text-label-sm text-on-surface-muted">Arabic (RTL)</span>
              <div dir="rtl" className="flex items-center gap-md">
                <BadrLogo size={46} />
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-primary">
                    بنك الفلاحة والتنمية الريفية
                  </span>
                  <span className="font-mono text-label-sm text-on-surface-muted">BADR</span>
                </div>
              </div>
              <span className="font-mono text-label-sm text-on-surface-muted">Primary AR</span>
            </div>

            <div className="bg-surface border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md">
              <span className="font-label text-label-sm text-on-surface-muted">French (LTR)</span>
              <div className="flex items-center gap-md">
                <BadrLogo size={46} />
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-primary">BADR</span>
                  <span className="font-body text-label-sm text-on-surface-muted">
                    Banque de l’Agriculture
                  </span>
                </div>
              </div>
              <span className="font-mono text-label-sm text-on-surface-muted">Corporate FR</span>
            </div>

            <div className="bg-surface border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md">
              <span className="font-label text-label-sm text-on-surface-muted">English (LTR)</span>
              <div className="flex items-center gap-md">
                <BadrLogo size={46} />
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-primary">BADR Bank</span>
                  <span className="font-body text-label-sm text-on-surface-muted">
                    Agriculture &amp; Rural
                  </span>
                </div>
              </div>
              <span className="font-mono text-label-sm text-on-surface-muted">Global EN</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <div className="bg-surface-ivory border border-outline-variant rounded-md p-lg flex flex-col items-center justify-center gap-sm text-center">
              <BadrLogo size={54} />
              <span className="font-title text-title-md text-primary">
                بنك الفلاحة والتنمية الريفية
              </span>
              <span className="font-label text-label-sm text-on-surface-muted">Warm Ivory Surface</span>
            </div>

            <div className="bg-primary text-on-primary rounded-md p-lg flex flex-col justify-between gap-md">
              <div className="flex items-center gap-md">
                <BadrLogo size={50} variant="reversed" />
                <div className="flex flex-col">
                  <span className="font-title text-title-lg text-on-primary">BADR</span>
                  <span className="font-body text-label-sm text-on-primary/85">Reversed Mark</span>
                </div>
              </div>
              <span className="font-mono text-label-sm text-on-primary">#FFFFFF on #006B45</span>
            </div>

            <div className="bg-surface-neutral border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md">
              <div className="flex items-center gap-md">
                <BadrLogo size={50} variant="monochrome" />
                <div className="flex flex-col">
                  <span className="font-title text-title-lg text-charcoal">BADR</span>
                  <span className="font-body text-label-sm text-on-surface-muted">
                    Official Print Ink
                  </span>
                </div>
              </div>
              <span className="font-mono text-label-sm text-on-surface-muted">#22292D Single Ink</span>
            </div>
          </div>
        </section>

        {/* 3. Color Palette */}
        <section className="flex flex-col gap-xl pb-2xl border-b border-outline-variant">
          <div>
            <span className="font-label text-label-md text-primary">03. Color System</span>
            <h2 className="font-headline text-latin-headline text-on-surface mt-xs">
              Click any swatch to copy its token value
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-md">
            {colors.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => copyHex(c.hex)}
                className="text-left border border-outline-variant rounded-md overflow-hidden hover:border-primary transition-colors"
              >
                <div className={`h-24 flex items-end p-sm ${c.cls}`}>
                  <span className="font-mono text-mono-md">{c.hex}</span>
                </div>
                <div className="p-sm bg-surface">
                  <p className="font-label text-label-md text-on-surface">{c.name}</p>
                  <p className="font-body text-label-sm text-on-surface-muted">{c.role}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 4. Typography */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-xl pb-2xl border-b border-outline-variant">
          <div dir="rtl" className="bg-surface-ivory border border-outline-variant rounded-md p-xl flex flex-col gap-md">
            <span className="font-label text-label-md text-primary">
              العربية (RTL) — IBM Plex Sans Arabic
            </span>
            <h3 className="font-display text-headline-xl text-on-surface-ivory text-balance">
              نرافق طموحك، وننمي مستقبلك.
            </h3>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              حلول مصرفية للأفراد، الفلاحين، المؤسسات والمستثمرين. صُممت بنية الخط العربي لضمان الوضوح التام في العناوين والقوائم والجداول المالية.
            </p>
          </div>

          <div className="bg-surface-neutral border border-outline-variant rounded-md p-xl flex flex-col gap-md">
            <span className="font-label text-label-md text-primary">
              Français &amp; English (LTR) — Inter
            </span>
            <h3 className="font-headline text-latin-headline text-on-surface text-balance">
              Supporting Your Ambition, Growing Your Future.
            </h3>
            <p className="font-body text-latin-body text-on-surface-muted text-pretty">
              Clean geometric proportions ensure crisp legibility across French corporate reports, international communications, and numeric financial tables.
            </p>
          </div>
        </section>

        {/* 5. Cohesive Photography Set */}
        <section className="flex flex-col gap-lg">
          <div className="flex items-end justify-between gap-md">
            <div>
              <span className="font-label text-label-md text-primary">04. Photography System</span>
              <h2 className="font-headline text-latin-headline text-on-surface mt-xs">
                Unified Algerian Banking &amp; Agricultural Imagery
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-md text-primary">
              <Icon name="account_balance" className="text-[22px]" />
              <Icon name="agriculture" className="text-[22px]" />
              <Icon name="verified_user" className="text-[22px]" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg">
            {[
              { src: BADR_IMAGES.heroWheatBanking, label: 'Hero — Wheat & Modern HQ' },
              { src: BADR_IMAGES.institutionalHqAlgiers, label: 'Institutional HQ — Algiers' },
              { src: BADR_IMAGES.agriModernIrrigation, label: 'Agriculture — Olive Grove Irrigation' },
              { src: BADR_IMAGES.corporateSmeMeeting, label: 'Corporate — Advisory Boardroom' },
              { src: BADR_IMAGES.individualsAdvisory, label: 'Retail — Client Consultation' },
              { src: BADR_IMAGES.careersBankingTeam, label: 'Careers — Contemporary Team' },
            ].map((img) => (
              <figure key={img.src} className="flex flex-col gap-xs">
                <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-neutral">
                  <SmartImage
                    src={img.src}
                    alt={img.label}
                    className="w-full h-48 object-cover"
                    fallbackIcon="image"
                  />
                </div>
                <figcaption className="font-label text-label-sm text-on-surface-muted">
                  {img.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
