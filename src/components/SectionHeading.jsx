import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-3xl flex-col ${alignClasses} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-tech text-xs font-medium uppercase tracking-wider ${
            dark
              ? 'border-aqua-fresh/30 bg-aqua-fresh/10 text-aqua-mint'
              : 'border-ice-grey bg-aqua-pale/70 text-arctic-blue'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-aqua-fresh" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.14] ${
          dark ? 'text-frost-white' : 'text-arctic-navy'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? 'text-frost-white/80' : 'text-slate-cool'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
