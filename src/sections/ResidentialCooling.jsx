import React from 'react';
import SectionHeading from '../components/SectionHeading';

const RESIDENTIAL_SPACES = [
  {
    id: 'living-room',
    title: 'Living Room Cooling',
    image: '/images/ac-living-hero.webp',
    alt: 'Contemporary Indian family living room with a wall-mounted split air conditioner',
    description:
      'Modern air-conditioning concepts designed around everyday family gathering spaces, balanced airflow direction and tidy wall integration.',
  },
  {
    id: 'bedroom',
    title: 'Bedroom Cooling',
    image: '/images/bedroom.webp',
    alt: 'Calm sunlit contemporary residential bedroom suited for quiet AC operation',
    description:
      'Comfort-focused cooling-system concepts for residential bedrooms, emphasising clean indoor filters and steady, peaceful upkeep.',
  },
  {
    id: 'apartment',
    title: 'Apartment Cooling',
    image: '/images/apartment.webp',
    alt: 'Urban open-plan apartment living and dining interior',
    description:
      'Illustrative AC installation, drainage routing and balcony condenser maintenance considerations tailored to urban apartment layouts.',
  },
  {
    id: 'larger-homes',
    title: 'Larger Residential Properties',
    image: '/images/large-home.webp',
    alt: 'Spacious contemporary residence lounge with high ceilings and natural daylight',
    description:
      'Cooling-system concepts for multi-room homes requiring coordinated routine servicing across separate split or ducted zones.',
  },
];

export default function ResidentialCooling() {
  return (
    <section id="residential" className="section-pad bg-frost-white">
      <div className="container-leo">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Home Comfort Concepts"
            title="Comfort for Every Room in Your Home."
            description="Explore how thoughtful AC placement, routine cleaning and attentive maintenance support contemporary residential interiors."
          />
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RESIDENTIAL_SPACES.map((space, idx) => (
            <article
              key={space.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="group overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-frost-mist">
                <img
                  src={space.image}
                  alt={space.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-heading text-xl font-bold text-arctic-navy">
                  {space.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-cool">
                  {space.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
