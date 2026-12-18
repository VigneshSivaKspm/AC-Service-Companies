import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowRight, Info, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/services';
import { BRAND } from '../config/brand';

const AC_TYPES = [
  'Split AC',
  'Window AC',
  'Cassette AC',
  'Ducted AC',
  'Central Cooling System',
  'Not Sure',
];

const REQUIREMENTS = [
  'General Service',
  'Deep Cleaning',
  'Reduced Cooling',
  'Water Leakage',
  'Installation',
  'Uninstallation',
  'Maintenance Enquiry',
  'Other Issue',
];

const PROPERTY_TYPES = ['Home', 'Apartment', 'Office', 'Commercial Property'];

export default function ServiceFinder() {
  const [acType, setAcType] = useState('Split AC');
  const [requirement, setRequirement] = useState('General Service');
  const [propertyType, setPropertyType] = useState('Home');
  const [hasSearched, setHasSearched] = useState(false);

  const matchedServices = useMemo(() => {
    const exact = SERVICES.filter(
      (s) =>
        (s.acTypes.includes(acType) || acType === 'Not Sure') &&
        s.requirements.includes(requirement) &&
        s.propertyTypes.includes(propertyType)
    );

    if (exact.length >= 2) return exact.slice(0, 4);

    const partial = SERVICES.filter(
      (s) =>
        s.requirements.includes(requirement) ||
        (s.acTypes.includes(acType) && s.propertyTypes.includes(propertyType))
    );
    return partial.slice(0, 4);
  }, [acType, requirement, propertyType]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setHasSearched(true);
  };

  return (
    <div className="rounded-2xl border border-ice-grey bg-white p-6 shadow-card sm:p-8 lg:p-10">
      <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:items-end">
        <div>
          <label
            htmlFor="finder-ac-type"
            className="block font-tech text-xs font-semibold uppercase tracking-wider text-arctic-navy"
          >
            AC Type
          </label>
          <select
            id="finder-ac-type"
            value={acType}
            onChange={(e) => {
              setAcType(e.target.value);
              setHasSearched(true);
            }}
            className="mt-2 w-full rounded-xl border border-ice-grey bg-frost-white px-4 py-3 text-sm font-medium text-slate-deep transition-colors focus:border-arctic-blue focus:outline-none"
          >
            {AC_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="finder-requirement"
            className="block font-tech text-xs font-semibold uppercase tracking-wider text-arctic-navy"
          >
            Service Requirement
          </label>
          <select
            id="finder-requirement"
            value={requirement}
            onChange={(e) => {
              setRequirement(e.target.value);
              setHasSearched(true);
            }}
            className="mt-2 w-full rounded-xl border border-ice-grey bg-frost-white px-4 py-3 text-sm font-medium text-slate-deep transition-colors focus:border-arctic-blue focus:outline-none"
          >
            {REQUIREMENTS.map((req) => (
              <option key={req} value={req}>
                {req}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="finder-property"
            className="block font-tech text-xs font-semibold uppercase tracking-wider text-arctic-navy"
          >
            Property Type
          </label>
          <select
            id="finder-property"
            value={propertyType}
            onChange={(e) => {
              setPropertyType(e.target.value);
              setHasSearched(true);
            }}
            className="mt-2 w-full rounded-xl border border-ice-grey bg-frost-white px-4 py-3 text-sm font-medium text-slate-deep transition-colors focus:border-arctic-blue focus:outline-none"
          >
            {PROPERTY_TYPES.map((prop) => (
              <option key={prop} value={prop}>
                {prop}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex h-[46px] items-center justify-center gap-2 rounded-xl bg-arctic-blue px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-arctic-navy"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>Find Relevant Services</span>
        </button>
      </form>

      {/* Results Area */}
      <div className="mt-7 border-t border-ice-grey pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-arctic-navy">
            <SlidersHorizontal className="h-4 w-4 text-aqua-fresh" aria-hidden="true" />
            <span>
              {hasSearched ? 'Illustrative Service Matches' : 'Suggested Service Categories'} for{' '}
              <span className="text-arctic-blue">{acType}</span> · {requirement} ({propertyType})
            </span>
          </div>
          <a
            href="#services"
            className="inline-flex items-center gap-1 text-xs font-semibold text-arctic-blue hover:text-arctic-navy"
          >
            <span>Browse all 12 service categories</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {matchedServices.map((service) => (
            <a
              key={service.id}
              href={`#${service.group}`}
              className="group flex flex-col justify-between rounded-xl border border-ice-grey bg-frost-white p-4 transition-all hover:border-aqua-fresh hover:bg-white hover:shadow-soft"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-tech text-xs font-semibold text-aqua-fresh">
                    Category {service.number}
                  </span>
                  <CheckCircle2
                    className="h-4 w-4 text-arctic-blue/40 transition-colors group-hover:text-aqua-fresh"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-2 font-heading text-base font-bold text-arctic-navy group-hover:text-arctic-blue">
                  {service.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-cool">
                  {service.summary}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-arctic-blue">
                <span>View concept</span>
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>

        {/* Mandatory Demonstration Disclaimer */}
        <p className="mt-5 flex items-start gap-2 rounded-xl bg-frost-mist px-4 py-3 text-xs text-slate-deep">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-arctic-blue" aria-hidden="true" />
          <span>{BRAND.notices.finder}</span>
        </p>
      </div>
    </div>
  );
}
