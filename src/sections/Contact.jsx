import React from 'react';
import { MapPin, Phone, Mail, Clock, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoServiceEnquiry from '../components/DemoServiceEnquiry';
import { BRAND } from '../config/brand';

export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-frost-white">
      <div className="container-leo">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Contact & Service Enquiry Demo"
            title="Let's Discuss Your Cooling Requirements."
            description="Review the demonstration contact details and non-submitting service enquiry layout below."
          />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact Placeholders + Static Location Card */}
          <div data-aos="fade-up" className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-ice-grey bg-white p-6 shadow-soft sm:p-7">
              <div className="flex items-center gap-3 border-b border-ice-grey pb-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ice-grey bg-frost-white p-1.5">
                  <img
                    src={BRAND.logoLocalPath}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = BRAND.logoOfficialUrl;
                    }}
                    alt={`${BRAND.name} official logo`}
                    className="h-full w-full object-contain"
                    width={32}
                    height={32}
                  />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-arctic-navy">{BRAND.name}</h3>
                  <p className="text-xs font-medium text-arctic-blue">{BRAND.tagline}</p>
                </div>
              </div>

              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-aqua-fresh" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-arctic-navy">Address (Placeholder)</p>
                    <p className="text-slate-cool">{BRAND.contact.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-aqua-fresh" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-arctic-navy">Phone (Placeholder)</p>
                    <p className="text-slate-cool">{BRAND.contact.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-aqua-fresh" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-arctic-navy">Email (Sample)</p>
                    <a
                      href={`mailto:${BRAND.contact.email}`}
                      className="text-arctic-blue hover:underline"
                    >
                      {BRAND.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-aqua-fresh" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-arctic-navy">Business Hours (Placeholder)</p>
                    <p className="text-slate-cool">{BRAND.contact.hours}</p>
                  </div>
                </li>
              </ul>

              <p className="mt-5 flex items-start gap-2 rounded-xl bg-frost-mist px-3.5 py-2.5 text-xs text-slate-deep">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-arctic-blue" aria-hidden="true" />
                <span>{BRAND.contact.disclaimer}</span>
              </p>
            </div>

            {/* Static Location Placeholder instead of live map */}
            <div className="overflow-hidden rounded-2xl border border-ice-grey bg-gradient-to-br from-frost-mist via-white to-aqua-pale/60 p-6 shadow-soft">
              <p className="font-tech text-xs font-semibold uppercase tracking-wider text-arctic-blue">
                Static Location Placeholder
              </p>
              <h4 className="mt-1 font-heading text-lg font-bold text-arctic-navy">
                Sample AC Service Centre — Tamil Nadu, India
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-cool">
                Live maps, geolocation and distance calculators are intentionally omitted from this
                frontend-only demonstration.
              </p>
              <div className="mt-4 flex h-32 items-center justify-center rounded-xl border border-dashed border-arctic-blue/30 bg-white/70">
                <div className="text-center">
                  <MapPin className="mx-auto h-6 w-6 text-arctic-blue" aria-hidden="true" />
                  <p className="mt-1.5 font-tech text-xs font-medium text-arctic-navy">
                    Tamil Nadu Regional Service Concept
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Non-submitting Demo Service Enquiry */}
          <div data-aos="fade-up" data-aos-delay="120" className="lg:col-span-7">
            <DemoServiceEnquiry />
          </div>
        </div>
      </div>
    </section>
  );
}
