import React from 'react';
import { landingCopy } from './landingCopy';

export default function FeatureGrid() {
  const copy = landingCopy.featureGrid;

  return (
    <section id="fitur-pendukung" className="py-12 sm:py-16 md:py-20 bg-chalk text-ink border-b border-line">
      <div className="max-w-[1160px] mx-auto w-full px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Asymmetric Sticky Section Heading */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-3">
          <div className="w-10 h-1 bg-pitch" aria-hidden="true" />
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl uppercase tracking-tight text-ink leading-tight">
            {copy.heading}
          </h2>
        </div>

        {/* Ruled Editorial Feature Index (tanpa grid 6 kartu generik) */}
        <div className="lg:col-span-8 border-t-2 border-ink divide-y divide-line">
          {copy.cards.map((card, index) => (
            <div
              key={card.title}
              className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
            >
              <div className="sm:col-span-5 flex items-baseline gap-3">
                <span
                  className="font-mono text-sm font-bold text-pitch/60 shrink-0 tabular-nums"
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-ink uppercase tracking-tight">
                  {card.title}
                </h3>
              </div>
              <p className="sm:col-span-7 text-sm sm:text-base text-2 font-normal leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
