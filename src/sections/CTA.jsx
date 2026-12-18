import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-arctic-navy py-16 text-white lg:py-24">
      {/* Background Contemporary Living Room Photography with Cool Overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/ac-living-hero.webp"
          alt="Contemporary sunlit living room with a sleek wall-mounted air conditioner"
          loading="lazy"
          className="h-full w-full object-cover opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-arctic-midnight/95 via-arctic-navy/90 to-arctic-blue/75"
          aria-hidden="true"
        />
      </div>

      {/* Subtle airflow curved stroke */}
      <svg
        className="pointer-events-none absolute -bottom-10 right-0 h-64 w-96 text-aqua-fresh/20"
        viewBox="0 0 400 260"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 180C120 130 220 210 380 120"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M40 220C140 170 240 250 400 160"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="container-leo relative">
        <div data-aos="fade-up" className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-aqua-fresh/35 bg-aqua-fresh/15 px-4 py-1 font-tech text-xs font-semibold uppercase tracking-wider text-aqua-mint">
            Expert Care. Exceptional Cooling.
          </span>

          <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            A Cooler Space.
            <span className="block text-aqua-mint">A More Comfortable Everyday Experience.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-frost-white/85 sm:text-lg">
            Explore professional air-conditioning service concepts, maintenance options and cooling
            solutions for your home or business.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-aqua-fresh px-6 py-3.5 text-sm font-semibold text-arctic-midnight shadow-card transition-colors hover:bg-aqua-mint"
            >
              <span>Request AC Service</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#amc-plans"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <span>Explore Maintenance Plans</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
