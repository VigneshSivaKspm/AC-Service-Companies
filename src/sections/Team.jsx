import React from 'react';
import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import TechnicianCard from '../components/TechnicianCard';
import { TEAM_MEMBERS } from '../data/team';
import { BRAND } from '../config/brand';

export default function Team() {
  return (
    <section id="team" className="section-pad bg-frost-white">
      <div className="container-leo">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Service Team Concepts"
            title="Professional Care Starts with the Right People."
            description="Meet four illustrative demonstration team profiles representing residential care, installation planning, customer coordination and commercial cooling support."
            align="center"
          />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, idx) => (
            <TechnicianCard key={member.id} member={member} delay={idx * 80} />
          ))}
        </div>

        <p className="mx-auto mt-8 flex max-w-3xl items-start justify-center gap-2 rounded-xl border border-ice-grey bg-frost-mist px-4 py-3 text-center text-xs text-slate-deep">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-arctic-blue" aria-hidden="true" />
          <span>{BRAND.notices.team}</span>
        </p>
      </div>
    </section>
  );
}
