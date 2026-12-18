import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

export default function ServiceCard({ service, variant = 'compact' }) {
  if (variant === 'featured') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card lg:flex-row">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-frost-mist lg:aspect-auto lg:w-[46%]">
          <img
            src={service.image}
            alt={service.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-lg bg-arctic-midnight/85 px-2.5 py-1 font-tech text-xs font-semibold text-aqua-mint backdrop-blur-sm">
            {service.number}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <h4 className="font-heading text-xl font-bold text-arctic-navy sm:text-2xl">
              {service.title}
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-cool">{service.summary}</p>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs font-medium text-slate-deep">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-aqua-fresh" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-ice-grey pt-4">
            <span className="font-tech text-xs text-slate-cool">Illustrative Service Concept</span>
            <a
              href="#contact"
              className="inline-flex items-center gap-1 text-sm font-semibold text-arctic-blue transition-colors hover:text-arctic-navy"
            >
              <span>Enquire</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-ice-grey bg-white p-6 shadow-soft transition-all duration-300 hover:border-aqua-fresh/60 hover:shadow-card">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-frost-mist font-tech text-xs font-semibold text-arctic-blue">
            {service.number}
          </span>
          <a
            href="#contact"
            aria-label={`Enquire about ${service.title}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-ice-grey text-slate-cool transition-colors group-hover:border-arctic-blue group-hover:bg-arctic-blue group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <h4 className="mt-4 font-heading text-lg font-bold text-arctic-navy">{service.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-slate-cool">{service.summary}</p>
        <ul className="mt-4 space-y-1.5">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2 text-xs text-slate-deep">
              <span className="h-1.5 w-1.5 rounded-full bg-aqua-fresh" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
