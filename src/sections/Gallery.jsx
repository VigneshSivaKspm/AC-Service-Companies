import React, { useState } from 'react';
import { Expand, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GalleryLightbox from '../components/GalleryLightbox';

const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    image: '/images/ac-living-hero.webp',
    caption: 'Modern split air conditioner in a sunlit living room',
    alt: 'Modern split air conditioner mounted on a clean contemporary living room wall',
    tall: true,
  },
  {
    id: 'gal-2',
    image: '/images/tech-inspect.webp',
    caption: 'Professional AC technician inspecting an indoor unit',
    alt: 'Professional AC technician carefully inspecting an indoor air conditioner unit',
    tall: false,
  },
  {
    id: 'gal-3',
    image: '/images/split-ac-indoor.webp',
    caption: 'Residential split AC servicing and indoor care concept',
    alt: 'Wall-mounted split air conditioner unit in a neat indoor environment',
    tall: false,
  },
  {
    id: 'gal-4',
    image: '/images/filter-dusty.webp',
    caption: 'Representative removable AC filter inspection',
    alt: 'Dusty removable air conditioner mesh filter inspected prior to cleaning',
    tall: true,
  },
  {
    id: 'gal-5',
    image: '/images/filter-clean.webp',
    caption: 'Clean filter media preparation concept',
    alt: 'Clean pleated air filter media ready for equipment review',
    tall: false,
  },
  {
    id: 'gal-6',
    image: '/images/ac-unit-clean.webp',
    caption: 'Modern window air conditioner in a bright home office',
    alt: 'Window air conditioner neatly fitted inside a sunlit room window frame',
    tall: true,
  },
  {
    id: 'gal-7',
    image: '/images/cassette-unit.webp',
    caption: 'Ceiling cassette air conditioner indoor unit',
    alt: 'Four-way ceiling cassette air conditioner mounted flush in a false ceiling',
    tall: false,
  },
  {
    id: 'gal-8',
    image: '/images/ducted-system.webp',
    caption: 'Commercial ducted cooling air-handler equipment',
    alt: 'Commercial ducted air conditioning air-handler unit and duct connections',
    tall: true,
  },
  {
    id: 'gal-9',
    image: '/images/hvac-tech-2.webp',
    caption: 'Professional installation and field evaluation check',
    alt: 'HVAC technician checking system lines with diagnostic gauges',
    tall: false,
  },
  {
    id: 'gal-10',
    image: '/images/outdoor-ac.webp',
    caption: 'Outdoor AC condenser unit on structural wall brackets',
    alt: 'Clean outdoor air conditioning condenser unit mounted neatly on exterior wall brackets',
    tall: false,
  },
  {
    id: 'gal-11',
    image: '/images/living-room.webp',
    caption: 'Clean contemporary residential living room interior',
    alt: 'Bright modern frost-white residential living space',
    tall: false,
  },
  {
    id: 'gal-12',
    image: '/images/modern-office.webp',
    caption: 'Modern office cooling environment',
    alt: 'Bright contemporary corporate office workspace with balanced cooling',
    tall: false,
  },
  {
    id: 'gal-13',
    image: '/images/climate-control.webp',
    caption: 'Precision AC control and monitoring interface',
    alt: 'Digital climate thermostat interface on a neutral interior wall',
    tall: false,
  },
  {
    id: 'gal-14',
    image: '/images/consultation.webp',
    caption: 'Professional customer service consultation',
    alt: 'Service team reviewing cooling maintenance options during a consultation',
    tall: false,
  },
  {
    id: 'gal-15',
    image: '/images/cassette-office.webp',
    caption: 'Commercial workspace with recessed cassette AC',
    alt: 'Commercial office space equipped with ceiling cassette air conditioning units',
    tall: true,
  },
  {
    id: 'gal-16',
    image: '/images/rooftop-hvac.webp',
    caption: 'Commercial rooftop HVAC equipment layout',
    alt: 'Multi-unit commercial rooftop HVAC condensers arranged cleanly',
    tall: false,
  },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="gallery" className="section-pad bg-frost-mist/75">
      <div className="container-leo">
        <div data-aos="fade-up" className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Illustrative Visual Portfolio"
            title="A Closer Look at Professional Cooling Care."
            description="Browse sixteen illustrative photographs spanning residential split and window units, ceiling cassettes, ducted equipment, technician inspections and modern spaces."
          />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ice-grey bg-white px-3.5 py-1.5 font-tech text-xs font-medium text-slate-cool">
            <Info className="h-3.5 w-3.5 text-arctic-blue" aria-hidden="true" />
            All gallery images are illustrative
          </span>
        </div>

        {/* Architectural Masonry Layout */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              data-aos="zoom-in"
              data-aos-delay={(idx % 4) * 70}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-soft"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="relative block w-full overflow-hidden text-left focus-visible:outline-none"
                aria-label={`Open lightbox for ${item.caption}`}
              >
                <div className={`w-full overflow-hidden bg-frost-mist ${item.tall ? 'aspect-[4/4.6]' : 'aspect-[4/3]'}`}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-arctic-midnight/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
                <figcaption className="border-t border-ice-grey bg-white p-3.5 text-xs font-semibold text-arctic-navy">
                  {item.caption}
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelect={setActiveIndex}
      />
    </section>
  );
}
