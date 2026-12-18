import React from 'react';
import { Info } from 'lucide-react';
import { BRAND } from '../config/brand';

const STATS = [
  { figure: '12+', label: 'AC Service Categories' },
  { figure: '6+', label: 'AC System Concepts' },
  { figure: '15+', label: 'Illustrative Service Locations' },
  { figure: '20+', label: 'Example Technical Team Size' },
  { figure: '10+ Years', label: 'Illustrative Industry Experience' },
];

export default function BrandStats() {
  return (
    <section
      aria-label="Sample Business Capabilities"
      className="relative overflow-hidden bg-arctic-midnight py-16 text-frost-white lg:py-20"
    >
      <div
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-aqua-fresh/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-leo relative">
        <div data-aos="fade-up" className="text-center">
          <span className="font-tech text-xs font-semibold uppercase tracking-widest text-aqua-mint">
            Sample Business Capabilities
          </span>
          <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
            Illustrative Demonstration Metrics
          </h2>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-10 grid grid-cols-2 gap-6 divide-y divide-white/10 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center px-4 pt-4 text-center lg:pt-0">
              <span className="font-heading text-4xl font-extrabold tracking-tight text-aqua-fresh sm:text-5xl">
                {stat.figure}
              </span>
              <span className="mt-2 text-sm font-medium text-frost-white/85">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 flex max-w-3xl items-start justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-xs text-frost-white/75">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-aqua-mint" aria-hidden="true" />
          <span>{BRAND.notices.stats}</span>
        </p>
      </div>
    </section>
  );
}
