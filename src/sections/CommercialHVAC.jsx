import React from 'react';
import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const COMMERCIAL_APPLICATIONS = [
  'Corporate offices',
  'Retail showrooms',
  'Restaurants and cafés',
  'Hotels',
  'Educational institutions',
  'Commercial complexes',
  'Professional workspaces',
];

const COMMERCIAL_SERVICES = [
  'Cooling-system assessment',
  'Maintenance coordination',
  'Multi-unit AC service planning',
  'Commercial installation concepts',
  'System condition review',
  'Preventive maintenance arrangements',
];

export default function CommercialHVAC() {
  return (
    <section id="commercial" className="section-pad bg-arctic-navy text-frost-white">
      <div className="container-leo">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-aos="fade-up" className="lg:col-span-6">
            <SectionHeading
              eyebrow="Commercial HVAC & Cooling"
              title="Comfort That Supports Your Workplace."
              description="From ceiling cassette units in retail showrooms to multi-zone ducted systems across modern offices, structured service planning keeps workplace equipment organised and reliable."
              dark
            />

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <h3 className="flex items-center gap-2 font-heading text-base font-bold text-white">
                  <Building2 className="h-4 w-4 text-aqua-fresh" aria-hidden="true" />
                  <span>Commercial Environments</span>
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-frost-white/80">
                  {COMMERCIAL_APPLICATIONS.map((app) => (
                    <li key={app} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-aqua-fresh" aria-hidden="true" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <h3 className="font-heading text-base font-bold text-white">
                  Illustrative Commercial Services
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-frost-white/80">
                  {COMMERCIAL_SERVICES.map((srv) => (
                    <li key={srv} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-aqua-fresh" aria-hidden="true" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-aqua-fresh px-6 py-3.5 text-sm font-semibold text-arctic-midnight transition-colors hover:bg-aqua-mint"
              >
                <span>Explore Commercial Cooling Solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Architectural Commercial Photography Grid */}
          <div data-aos="fade-left" className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-arctic-midnight sm:col-span-2">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/modern-office.webp"
                  alt="Modern sunlit corporate office interior with balanced workspace cooling"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-arctic-midnight">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/cassette-office.webp"
                  alt="Commercial office room cooled by recessed ceiling cassette air conditioners"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-arctic-midnight">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/rooftop-hvac.webp"
                  alt="Rooftop commercial HVAC condenser infrastructure"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
