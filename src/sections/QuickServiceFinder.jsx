import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ServiceFinder from '../components/ServiceFinder';

export default function QuickServiceFinder() {
  return (
    <section id="service-finder" className="relative bg-frost-mist/70 py-14 lg:py-20">
      <div className="container-leo">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Quick Service Discovery"
            title="What Does Your AC Need Today?"
            description="Select your AC type, requirement and property setting to preview relevant demonstration service categories."
            align="center"
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="100" className="mt-10">
          <ServiceFinder />
        </div>
      </div>
    </section>
  );
}
