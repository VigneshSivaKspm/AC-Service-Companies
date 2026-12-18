import React from 'react';
import { BRAND } from '../config/brand';

export default function DeveloperCredit() {
  return (
    <div className="border-t border-frost-white/15 pt-5 text-center">
      <p className="inline-block whitespace-nowrap text-sm font-semibold tracking-wide">
        <span className="text-[#B8CCD8]">{BRAND.developer.prefix} </span>
        <a
          href={BRAND.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-link font-bold"
        >
          {BRAND.developer.name}
        </a>
      </p>
    </div>
  );
}
