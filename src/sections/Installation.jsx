import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const INSTALLATION_SERVICES = [
  'New split AC installation concepts',
  'Window AC installation concepts',
  'Commercial cooling installation concepts',
  'Existing AC relocation',
  'Uninstallation',
  'Reinstallation',
];

const INSTALLATION_CONSIDERATIONS = [
  'Property layout',
  'Appropriate installation location',
  'Manufacturer specifications',
  'Equipment compatibility',
  'Electrical requirements',
  'Drainage considerations',
  'Suitable structural support',
  'Professional installation arrangements',
];

export default function Installation() {
  return (
    <section id="installation" className="section-pad bg-frost-white">
      <div className="container-leo">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Photography Column */}
          <div data-aos="fade-up" className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-card sm:col-span-2">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/outdoor-ac.webp"
                  alt="Neatly mounted outdoor AC condenser unit on sturdy wall brackets"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-soft">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/split-ac-wall.webp"
                  alt="Level wall-mounted indoor split AC unit aligned cleanly above wall space"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-soft">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/hvac-tech-2.webp"
                  alt="Qualified AC technician performing installation line checks outdoors"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div data-aos="fade-up" data-aos-delay="120" className="lg:col-span-6">
            <SectionHeading
              eyebrow="Installation & Relocation"
              title="Professional Cooling Installation Concepts."
              description="Whether setting up a new air conditioner or relocating an existing unit to a new home or office, structured site planning helps ensure safe mounting, clean drainage and proper clearances."
            />

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-ice-grey bg-frost-mist/60 p-5">
                <h3 className="font-heading text-base font-bold text-arctic-navy">
                  Installation &amp; Relocation Scope
                </h3>
                <ul className="mt-3 space-y-2">
                  {INSTALLATION_SERVICES.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-deep">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-aqua-fresh" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-ice-grey bg-white p-5 shadow-sm">
                <h3 className="font-heading text-base font-bold text-arctic-navy">
                  Key Assessment Considerations
                </h3>
                <ul className="mt-3 space-y-2">
                  {INSTALLATION_CONSIDERATIONS.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-cool">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-arctic-blue" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-arctic-blue px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-arctic-navy"
              >
                <span>Explore AC Installation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
