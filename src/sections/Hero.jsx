import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Wind } from 'lucide-react';
import { BRAND } from '../config/brand';

const HERO_HIGHLIGHTS = [
  'AC Installation',
  'AC Repair',
  'Preventive Maintenance',
  'Residential & Commercial Solutions',
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-frost-white via-frost-mist/60 to-frost-white pb-14 pt-8 lg:pb-24 lg:pt-14"
    >
      {/* Subtle airflow-inspired decorative SVG curves */}
      <svg
        className="pointer-events-none absolute -right-24 top-0 h-[440px] w-[620px] text-aqua-fresh/15 animate-airflow-line"
        viewBox="0 0 600 440"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 80C160 40 280 140 440 90C520 65 565 40 590 25"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M40 135C185 95 305 190 465 140C535 118 575 95 595 80"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M70 190C215 150 325 240 485 190C550 170 580 150 600 135"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>

      <div className="container-leo relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Asymmetric Left Content */}
          <div className="lg:col-span-6">
            <div className="animate-hero-reveal inline-flex items-center gap-2 rounded-full border border-ice-grey bg-white px-4 py-1.5 shadow-sm">
              <Wind className="h-4 w-4 text-aqua-fresh" aria-hidden="true" />
              <span className="font-tech text-xs font-semibold uppercase tracking-wider text-arctic-blue">
                {BRAND.name} · {BRAND.tagline}
              </span>
            </div>

            <h1 className="animate-hero-reveal mt-5 font-heading text-4xl font-extrabold tracking-tight text-arctic-navy sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Perfect Comfort Starts
              <span className="block text-arctic-blue">with Better AC Care.</span>
            </h1>

            <p className="animate-hero-reveal-delay-1 mt-5 max-w-xl text-base leading-relaxed text-slate-cool sm:text-lg">
              Discover professional air-conditioning service concepts, from installation and
              cleaning to maintenance and cooling-system support, designed around comfortable homes
              and workplaces.
            </p>

            {/* Staggered CTAs */}
            <div className="animate-hero-reveal-delay-2 mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-xl bg-arctic-blue px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all hover:bg-arctic-navy"
              >
                <span>Explore AC Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#service-finder"
                className="inline-flex items-center gap-2 rounded-xl border border-ice-grey bg-white px-6 py-3.5 text-sm font-semibold text-arctic-navy transition-all hover:border-arctic-blue hover:bg-frost-mist"
              >
                <span>Find Your Service</span>
              </a>
            </div>

            {/* Supporting Highlights */}
            <ul className="animate-hero-reveal-delay-2 mt-9 grid grid-cols-1 gap-3 border-t border-ice-grey pt-6 sm:grid-cols-2">
              {HERO_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-deep">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-aqua-fresh" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Asymmetric Right Photographic Composition */}
          <div className="animate-hero-reveal-delay-1 lg:col-span-6">
            <div className="relative">
              {/* Primary Living Room + Split AC Photograph */}
              <div className="overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-elevated">
                <div className="aspect-[16/11] w-full overflow-hidden">
                  <img
                    src="/images/ac-living-hero.webp"
                    alt="Contemporary sunlit living room featuring a wall-mounted split air conditioner"
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                  />
                </div>
              </div>

              {/* Overlapping Technician Inspection Inset Card */}
              <div className="mt-4 overflow-hidden rounded-2xl border border-ice-grey bg-white p-3 shadow-card sm:absolute sm:-bottom-7 sm:-left-6 sm:mt-0 sm:w-[290px]">
                <div className="flex items-center gap-3.5">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-frost-mist">
                    <img
                      src="/images/tech-inspect.webp"
                      alt="AC technician inspecting an indoor split air conditioner unit"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1 font-tech text-[11px] font-semibold uppercase tracking-wider text-aqua-fresh">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Service Concept
                    </span>
                    <p className="mt-0.5 font-heading text-sm font-bold text-arctic-navy">
                      Thoughtful Indoor Inspection
                    </p>
                    <p className="mt-0.5 text-xs text-slate-cool">
                      Clean residential &amp; commercial care standards
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
