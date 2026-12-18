import React from 'react';
import { Info } from 'lucide-react';
import { SAMPLE_PRICING, PRICING_FACTORS } from '../data/pricing';
import { BRAND } from '../config/brand';

export default function PricingTable() {
  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-ice-grey bg-arctic-navy text-white">
                <th scope="col" className="px-6 py-4 font-heading text-sm font-semibold tracking-wide">
                  Service Concept
                </th>
                <th scope="col" className="px-6 py-4 font-heading text-sm font-semibold tracking-wide">
                  Category
                </th>
                <th scope="col" className="px-6 py-4 font-heading text-sm font-semibold tracking-wide">
                  Illustrative Sample Fee
                </th>
                <th scope="col" className="px-6 py-4 font-heading text-sm font-semibold tracking-wide">
                  Demonstration Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ice-grey text-sm">
              {SAMPLE_PRICING.map((row, idx) => (
                <tr
                  key={row.id}
                  className={idx % 2 === 0 ? 'bg-white' : 'bg-frost-white'}
                >
                  <th scope="row" className="px-6 py-4 font-heading text-base font-bold text-arctic-navy">
                    {row.service}
                  </th>
                  <td className="px-6 py-4">
                    <span className="inline-block rounded-full bg-frost-mist px-3 py-1 font-tech text-xs font-medium text-arctic-blue">
                      {row.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-heading text-lg font-bold text-arctic-blue">
                    {row.fee}
                  </td>
                  <td className="px-6 py-4 text-slate-cool">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pricing Disclaimer & Real-World Factors */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex items-start gap-3 rounded-2xl border border-amber-warm/50 bg-amber-warm/10 p-5 lg:col-span-5">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-arctic-navy" aria-hidden="true" />
          <div>
            <p className="font-heading text-base font-bold text-arctic-navy">
              Demonstration Pricing Notice
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-deep">
              {BRAND.notices.pricing}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-ice-grey bg-white p-5 lg:col-span-7">
          <p className="font-tech text-xs font-semibold uppercase tracking-wider text-arctic-blue">
            Factors That Influence Actual Service Quotations
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {PRICING_FACTORS.map((factor) => (
              <span
                key={factor}
                className="rounded-lg border border-ice-grey bg-frost-white px-3 py-1.5 text-xs font-medium text-slate-deep"
              >
                {factor}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
