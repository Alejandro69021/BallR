import React from 'react';
import { landingCopy } from './landingCopy';

export default function ProblemStrip() {
  const copy = landingCopy.problem;

  return (
    <section id="masalah" className="py-12 sm:py-16 md:py-20 bg-chalk text-ink border-b border-line">
      <div className="max-w-[1160px] mx-auto w-full px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl uppercase tracking-tight text-ink leading-tight">
            {copy.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-2 font-normal leading-relaxed">
            {copy.intro}
          </p>
        </div>

        {/* Editorial Ruled 3-Column Ledger (tanpa kartu kotak seragam) */}
        <div className="mt-8 sm:mt-12 border-t-2 border-ink grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line">
          {copy.cards.map((card, index) => (
            <div
              key={card.title}
              className="py-6 md:py-7 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-3" aria-hidden="true">
                  <span className="font-mono text-sm font-bold text-pitch">
                    0{index + 1}
                  </span>
                  <span className="w-6 h-0.5 bg-pitch/40" />
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-ink uppercase tracking-tight">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-2 font-normal leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
