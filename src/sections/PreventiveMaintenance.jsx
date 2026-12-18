import React from 'react';
import { ArrowRight, CalendarClock, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const MAINTENANCE_AREAS = [
  'Filter condition review',
  'General equipment inspection',
  'Cooling-performance assessment',
  'Drainage review',
  'Noise and operational observation',
  'Manufacturer-recommended service considerations',
];

const INTERVAL_FACTORS = [
  'Manufacturer guidance',
  'Equipment type',
  'Frequency of use',
  'Operating environment',
  'Equipment condition',
  'Professional recommendations',
];

export default function PreventiveMaintenance() {
  return (
    <section id="maintenance" className="section-pad bg-frost-mist">
      <div className="container-leo">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-aos="fade-up" className="lg:col-span-6">
            <SectionHeading
              eyebrow="Preventive Care Concepts"
              title="Care for Your AC Before Problems Develop."
              description="Proactive equipment reviews help households and workplaces understand system condition early. Required maintenance intervals are never one-size-fits-all and depend on your unit and usage."
            />

            <div className="mt-7">
              <h3 className="font-heading text-lg font-bold text-arctic-navy">
                Maintenance Concept Areas
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {MAINTENANCE_AREAS.map((area) => (
                  <div
                    key={area}
                    className="flex items-start gap-2.5 rounded-xl border border-ice-grey bg-white p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-aqua-fresh" aria-hidden="true" />
                    <span className="text-sm font-medium text-slate-deep">{area}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-ice-grey bg-white p-5 shadow-soft">
              <div className="flex items-center gap-2 font-heading text-base font-bold text-arctic-navy">
                <CalendarClock className="h-5 w-5 text-arctic-blue" aria-hidden="true" />
                <span>What Determines Maintenance Intervals?</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {INTERVAL_FACTORS.map((factor) => (
                  <span
                    key={factor}
                    className="rounded-lg bg-aqua-pale/70 px-3 py-1.5 text-xs font-semibold text-arctic-navy"
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <a
                href="#amc-plans"
                className="inline-flex items-center gap-2 rounded-xl bg-arctic-blue px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-arctic-navy"
              >
                <span>Explore Maintenance Solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="120" className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-elevated">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/tech-inspect.webp"
                  alt="Technician conducting a preventive AC system inspection in a clean room"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="grid grid-cols-2 divide-x divide-ice-grey border-t border-ice-grey bg-frost-white p-5">
                <div className="pr-4">
                  <p className="font-tech text-xs uppercase tracking-wider text-arctic-blue">
                    Observation Focus
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-arctic-navy">
                    Airflow, Drainage &amp; Controls
                  </p>
                </div>
                <div className="pl-4">
                  <p className="font-tech text-xs uppercase tracking-wider text-arctic-blue">
                    Schedule Basis
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-arctic-navy">
                    Equipment &amp; Usage Specific
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
