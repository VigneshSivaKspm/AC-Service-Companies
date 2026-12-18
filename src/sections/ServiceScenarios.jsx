import React from 'react';
import { Home, Building, ArrowLeftRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const SCENARIOS = [
  {
    id: 'scenario-1',
    tag: 'Scenario 1 — Fictional Demonstration Example',
    title: 'Residential AC Maintenance',
    icon: Home,
    requirement: 'A household wants to explore routine cooling-system service and cleaning.',
    approach:
      'General equipment assessment, relevant cleaning concepts and maintenance information.',
  },
  {
    id: 'scenario-2',
    tag: 'Scenario 2 — Fictional Demonstration Example',
    title: 'Apartment AC Relocation',
    icon: ArrowLeftRight,
    requirement: 'A customer considers relocating an existing air conditioner to a new apartment.',
    approach:
      'Professional removal, equipment assessment and suitable reinstallation planning.',
  },
  {
    id: 'scenario-3',
    tag: 'Scenario 3 — Fictional Demonstration Example',
    title: 'Commercial Cooling Maintenance',
    icon: Building,
    requirement: 'An office needs to explore maintenance arrangements for multiple cooling units.',
    approach:
      'Equipment requirement review and coordinated preventive maintenance concepts.',
  },
];

export default function ServiceScenarios() {
  return (
    <section id="scenarios" className="section-pad bg-frost-white">
      <div className="container-leo">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Illustrative Use Cases"
            title="The Right Attention for Different Cooling Requirements."
            description="Three fictional demonstration scenarios illustrating how residential, apartment relocation and commercial maintenance requirements are structured."
            align="center"
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SCENARIOS.map((sc, idx) => {
            const Icon = sc.icon;
            return (
              <article
                key={sc.id}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
                className="flex flex-col justify-between rounded-2xl border border-ice-grey bg-white p-6 shadow-soft sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-aqua-pale text-arctic-blue">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-frost-mist px-3 py-1 font-tech text-[11px] font-medium text-slate-cool">
                      Illustrative Example
                    </span>
                  </div>

                  <p className="mt-4 font-tech text-[11px] font-semibold uppercase tracking-wider text-aqua-fresh">
                    {sc.tag}
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-bold text-arctic-navy">
                    {sc.title}
                  </h3>

                  <div className="mt-5 space-y-4">
                    <div className="rounded-xl bg-frost-white p-4 border border-ice-grey/70">
                      <p className="font-tech text-xs font-semibold uppercase tracking-wider text-arctic-blue">
                        Illustrative Requirement
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-deep">
                        {sc.requirement}
                      </p>
                    </div>

                    <div className="rounded-xl bg-aqua-pale/45 p-4 border border-aqua-mint/70">
                      <p className="font-tech text-xs font-semibold uppercase tracking-wider text-arctic-navy">
                        Demonstrated Approach
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-deep">
                        {sc.approach}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
