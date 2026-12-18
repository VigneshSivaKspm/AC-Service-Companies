import React, { useState, useEffect } from 'react';
import { Mail, Menu, X, ArrowUpRight, Wind } from 'lucide-react';
import { BRAND } from '../config/brand';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Utility Bar */}
      <div
        className={`hidden border-b border-ice-grey bg-arctic-navy text-xs text-frost-white/90 transition-all duration-300 lg:block ${
          scrolled ? 'max-h-0 overflow-hidden border-b-0 py-0 opacity-0' : 'py-2 opacity-100'
        }`}
      >
        <div className="container-leo flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2 font-medium text-aqua-mint">
              <Wind className="h-3.5 w-3.5 text-aqua-fresh" aria-hidden="true" />
              {BRAND.utilityHighlights[0]}
            </span>
            <span className="h-3 w-px bg-frost-white/20" aria-hidden="true" />
            <span className="text-frost-white/80">{BRAND.utilityHighlights[1]}</span>
          </div>
          <a
            href={`mailto:${BRAND.contact.email}`}
            className="inline-flex items-center gap-1.5 font-medium text-frost-white transition-colors hover:text-aqua-fresh"
          >
            <Mail className="h-3.5 w-3.5 text-aqua-fresh" aria-hidden="true" />
            <span>{BRAND.contact.email}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <div
        className={`border-b border-ice-grey/90 bg-frost-white/95 backdrop-blur-md transition-all duration-300 ${
          scrolled ? 'py-2.5 shadow-soft' : 'py-3.5'
        }`}
      >
        <div className="container-leo flex items-center justify-between gap-4">
          {/* Official Brand Logo + Business Name */}
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-3 rounded-lg py-0.5 focus-visible:outline-none"
            aria-label={`${BRAND.name} — Home`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ice-grey bg-white p-1 shadow-sm transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src={BRAND.logoLocalPath}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = BRAND.logoOfficialUrl;
                }}
                alt={`${BRAND.name} official logo`}
                className="h-full w-full object-contain"
                width={32}
                height={32}
              />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-heading text-lg font-bold tracking-tight text-arctic-navy sm:text-xl">
                {BRAND.name}
              </span>
              <span className="hidden text-[11px] font-medium tracking-wide text-slate-cool sm:block">
                {BRAND.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-1 xl:gap-2 lg:flex" aria-label="Primary Navigation">
            {BRAND.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-deep transition-colors hover:bg-frost-mist hover:text-arctic-blue"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-lg bg-arctic-blue px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-arctic-navy sm:inline-flex"
            >
              <span>Request AC Service</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ice-grey bg-white text-arctic-navy transition-colors hover:bg-frost-mist lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
