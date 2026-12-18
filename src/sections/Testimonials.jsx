import React from 'react';
import { Quote, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { TESTIMONIALS } from '../data/testimonials';
import { BRAND } from '../config/brand';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-frost-white">
      <div className="container-leo">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Demonstration Feedback Concepts"
            title="Comfort Experiences, Thoughtfully Presented."
            description="Sample perspectives highlighting how clear service categories, relocation guides and transparent information support customer understanding."
            align="center"
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="flex flex-col justify-between rounded-2xl border border-ice-grey bg-white p-6 shadow-soft"
            >
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-aqua-pale text-arctic-blue">
                  <Quote className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="mt-4 text-sm leading-relaxed text-slate-deep">{item.quote}</p>
              </div>

              <div className="mt-6 border-t border-ice-grey pt-4">
                <p className="font-heading text-base font-bold text-arctic-navy">{item.label}</p>
                <p className="font-tech text-xs text-slate-cool">{item.context}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-2 rounded-xl border border-ice-grey bg-frost-mist px-4 py-3 text-center text-xs text-slate-deep">
          <Info className="h-4 w-4 shrink-0 text-arctic-blue" aria-hidden="true" />
          <span>{BRAND.notices.testimonials}</span>
        </p>
      </div>
    </section>
  );
}
