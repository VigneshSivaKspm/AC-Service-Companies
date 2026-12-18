import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ServiceTimeline from '../components/ServiceTimeline';

export default function ServiceProcess() {
  return (
    <section id="process" className="section-pad bg-frost-white">
      <div className="container-leo">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Service Experience Journey"
            title="Simple Steps Towards Better Cooling Care."
            description="An organised six-stage demonstration workflow showing how residential and commercial cooling requests move from initial enquiry to post-service review."
            align="center"
          />
        </div>

        <div className="mt-12">
          <ServiceTimeline />
        </div>
      </div>
    </section>
  );
}
