import React from 'react';
import SectionHeading from '../components/SectionHeading';
import PricingTable from '../components/PricingTable';

export default function ServicePricing() {
  return (
    <section id="pricing" className="section-pad bg-frost-mist/70">
      <div className="container-leo">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Sample Service Fee Guide"
            title="Understand the Potential Cost of AC Care."
            description="Review transparent demonstration service fee concepts and the real-world equipment factors that shape an actual quotation."
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="90" className="mt-10">
          <PricingTable />
        </div>
      </div>
    </section>
  );
}
