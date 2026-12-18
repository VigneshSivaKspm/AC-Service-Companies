import React, { useState } from 'react';
import { Building2, Wrench, Cpu, ArrowUpRight, Info } from 'lucide-react';
import { AC_SYSTEMS } from '../data/acSystems';

export default function ACSystemSelector() {
  const [activeId, setActiveId] = useState(AC_SYSTEMS[0].id);
  const current = AC_SYSTEMS.find((item) => item.id === activeId) || AC_SYSTEMS[0];

  return (
    <div className="space-y-8">
      {/* Interactive Tab Selector */}
      <div
        role="tablist"
        aria-label="Air conditioning system types"
        className="flex flex-wrap gap-2.5"
      >
        {AC_SYSTEMS.map((sys) => {
          const isActive = sys.id === activeId;
          return (
            <button
              key={sys.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${sys.id}`}
              onClick={() => setActiveId(sys.id)}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                isActive
                  ? 'border-arctic-blue bg-arctic-blue text-white shadow-sm'
                  : 'border-ice-grey bg-white text-slate-deep hover:border-aqua-fresh hover:bg-frost-mist'
              }`}
            >
              {sys.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Selected System Panel */}
      <div
        id={`panel-${current.id}`}
        role="tabpanel"
        key={current.id}
        className="panel-fade-in grid overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-card lg:grid-cols-12"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-frost-mist lg:col-span-6 lg:aspect-auto lg:min-h-[420px]">
          <img
            src={current.image}
            alt={current.alt}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/30 bg-arctic-midnight/85 px-4 py-3 text-white backdrop-blur-sm">
            <p className="font-tech text-[11px] uppercase tracking-wider text-aqua-mint">
              Equipment Architecture Concept
            </p>
            <p className="mt-0.5 text-sm font-semibold">{current.unitArchitecture}</p>
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-aqua-pale px-3 py-1 font-tech text-xs font-medium text-arctic-blue">
              <Cpu className="h-3.5 w-3.5 text-aqua-fresh" aria-hidden="true" />
              {current.shortLabel} Overview
            </span>

            <h3 className="mt-4 font-heading text-2xl font-bold text-arctic-navy sm:text-3xl">
              {current.name}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-cool">
              {current.description}
            </p>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="flex items-center gap-2 font-tech text-xs font-semibold uppercase tracking-wider text-arctic-navy">
                  <Wrench className="h-4 w-4 text-aqua-fresh" aria-hidden="true" />
                  Common Service Categories
                </h4>
                <ul className="mt-3 space-y-2">
                  {current.commonServices.map((srv) => (
                    <li
                      key={srv}
                      className="rounded-lg border border-ice-grey bg-frost-white px-3 py-2 text-xs font-medium text-slate-deep"
                    >
                      {srv}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-2 font-tech text-xs font-semibold uppercase tracking-wider text-arctic-navy">
                  <Building2 className="h-4 w-4 text-aqua-fresh" aria-hidden="true" />
                  Suitable Property Applications
                </h4>
                <ul className="mt-3 space-y-2">
                  {current.applications.map((app) => (
                    <li
                      key={app}
                      className="rounded-lg border border-ice-grey bg-frost-white px-3 py-2 text-xs font-medium text-slate-deep"
                    >
                      {app}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ice-grey pt-5">
            <p className="flex items-center gap-1.5 text-xs text-slate-cool">
              <Info className="h-3.5 w-3.5 text-arctic-blue" aria-hidden="true" />
              <span>Model-specific service guidance applies; no brand authorisation claimed.</span>
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-arctic-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-arctic-navy"
            >
              <span>Discuss {current.shortLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
