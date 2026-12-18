import React, { useState } from 'react';
import { SlidersHorizontal, Info } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function CleaningComparison() {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <div className="rounded-2xl border border-ice-grey bg-white p-5 shadow-card sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
        <div>
          <span className="font-tech text-xs font-semibold uppercase tracking-wider text-arctic-blue">
            Filter Care Concept Comparison
          </span>
          <h3 className="font-heading text-lg font-bold text-arctic-navy">
            Illustrative Dusty vs. Cleaned Filter Component
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSliderPos(15)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              sliderPos <= 30
                ? 'bg-arctic-navy text-white'
                : 'bg-frost-mist text-slate-deep hover:bg-ice-grey'
            }`}
          >
            Dusty Filter
          </button>
          <button
            type="button"
            onClick={() => setSliderPos(85)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              sliderPos >= 70
                ? 'bg-aqua-fresh text-white'
                : 'bg-frost-mist text-slate-deep hover:bg-ice-grey'
            }`}
          >
            Cleaned Filter
          </button>
        </div>
      </div>

      {/* Interactive Split Comparison Viewport */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-ice-grey bg-frost-mist select-none">
        {/* Base Image: Illustrative Cleaned Filter */}
        <img
          src="/images/filter-clean.webp"
          alt="Illustrative cleaned air-conditioning filter mesh"
          className="h-full w-full object-cover"
          loading="lazy"
        />

        {/* Overlay Image: Illustrative Dusty Filter */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <img
            src="/images/filter-dusty.webp"
            alt="Illustrative dusty air-conditioning mesh filter before routine cleaning"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Vertical Divider */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_10px_rgba(16,43,64,0.5)]"
          style={{ left: `${sliderPos}%` }}
          aria-hidden="true"
        >
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-arctic-blue text-white shadow-md">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-arctic-midnight/80 px-2.5 py-1 font-tech text-[11px] font-medium text-white backdrop-blur-sm">
          Illustrative Dusty Filter
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-aqua-fresh/95 px-2.5 py-1 font-tech text-[11px] font-medium text-white shadow-sm">
          Illustrative Cleaned Filter
        </span>
      </div>

      {/* Accessible Range Control */}
      <div className="mt-4">
        <label htmlFor="cleaning-slider" className="sr-only">
          Adjust comparison between illustrative dusty filter and cleaned filter
        </label>
        <input
          id="cleaning-slider"
          type="range"
          min={5}
          max={95}
          value={sliderPos}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-ice-grey accent-arctic-blue"
        />
      </div>

      <p className="mt-3 flex items-start gap-2 rounded-xl bg-frost-mist px-3.5 py-2.5 text-xs text-slate-deep">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-arctic-blue" aria-hidden="true" />
        <span>{BRAND.notices.cleaning}</span>
      </p>
    </div>
  );
}
