import React from 'react';
import { Lightbulb, ShieldAlert, Check } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const CARE_CONSIDERATIONS = [
  'Follow manufacturer operating instructions.',
  'Review recommended filter-care requirements.',
  'Keep appropriate airflow areas unobstructed.',
  'Consider suitable room insulation and shading.',
  'Avoid operating damaged electrical equipment.',
  'Arrange professional assessment for unusual system behaviour.',
  'Follow equipment-specific maintenance requirements.',
];

export default function EnergyAwareness() {
  return (
    <section id="energy-awareness" className="section-pad bg-aqua-pale/45">
      <div className="container-leo">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div data-aos="fade-up" className="lg:col-span-7">
            <SectionHeading
              eyebrow="AC Care & Energy Awareness"
              title="Thoughtful Cooling, Every Day."
              description="Practical, responsible habits support everyday equipment care. Actual electricity usage depends on equipment characteristics, room size, outdoor weather, operating conditions and individual usage."
            />

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {CARE_CONSIDERATIONS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-ice-grey bg-white p-4 shadow-sm"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-aqua-pale text-arctic-blue">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-slate-deep">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-aos="fade-up" data-aos-delay="120" className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-card">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/climate-control.webp"
                  alt="Modern digital wall climate thermostat interface"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 font-heading text-lg font-bold text-arctic-navy">
                  <Lightbulb className="h-5 w-5 text-aqua-fresh" aria-hidden="true" />
                  <span>Balanced Expectations</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-cool">
                  Good equipment care focuses on safety, manufacturer guidance and unobstructed
                  airflow rather than guaranteed energy-bill percentages or fixed temperature claims.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-amber-warm/50 bg-white p-4 text-xs leading-relaxed text-slate-deep">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-warm" aria-hidden="true" />
              <p>
                Always switch off and seek qualified professional evaluation if you notice unusual
                noises, burning smells, water near electrical points or repeated system shutdowns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
