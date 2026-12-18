import React from 'react';

export default function TechnicianCard({ member, delay = 0 }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group overflow-hidden rounded-2xl border border-ice-grey bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
    >
      <div className="aspect-[4/4.3] w-full overflow-hidden bg-frost-mist">
        <img
          src={member.image}
          alt={member.alt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-5 sm:p-6">
        <span className="inline-block rounded-full bg-aqua-pale px-3 py-1 font-tech text-[11px] font-semibold text-arctic-blue">
          Demo Team Profile
        </span>
        <h3 className="mt-3 font-heading text-xl font-bold text-arctic-navy">
          {member.name}
        </h3>
        <p className="mt-1 text-sm font-semibold text-arctic-blue">{member.role}</p>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-cool">{member.focus}</p>
      </div>
    </article>
  );
}
