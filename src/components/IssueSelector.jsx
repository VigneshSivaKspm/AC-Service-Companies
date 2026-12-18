import React, { useState } from 'react';
import { AlertCircle, ArrowUpRight, ClipboardCheck, ShieldAlert } from 'lucide-react';
import { COMMON_ISSUES } from '../data/commonIssues';

export default function IssueSelector() {
  const [selectedId, setSelectedId] = useState(COMMON_ISSUES[0].id);
  const selected = COMMON_ISSUES.find((issue) => issue.id === selectedId) || COMMON_ISSUES[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Concern Selection Grid */}
      <div
        className="grid gap-3 sm:grid-cols-2 lg:col-span-6"
        role="listbox"
        aria-label="Common AC concern categories"
      >
        {COMMON_ISSUES.map((issue) => {
          const active = issue.id === selectedId;
          return (
            <button
              key={issue.id}
              type="button"
              role="option"
              aria-selected={active}
              onClick={() => setSelectedId(issue.id)}
              className={`flex flex-col items-start justify-between rounded-xl border p-4 text-left transition-all ${
                active
                  ? 'border-arctic-blue bg-arctic-blue text-white shadow-soft'
                  : 'border-ice-grey bg-white text-arctic-navy hover:border-aqua-fresh hover:bg-frost-mist/60'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`font-tech text-[11px] font-semibold uppercase tracking-wider ${
                    active ? 'text-aqua-mint' : 'text-aqua-fresh'
                  }`}
                >
                  {issue.shortLabel}
                </span>
                <AlertCircle
                  className={`h-4 w-4 shrink-0 ${active ? 'text-aqua-mint' : 'text-slate-cool/60'}`}
                  aria-hidden="true"
                />
              </div>
              <span className="mt-2 font-heading text-base font-bold leading-snug">
                {issue.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Concern Details */}
      <div
        key={selected.id}
        className="panel-fade-in flex flex-col justify-between rounded-2xl border border-ice-grey bg-white p-6 shadow-card sm:p-8 lg:col-span-6"
      >
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-warm/15 px-3.5 py-1 text-xs font-semibold text-arctic-navy">
            <ShieldAlert className="h-3.5 w-3.5 text-amber-warm" aria-hidden="true" />
            <span>General Issue Information — Not a Technical Diagnosis</span>
          </div>

          <h3 className="mt-4 font-heading text-2xl font-bold text-arctic-navy sm:text-3xl">
            {selected.title}
          </h3>

          <p className="mt-3 text-base leading-relaxed text-slate-cool">
            {selected.explanation}
          </p>

          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-ice-grey bg-frost-white p-4">
              <p className="font-tech text-xs font-semibold uppercase tracking-wider text-arctic-blue">
                Relevant Demonstration Service Category
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-arctic-navy">
                {selected.serviceCategory}
              </p>
            </div>

            <div className="rounded-xl border border-aqua-mint bg-aqua-pale/50 p-4">
              <p className="flex items-center gap-2 font-tech text-xs font-semibold uppercase tracking-wider text-arctic-navy">
                <ClipboardCheck className="h-4 w-4 text-aqua-fresh" aria-hidden="true" />
                Professional Assessment Recommendation
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-deep">
                {selected.recommendation}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ice-grey pt-5">
          <p className="text-xs text-slate-cool">
            Do not open electrical enclosures or disassemble equipment yourself.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-arctic-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-arctic-navy"
          >
            <span>Service Enquiry</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
