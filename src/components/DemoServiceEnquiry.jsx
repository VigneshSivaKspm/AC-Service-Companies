import React from 'react';
import { Lock, Info } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function DemoServiceEnquiry() {
  return (
    <div className="rounded-2xl border border-ice-grey bg-white p-6 shadow-card sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ice-grey pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 font-tech text-xs font-semibold uppercase tracking-wider text-arctic-blue">
            <Lock className="h-3.5 w-3.5 text-aqua-fresh" aria-hidden="true" />
            Non-Submitting Presentation Interface
          </span>
          <h3 className="mt-1 font-heading text-xl font-bold text-arctic-navy">
            Demonstration Service Enquiry Layout
          </h3>
        </div>
        <span className="rounded-full border border-ice-grey bg-frost-mist px-3 py-1 font-tech text-xs font-medium text-slate-deep">
          Controls Disabled (Demo)
        </span>
      </div>

      {/* Disabled demonstration controls — collects no personal data and submits nothing */}
      <form
        onSubmit={(e) => e.preventDefault()}
        aria-label="Demonstration AC service enquiry form (disabled)"
        className="mt-6 grid gap-4 sm:grid-cols-2"
      >
        <div>
          <label htmlFor="demo-name" className="block text-xs font-semibold text-arctic-navy">
            Full Name
          </label>
          <input
            id="demo-name"
            type="text"
            disabled
            readOnly
            placeholder="Example Customer Name"
            className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-ice-grey bg-frost-white px-3.5 py-2.5 text-sm text-slate-cool opacity-80"
          />
        </div>

        <div>
          <label htmlFor="demo-phone" className="block text-xs font-semibold text-arctic-navy">
            Contact Number
          </label>
          <input
            id="demo-phone"
            type="tel"
            disabled
            readOnly
            placeholder="+91 XXXXX XXXXX"
            className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-ice-grey bg-frost-white px-3.5 py-2.5 text-sm text-slate-cool opacity-80"
          />
        </div>

        <div>
          <label htmlFor="demo-email" className="block text-xs font-semibold text-arctic-navy">
            Email Address
          </label>
          <input
            id="demo-email"
            type="email"
            disabled
            readOnly
            placeholder="customer@example.com"
            className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-ice-grey bg-frost-white px-3.5 py-2.5 text-sm text-slate-cool opacity-80"
          />
        </div>

        <div>
          <label htmlFor="demo-ac-type" className="block text-xs font-semibold text-arctic-navy">
            AC Type
          </label>
          <select
            id="demo-ac-type"
            disabled
            defaultValue="Split AC"
            className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-ice-grey bg-frost-white px-3.5 py-2.5 text-sm text-slate-cool opacity-80"
          >
            <option>Split AC</option>
            <option>Window AC</option>
            <option>Cassette AC</option>
            <option>Ducted AC</option>
            <option>Central Cooling System</option>
          </select>
        </div>

        <div>
          <label htmlFor="demo-brand" className="block text-xs font-semibold text-arctic-navy">
            Equipment Brand — Example
          </label>
          <input
            id="demo-brand"
            type="text"
            disabled
            readOnly
            placeholder="Equipment Brand — Example"
            className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-ice-grey bg-frost-white px-3.5 py-2.5 text-sm text-slate-cool opacity-80"
          />
        </div>

        <div>
          <label htmlFor="demo-service" className="block text-xs font-semibold text-arctic-navy">
            Required Service
          </label>
          <select
            id="demo-service"
            disabled
            defaultValue="General AC Servicing"
            className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-ice-grey bg-frost-white px-3.5 py-2.5 text-sm text-slate-cool opacity-80"
          >
            <option>General AC Servicing</option>
            <option>AC Deep Cleaning</option>
            <option>AC Repair Assessment</option>
            <option>AC Installation</option>
            <option>Preventive Maintenance</option>
          </select>
        </div>

        <div>
          <label htmlFor="demo-issue" className="block text-xs font-semibold text-arctic-navy">
            General Issue Category
          </label>
          <select
            id="demo-issue"
            disabled
            defaultValue="Routine Check / No Specific Issue"
            className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-ice-grey bg-frost-white px-3.5 py-2.5 text-sm text-slate-cool opacity-80"
          >
            <option>Routine Check / No Specific Issue</option>
            <option>Reduced Cooling</option>
            <option>Water Leakage</option>
            <option>Unusual Noise</option>
            <option>Control-Related Issue</option>
          </select>
        </div>

        <div>
          <label htmlFor="demo-property" className="block text-xs font-semibold text-arctic-navy">
            Property Type
          </label>
          <select
            id="demo-property"
            disabled
            defaultValue="Home"
            className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-ice-grey bg-frost-white px-3.5 py-2.5 text-sm text-slate-cool opacity-80"
          >
            <option>Home</option>
            <option>Apartment</option>
            <option>Office</option>
            <option>Commercial Property</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="demo-date" className="block text-xs font-semibold text-arctic-navy">
            Preferred Service Date
          </label>
          <input
            id="demo-date"
            type="text"
            disabled
            readOnly
            placeholder="Sample Date Placeholder (No Scheduling Created)"
            className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-ice-grey bg-frost-white px-3.5 py-2.5 text-sm text-slate-cool opacity-80"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="demo-notes" className="block text-xs font-semibold text-arctic-navy">
            Additional Requirements
          </label>
          <textarea
            id="demo-notes"
            rows={3}
            disabled
            readOnly
            placeholder="Illustrative space for equipment location, access notes or maintenance enquiry details..."
            className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-ice-grey bg-frost-white px-3.5 py-2.5 text-sm text-slate-cool opacity-80"
          />
        </div>

        <div className="sm:col-span-2">
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-xl bg-arctic-blue/70 px-6 py-3.5 text-sm font-semibold text-white opacity-85"
          >
            Request AC Service — Demo
          </button>
        </div>
      </form>

      <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-warm/40 bg-amber-warm/10 p-4 text-xs leading-relaxed text-slate-deep">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-arctic-navy" aria-hidden="true" />
        <span>{BRAND.notices.enquiry}</span>
      </div>
    </div>
  );
}
