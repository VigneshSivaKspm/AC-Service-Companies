import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { SERVICE_GROUPS, SERVICES } from '../data/services';

export default function Services() {
  return (
    <section id="services" className="section-pad bg-frost-white">
      <div className="container-leo">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="12 Industry-Specific Service Categories"
            title="Complete Care for Your Cooling System."
            description="Explore a comprehensive air-conditioning service portfolio covering installation, cleaning, maintenance and technical support concepts for residential and commercial environments."
          />
        </div>

        <div className="mt-14 space-y-16">
          {SERVICE_GROUPS.map((group) => {
            const groupServices = SERVICES.filter((s) => s.group === group.id);
            const featured = groupServices.filter((s) => s.featured);
            const supporting = groupServices.filter((s) => !s.featured);

            return (
              <div key={group.id} id={group.id} className="scroll-mt-24">
                <div
                  data-aos="fade-up"
                  className="mb-7 flex flex-col justify-between gap-3 border-b border-ice-grey pb-4 md:flex-row md:items-end"
                >
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-arctic-navy sm:text-3xl">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm text-slate-cool sm:text-base">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="font-tech text-xs font-semibold uppercase tracking-wider text-arctic-blue">
                    {groupServices.length} Service Concepts
                  </span>
                </div>

                {/* Featured Photography Service Layouts */}
                <div className="grid gap-6 lg:grid-cols-2">
                  {featured.map((service, idx) => (
                    <div key={service.id} data-aos="fade-up" data-aos-delay={idx * 90}>
                      <ServiceCard service={service} variant="featured" />
                    </div>
                  ))}
                </div>

                {/* Compact Supporting Service Layouts */}
                {supporting.length > 0 && (
                  <div
                    className={`mt-6 grid gap-6 ${
                      supporting.length === 3
                        ? 'md:grid-cols-3'
                        : 'md:grid-cols-2'
                    }`}
                  >
                    {supporting.map((service, idx) => (
                      <div key={service.id} data-aos="fade-up" data-aos-delay={idx * 80}>
                        <ServiceCard service={service} variant="compact" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
