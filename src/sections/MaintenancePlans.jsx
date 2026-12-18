import React from 'react';
import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import MaintenancePlanCard from '../components/MaintenancePlanCard';
import { MAINTENANCE_PLANS } from '../data/maintenancePlans';
import { BRAND } from '../config/brand';

const COMPARISON_ROWS = [
  {
    feature: 'Intended Equipment Scope',
    essential: 'Individual residential AC unit',
    comfort: 'Multi-room home / apartment units',
    business: 'Office, retail & multi-unit commercial spaces',
  },
  {
    feature: 'Planned Maintenance Concept',
    essential: 'Single routine service review',
    comfort: 'Multiple seasonal care visits',
    business: 'Scheduled commercial coordination',
  },
  {
    feature: 'Drainage & Airflow Check',
    essential: 'Basic visual check',
    comfort: 'Structured seasonal check',
    business: 'Multi-zone & cassette/ducted review',
  },
  {
    feature: 'Documentation & Planning',
    essential: 'General maintenance summary',
    comfort: 'Schedule discussion & reminder notes',
    business: 'Commercial service documentation concept',
  },
];

export default function MaintenancePlans() {
  return (
    <section id="amc-plans" className="section-pad bg-frost-white">
      <div className="container-leo">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Annual Maintenance Concepts"
            title="Explore Ongoing Cooling Care."
            description="Compare three illustrative maintenance programme concepts structured around individual units, family homes and commercial workplaces."
            align="center"
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {MAINTENANCE_PLANS.map((plan, idx) => (
            <div key={plan.id} data-aos="fade-up" data-aos-delay={idx * 90} className="flex">
              <MaintenancePlanCard plan={plan} />
            </div>
          ))}
        </div>

        {/* Visually Aligned Scope Comparison Table */}
        <div data-aos="fade-up" className="mt-12 overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-soft">
          <div className="border-b border-ice-grey bg-frost-mist px-6 py-4">
            <h3 className="font-heading text-lg font-bold text-arctic-navy">
              Programme Scope Comparison
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ice-grey bg-frost-white text-arctic-navy">
                  <th scope="col" className="px-6 py-3.5 font-heading font-semibold">
                    Scope Dimension
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-heading font-semibold">
                    Essential Care
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-heading font-semibold text-arctic-blue">
                    Comfort Care
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-heading font-semibold">
                    Business Care
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ice-grey">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row" className="px-6 py-3.5 font-semibold text-arctic-navy">
                      {row.feature}
                    </th>
                    <td className="px-6 py-3.5 text-slate-cool">{row.essential}</td>
                    <td className="bg-aqua-pale/25 px-6 py-3.5 font-medium text-slate-deep">
                      {row.comfort}
                    </td>
                    <td className="px-6 py-3.5 text-slate-cool">{row.business}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-6 flex items-start justify-center gap-2 rounded-xl border border-amber-warm/40 bg-amber-warm/10 px-4 py-3 text-center text-xs text-slate-deep">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-arctic-navy" aria-hidden="true" />
          <span>{BRAND.notices.amc}</span>
        </p>
      </div>
    </section>
  );
}
