import React from 'react';
import { SERVICE_STAGES } from '../data/serviceStages';

export default function ServiceTimeline() {
  return (
    <div className="relative">
      {/* Desktop airflow connector line */}
      <div
        className="pointer-events-none absolute left-8 right-8 top-11 hidden h-0.5 bg-gradient-to-r from-aqua-mint via-aqua-fresh to-arctic-blue lg:block"
        aria-hidden="true"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
        {SERVICE_STAGES.map((stage, index) => (
          <div
            key={stage.step}
            data-aos="fade-up"
            data-aos-delay={index * 80}
            className="relative flex flex-row items-start gap-4 rounded-2xl border border-ice-grey bg-white p-5 shadow-soft lg:flex-col lg:items-start lg:gap-4"
          >
            {/* Step badge */}
            <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-aqua-mint bg-arctic-navy font-tech text-sm font-bold text-aqua-mint shadow-sm">
              {stage.step}
            </div>

            <div>
              <h3 className="font-heading text-lg font-bold text-arctic-navy">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-cool">
                {stage.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
