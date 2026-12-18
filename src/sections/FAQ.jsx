import React from 'react';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';

export default function FAQ() {
  return (
    <section id="faq" className="section-pad bg-frost-mist/60">
      <div className="container-leo">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-aos="fade-up" className="lg:col-span-4">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Clear Answers on Services &amp; Demonstration Scope."
              description="Review twelve common questions covering AC care concepts, equipment coverage and the non-submitting demonstration scope of this website."
            />
            <div className="mt-6 rounded-2xl border border-ice-grey bg-white p-5 shadow-soft">
              <p className="font-heading text-base font-bold text-arctic-navy">
                Need Service Information?
              </p>
              <p className="mt-1.5 text-sm text-slate-cool">
                Explore the enquiry layout below to see how customer requests are structured.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-flex items-center rounded-lg bg-arctic-blue px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-arctic-navy"
              >
                Go to Enquiry Demo
              </a>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-8">
            <FAQAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
