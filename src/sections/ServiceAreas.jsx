import React from 'react';
import { MapPin, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { SERVICE_AREAS } from '../data/serviceAreas';

export default function ServiceAreas() {
  return (
    <section id="service-areas" className="section-pad bg-frost-white">
      <div className="container-leo">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-aos="fade-up" className="lg:col-span-6">
            <SectionHeading
              eyebrow="Illustrative Regional Coverage"
              title="Cooling Service Concepts Across Your Region."
              description="The sample locations below demonstrate how a regional cooling service provider may present city and town coverage across Tamil Nadu."
            />

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {SERVICE_AREAS.map((area) => (
                <div
                  key={area.name}
                  className="flex items-start gap-3 rounded-xl border border-ice-grey bg-white p-4 shadow-sm"
                >
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-frost-mist text-arctic-blue">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-arctic-navy">
                      {area.name}
                    </h3>
                    <p className="font-tech text-[11px] uppercase tracking-wider text-aqua-fresh">
                      {area.region} · Illustrative
                    </p>
                    <p className="mt-0.5 text-xs text-slate-cool">{area.focus}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 flex items-start gap-2 rounded-xl bg-frost-mist px-4 py-3 text-xs text-slate-deep">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-arctic-blue" aria-hidden="true" />
              <span>
                All displayed locations are illustrative demonstration placeholders and do not
                represent verified service branches, live technician availability or guaranteed
                response times.
              </span>
            </p>
          </div>

          {/* Static SVG Geographic Service-Area Illustration (no live map or tracking) */}
          <div data-aos="fade-up" data-aos-delay="120" className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-ice-grey bg-gradient-to-br from-frost-mist via-white to-aqua-pale/50 p-6 shadow-card sm:p-8">
              <div className="flex items-center justify-between border-b border-ice-grey pb-4">
                <div>
                  <p className="font-tech text-xs font-semibold uppercase tracking-wider text-arctic-blue">
                    Static Regional Concept Map
                  </p>
                  <p className="font-heading text-lg font-bold text-arctic-navy">
                    Tamil Nadu Illustrative Service Belt
                  </p>
                </div>
                <span className="rounded-full bg-white px-3 py-1 font-tech text-[11px] font-semibold text-slate-cool border border-ice-grey">
                  Illustrative Only
                </span>
              </div>

              <svg
                viewBox="0 0 500 340"
                className="mt-4 w-full"
                role="img"
                aria-label="Static illustrative service area diagram displaying Erode, Perundurai, Salem, Tiruppur, Coimbatore, Namakkal, Gobichettipalayam and Karur"
              >
                {/* Soft airflow background rings */}
                <circle cx="245" cy="170" r="145" fill="#E0F5F4" fillOpacity="0.45" />
                <circle cx="245" cy="170" r="95" fill="#CDEFEA" fillOpacity="0.45" />
                <circle cx="245" cy="170" r="48" fill="#1769AA" fillOpacity="0.1" />

                {/* Connecting routes */}
                <g stroke="#22B8B3" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.75">
                  <line x1="255" y1="150" x2="215" y2="178" />
                  <line x1="255" y1="150" x2="325" y2="95" />
                  <line x1="255" y1="150" x2="170" y2="200" />
                  <line x1="170" y1="200" x2="95" y2="215" />
                  <line x1="255" y1="150" x2="225" y2="95" />
                  <line x1="325" y1="95" x2="365" y2="175" />
                  <line x1="255" y1="150" x2="355" y2="245" />
                  <line x1="365" y1="175" x2="355" y2="245" />
                </g>

                {/* Location Nodes */}
                {[
                  { x: 255, y: 150, label: 'Erode', main: true },
                  { x: 215, y: 182, label: 'Perundurai' },
                  { x: 325, y: 95, label: 'Salem' },
                  { x: 170, y: 205, label: 'Tiruppur' },
                  { x: 95, y: 220, label: 'Coimbatore' },
                  { x: 365, y: 175, label: 'Namakkal' },
                  { x: 215, y: 92, label: 'Gobichettipalayam' },
                  { x: 355, y: 248, label: 'Karur' },
                ].map((pt) => (
                  <g key={pt.label}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={pt.main ? 9 : 6.5}
                      fill={pt.main ? '#1769AA' : '#22B8B3'}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <text
                      x={pt.x}
                      y={pt.y - 13}
                      textAnchor="middle"
                      fill="#17344D"
                      fontSize="12"
                      fontWeight={pt.main ? '700' : '600'}
                      fontFamily="Inter, sans-serif"
                    >
                      {pt.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
