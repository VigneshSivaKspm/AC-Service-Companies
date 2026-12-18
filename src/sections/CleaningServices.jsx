import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import CleaningComparison from '../components/CleaningComparison';

const CLEANING_AREAS = [
  'Accessible filter components',
  'Suitable indoor-unit surfaces',
  'Relevant airflow components',
  'Appropriate drainage-system review',
  'General external-unit assessment',
  'Professional maintenance documentation',
];

export default function CleaningServices() {
  return (
    <section id="cleaning" className="section-pad bg-gradient-to-b from-frost-mist/80 to-frost-white">
      <div className="container-leo">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-aos="fade-up" className="lg:col-span-6">
            <SectionHeading
              eyebrow="Professional AC Cleaning"
              title="Fresh Comfort Begins with Thoughtful Maintenance."
              description="Routine cleaning concepts focus on accessible filters, indoor surfaces and drainage paths using protective coverings and safe equipment preparation in a clean residential environment."
            />

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {CLEANING_AREAS.map((area) => (
                <div
                  key={area}
                  className="flex items-start gap-2.5 rounded-xl border border-ice-grey bg-white p-3.5 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-aqua-fresh" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-deep">{area}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-aqua-mint bg-aqua-pale/55 p-4 text-xs leading-relaxed text-slate-deep">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-arctic-blue" aria-hidden="true" />
              <p>
                Cleaning concepts emphasise safe, de-energised preparation with protective workspace
                coverings and make no claims regarding guaranteed cooling improvements, energy
                savings, air purification or health outcomes.
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-soft">
              <div className="grid sm:grid-cols-2">
                <div className="aspect-[4/3] overflow-hidden bg-frost-mist">
                  <img
                    src="/images/split-ac-indoor.webp"
                    alt="Clean wall-mounted indoor split AC prepared for accessible filter inspection"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-5">
                  <span className="inline-flex items-center gap-1.5 font-tech text-xs font-semibold uppercase tracking-wider text-arctic-blue">
                    <Sparkles className="h-3.5 w-3.5 text-aqua-fresh" aria-hidden="true" />
                    Indoor Unit Care
                  </span>
                  <p className="mt-2 font-heading text-lg font-bold text-arctic-navy">
                    Clean Surroundings, Tidy Inspection
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-cool">
                    Technicians review accessible components carefully without unsafe disassembly of
                    energised electrical sections.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="120" className="lg:col-span-6">
            <CleaningComparison />
          </div>
        </div>
      </div>
    </section>
  );
}
