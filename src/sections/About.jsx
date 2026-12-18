import React from 'react';
import { Compass, Eye } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <section id="about" className="section-pad bg-frost-mist/75">
      <div className="container-leo">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Asymmetric Editorial Visuals */}
          <div data-aos="fade-up" className="grid gap-4 sm:grid-cols-12 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-card sm:col-span-7">
              <div className="aspect-[4/4.4] w-full overflow-hidden">
                <img
                  src="/images/tech-inspect.webp"
                  alt="AC technician reviewing indoor cooling system components"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-soft">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/images/living-room.webp"
                    alt="Contemporary residential living room interior"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-soft">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/images/split-ac-indoor.webp"
                    alt="Detailed view of wall-mounted split air conditioner indoor unit"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Copy */}
          <div data-aos="fade-up" data-aos-delay="120" className="lg:col-span-6">
            <SectionHeading
              eyebrow="About LEO AC Services"
              title="Making Everyday Comfort a Priority."
            />

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-cool">
              <p>
                LEO AC Services represents a contemporary air-conditioning service company concept
                focused on professional maintenance, practical service information and comfortable
                residential and commercial environments.
              </p>
              <p>
                Our demonstration portfolio brings together routine AC servicing, cleaning,
                installation, equipment assessment and preventive maintenance concepts for different
                cooling-system requirements.
              </p>
              <p>
                Designed around clear communication and an organised service experience, LEO AC
                Services showcases how a modern cooling service provider may support homes, offices
                and commercial spaces.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-ice-grey bg-white p-5 shadow-sm">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-aqua-pale text-arctic-blue">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold text-arctic-navy">Mission</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-cool">
                  To demonstrate professional air-conditioning service experiences centred on
                  thoughtful maintenance, clear information and customer comfort.
                </p>
              </div>

              <div className="rounded-2xl border border-ice-grey bg-white p-5 shadow-sm">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-aqua-pale text-arctic-blue">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold text-arctic-navy">Vision</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-cool">
                  To represent a modern cooling-service destination where technical professionalism
                  and customer-focused care come together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
