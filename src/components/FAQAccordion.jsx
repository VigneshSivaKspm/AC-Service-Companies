import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/faqs';

export default function FAQAccordion() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {FAQS.map((faq, index) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              isOpen
                ? 'border-arctic-blue/40 bg-white shadow-soft'
                : 'border-ice-grey bg-white/80 hover:border-aqua-fresh/60'
            }`}
          >
            <h3>
              <button
                type="button"
                id={`faq-trigger-${faq.id}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${faq.id}`}
                onClick={() => toggle(faq.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <span className="flex items-start gap-3">
                  <span className="mt-0.5 font-tech text-xs font-semibold text-aqua-fresh">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-heading text-base font-bold text-arctic-navy sm:text-lg">
                    {faq.question}
                  </span>
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-arctic-blue transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${faq.id}`}
              role="region"
              aria-labelledby={`faq-trigger-${faq.id}`}
              hidden={!isOpen}
              className="border-t border-ice-grey/70 bg-frost-white/60 px-5 py-4 text-sm leading-relaxed text-slate-deep sm:px-6 sm:pl-12"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
