import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';

export default function MaintenancePlanCard({ plan }) {
  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 sm:p-8 ${
        plan.highlighted
          ? 'border-arctic-blue bg-arctic-navy text-white shadow-elevated'
          : 'border-ice-grey bg-white text-slate-deep shadow-soft hover:border-aqua-fresh/70 hover:shadow-card'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 font-tech text-[11px] font-semibold uppercase tracking-wider ${
              plan.highlighted
                ? 'bg-aqua-fresh/20 text-aqua-mint'
                : 'bg-aqua-pale text-arctic-blue'
            }`}
          >
            {plan.badge}
          </span>
        </div>

        <h3
          className={`mt-5 font-heading text-2xl font-bold ${
            plan.highlighted ? 'text-white' : 'text-arctic-navy'
          }`}
        >
          {plan.name}
        </h3>
        <p
          className={`mt-1 text-sm font-medium ${
            plan.highlighted ? 'text-aqua-mint' : 'text-arctic-blue'
          }`}
        >
          {plan.audience}
        </p>

        <p
          className={`mt-4 text-sm leading-relaxed ${
            plan.highlighted ? 'text-frost-white/80' : 'text-slate-cool'
          }`}
        >
          {plan.description}
        </p>

        <div
          className={`my-6 h-px ${plan.highlighted ? 'bg-white/15' : 'bg-ice-grey'}`}
          aria-hidden="true"
        />

        <p
          className={`font-tech text-xs font-semibold uppercase tracking-wider ${
            plan.highlighted ? 'text-aqua-mint' : 'text-arctic-navy'
          }`}
        >
          Illustrative Scope Inclusions
        </p>

        <ul className="mt-4 space-y-3">
          {plan.inclusions.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm">
              <span
                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  plan.highlighted ? 'bg-aqua-fresh/25 text-aqua-mint' : 'bg-aqua-pale text-arctic-blue'
                }`}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className={plan.highlighted ? 'text-frost-white/90' : 'text-slate-deep'}>
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 pt-2">
        <p
          className={`mb-4 text-xs ${
            plan.highlighted ? 'text-frost-white/65' : 'text-slate-cool'
          }`}
        >
          {plan.scopeNote}
        </p>
        <a
          href="#contact"
          className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
            plan.highlighted
              ? 'bg-aqua-fresh text-arctic-midnight hover:bg-aqua-mint'
              : 'bg-arctic-blue text-white hover:bg-arctic-navy'
          }`}
        >
          <span>Discuss {plan.name}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
