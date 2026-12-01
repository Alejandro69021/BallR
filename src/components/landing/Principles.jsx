import React from 'react';
import { PitchLines } from '../brand';
import { landingCopy } from './landingCopy';

export default function Principles() {
  const copy = landingCopy.principles;

  return (
    <section id="prinsip" className="w-full py-16 sm:py-20 md:py-24 bg-pitch text-chalk relative overflow-hidden border-b-2 border-ink">
      {/* Background motif: PitchLines */}
      <PitchLines variant="penalty" opacity={0.09} className="absolute inset-0 w-full h-full object-cover pointer-events-none" />

      <div className="relative z-10 max-w-[1160px] mx-auto w-full px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-0.5 bg-bib" aria-hidden="true" />
            <span className="font-mono text-sm uppercase tracking-[0.14em] text-bib font-semibold">
              Prinsip Kejujuran Data
            </span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl md:text-5xl uppercase tracking-tight text-chalk leading-tight">
            {copy.heading}
          </h2>
        </div>

        {/* Editorial Ruled Ledger */}
        <div className="border-t-2 border-bib/60 divide-y divide-mint/20">
          {copy.cards.map((card, index) => (
            <div
              key={card.title}
              className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
            >
              <div className="md:col-span-5 flex items-baseline gap-4">
                <span
                  className="font-mono text-sm font-bold text-bib/70 tabular-nums shrink-0 select-none"
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-bib uppercase tracking-tight leading-snug">
                  {card.title}
                </h3>
              </div>
              <p className="md:col-span-7 text-sm sm:text-base text-mint font-normal leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
