import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ACSystemSelector from '../components/ACSystemSelector';

export default function ACSystems() {
  return (
    <section id="ac-systems" className="section-pad bg-frost-mist">
      <div className="container-leo">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="AC Systems We Support"
            title="Different Cooling Systems. Different Service Requirements."
            description="Select an equipment type below to explore its general architecture, common service categories and suitable property applications."
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="100" className="mt-10">
          <ACSystemSelector />
        </div>
      </div>
    </section>
  );
}
