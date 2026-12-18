import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const ADVANTAGES = [
  {
    title: 'Comprehensive Service Categories',
    description: 'Explore different AC service, installation and maintenance concepts.',
  },
  {
    title: 'Clear Issue Information',
    description: 'Understand common cooling concerns and the importance of suitable assessment.',
  },
  {
    title: 'Maintenance-Focused Approach',
    description: 'Discover general preventive maintenance and equipment-care considerations.',
  },
  {
    title: 'Residential and Commercial Concepts',
    description: 'Service presentations for different household and business requirements.',
  },
  {
    title: 'Transparent Price Presentation',
    description: 'Clearly labelled illustrative service fees and quotation considerations.',
  },
  {
    title: 'Customer-Focused Experience',
    description: 'An organised website designed around service discovery and professional enquiries.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-pad bg-frost-mist/70">
      <div className="container-leo">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-aos="fade-up" className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-elevated">
              <div className="aspect-[4/4.3] w-full overflow-hidden">
                <img
                  src="/images/hvac-tech-2.webp"
                  alt="Technician conducting outdoor cooling-system inspection with gauges"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-ice-grey bg-white p-5">
                <p className="font-tech text-xs font-semibold uppercase tracking-wider text-arctic-blue">
                  Service Clarity First
                </p>
                <p className="mt-1 font-heading text-lg font-bold text-arctic-navy">
                  Informative &amp; Honest Presentation
                </p>
              </div>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="120" className="lg:col-span-7">
            <SectionHeading
              eyebrow="Why Choose LEO AC Services"
              title="Better Service Discovery. Greater Peace of Mind."
              description="Built around practical clarity so homeowners and workplace teams can explore cooling-care concepts without exaggerated claims."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ADVANTAGES.map((adv) => (
                <div
                  key={adv.title}
                  className="rounded-2xl border border-ice-grey bg-white p-5 shadow-soft transition-colors hover:border-aqua-fresh/70"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-aqua-fresh"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-heading text-base font-bold text-arctic-navy">
                        {adv.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-cool">
                        {adv.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
