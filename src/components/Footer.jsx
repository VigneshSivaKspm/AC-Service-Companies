import React from 'react';
import { Mail, Phone, MapPin, Clock, Share2, Globe, MessageSquare } from 'lucide-react';
import { BRAND } from '../config/brand';
import DeveloperCredit from './DeveloperCredit';

export default function Footer() {
  return (
    <footer
      data-aos="fade-in"
      className="relative overflow-hidden bg-arctic-midnight text-frost-white"
    >
      {/* Subtle airflow curved top accent */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua-fresh/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-aqua-fresh/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-leo relative py-14 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 — Brand Identity */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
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
              <div>
                <p className="font-heading text-xl font-bold text-white">{BRAND.name}</p>
                <p className="text-xs font-medium text-aqua-mint">{BRAND.tagline}</p>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-frost-white/75">
              A demonstration air-conditioning service company showcasing professional maintenance,
              installation, technical assessment and contemporary cooling solutions.
            </p>

            {/* Demo Contact Details */}
            <ul className="mt-6 space-y-2.5 text-sm text-frost-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua-fresh" aria-hidden="true" />
                <span>{BRAND.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-aqua-fresh" aria-hidden="true" />
                <span>{BRAND.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-aqua-fresh" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND.contact.email}`}
                  className="transition-colors hover:text-aqua-fresh"
                >
                  {BRAND.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-aqua-fresh" aria-hidden="true" />
                <span>{BRAND.contact.hours}</span>
              </li>
            </ul>

            <p className="mt-3 text-xs text-frost-white/55">{BRAND.contact.disclaimer}</p>
          </div>

          {/* Column 2 — AC Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-base font-semibold text-white">AC Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-frost-white/75">
              <li>
                <a href="#services" className="transition-colors hover:text-aqua-fresh">
                  General AC Service
                </a>
              </li>
              <li>
                <a href="#cleaning" className="transition-colors hover:text-aqua-fresh">
                  Deep Cleaning
                </a>
              </li>
              <li>
                <a href="#common-issues" className="transition-colors hover:text-aqua-fresh">
                  AC Repair Assessment
                </a>
              </li>
              <li>
                <a href="#installation" className="transition-colors hover:text-aqua-fresh">
                  AC Installation
                </a>
              </li>
              <li>
                <a href="#installation" className="transition-colors hover:text-aqua-fresh">
                  AC Uninstallation
                </a>
              </li>
              <li>
                <a href="#maintenance" className="transition-colors hover:text-aqua-fresh">
                  Preventive Maintenance
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 — Cooling Solutions */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-base font-semibold text-white">Cooling Solutions</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-frost-white/75">
              <li>
                <a href="#residential" className="transition-colors hover:text-aqua-fresh">
                  Residential Cooling
                </a>
              </li>
              <li>
                <a href="#commercial" className="transition-colors hover:text-aqua-fresh">
                  Commercial HVAC
                </a>
              </li>
              <li>
                <a href="#amc-plans" className="transition-colors hover:text-aqua-fresh">
                  Maintenance Programmes
                </a>
              </li>
              <li>
                <a href="#ac-systems" className="transition-colors hover:text-aqua-fresh">
                  AC System Types
                </a>
              </li>
              <li>
                <a href="#energy-awareness" className="transition-colors hover:text-aqua-fresh">
                  AC Care Information
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 — Customer Information */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-base font-semibold text-white">Customer Information</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-frost-white/75">
              <li>
                <a href="#about" className="transition-colors hover:text-aqua-fresh">
                  About Us
                </a>
              </li>
              <li>
                <a href="#process" className="transition-colors hover:text-aqua-fresh">
                  Service Process
                </a>
              </li>
              <li>
                <a href="#service-areas" className="transition-colors hover:text-aqua-fresh">
                  Service Areas
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-aqua-fresh">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-aqua-fresh">
                  Contact
                </a>
              </li>
            </ul>

            {/* Demo social placeholder icons without fabricated account links */}
            <div className="mt-6">
              <p className="font-tech text-[11px] uppercase tracking-wider text-frost-white/50">
                Social Placeholders
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <span
                  aria-label="Website placeholder icon"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-frost-white/15 bg-frost-white/5 text-frost-white/70"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                <span
                  aria-label="Messaging placeholder icon"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-frost-white/15 bg-frost-white/5 text-frost-white/70"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </span>
                <span
                  aria-label="Share placeholder icon"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-frost-white/15 bg-frost-white/5 text-frost-white/70"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Demonstration Legal Notice */}
        <div className="mt-12 rounded-2xl border border-frost-white/10 bg-frost-white/5 p-4 text-xs leading-relaxed text-frost-white/70">
          {BRAND.notices.footerLegal}
        </div>

        {/* Copyright & Legal Links */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 pb-6 text-xs text-frost-white/65 sm:flex-row">
          <p>Copyright © 2026 {BRAND.name}</p>
          <div className="flex items-center gap-5">
            <a href="#contact" className="transition-colors hover:text-aqua-fresh">
              Privacy Policy — Demo
            </a>
            <a href="#contact" className="transition-colors hover:text-aqua-fresh">
              Terms and Conditions — Demo
            </a>
          </div>
        </div>

        {/* Mandatory Legendary One Developer Attribution at Absolute Bottom */}
        <DeveloperCredit />
      </div>
    </footer>
  );
}
