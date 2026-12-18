import React from 'react';
import SectionHeading from '../components/SectionHeading';
import IssueSelector from '../components/IssueSelector';

export default function CommonIssues() {
  return (
    <section id="common-issues" className="section-pad bg-frost-white">
      <div className="container-leo">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Common AC Concerns"
            title="Recognise When Your AC May Need Attention."
            description="Select a common symptom to view a general explanation, relevant demonstration service category and why an on-site professional assessment matters."
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="100" className="mt-10">
          <IssueSelector />
        </div>
      </div>
    </section>
  );
}
