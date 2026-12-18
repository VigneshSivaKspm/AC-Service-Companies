import React, { useEffect } from 'react';
import { X, Mail, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 flex flex-col bg-frost-white lg:hidden"
    >
      {/* Mobile Menu Top Bar */}
      <div className="flex items-center justify-between border-b border-ice-grey bg-white px-5 py-3.5">
        <a
          href="#home"
          onClick={onClose}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ice-grey bg-white p-1">
            <img
              src={BRAND.logoLocalPath}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = BRAND.logoOfficialUrl;
              }}
              alt={`${BRAND.name} official logo`}
              className="h-full w-full object-contain"
              width={28}
              height={28}
            />
          </span>
          <span className="font-heading text-lg font-bold text-arctic-navy">
            {BRAND.name}
          </span>
        </a>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ice-grey bg-frost-white text-arctic-navy"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Links */}
      <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label="Mobile Links">
        <p className="mb-3 font-tech text-xs font-medium uppercase tracking-wider text-slate-cool">
          Navigation
        </p>
        <ul className="space-y-1.5">
          {BRAND.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={onClose}
                className="flex items-center justify-between rounded-xl border border-transparent px-4 py-3 text-base font-medium text-arctic-navy transition-colors hover:border-ice-grey hover:bg-white"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-4 w-4 text-slate-cool" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-2xl border border-ice-grey bg-frost-mist p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-arctic-blue">
            Service Enquiry
          </p>
          <p className="mt-1 text-sm text-slate-deep">
            Explore air-conditioning service concepts for your home or workplace.
          </p>
          <a
            href="#contact"
            onClick={onClose}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-arctic-blue px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-arctic-navy"
          >
            <span>Request AC Service</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 border-t border-ice-grey pt-4 text-sm text-slate-cool">
          <a
            href={`mailto:${BRAND.contact.email}`}
            className="inline-flex items-center gap-2 font-medium text-arctic-navy"
          >
            <Mail className="h-4 w-4 text-aqua-fresh" aria-hidden="true" />
            <span>{BRAND.contact.email}</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
