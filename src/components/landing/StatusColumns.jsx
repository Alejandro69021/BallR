import React from 'react';
import { landingCopy } from './landingCopy';

export default function StatusColumns() {
  const copy = landingCopy.status;

  return (
    <section id="status" className="py-12 sm:py-16 md:py-20 bg-chalk text-ink border-b border-line">
      <div className="max-w-[1160px] mx-auto w-full px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-2xl mb-8 sm:mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-0.5 bg-pitch" aria-hidden="true" />
            <span className="font-mono text-sm uppercase tracking-[0.14em] text-pitch font-semibold">
              Status Pengembangan
            </span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl uppercase tracking-tight text-ink leading-tight">
            {copy.heading}
          </h2>
        </div>

        {/* Editorial Ruled 3-Column Ledger */}
        <div className="border-t-2 border-ink grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line">
          {copy.columns.map((col, index) => {
            const isToday = index === 0;
            const isPreparing = index === 1;

            const accentBarClass = isToday
              ? 'bg-pitch'
              : isPreparing
              ? 'bg-warning'
              : 'bg-line';

            const headingClass = isToday
              ? 'text-pitch'
              : isPreparing
              ? 'text-warn-ink'
              : 'text-2';

            return (
              <div
                key={col.title}
                className="py-6 md:py-7 md:px-6 first:md:pl-0 last:md:pr-0"
              >
                <div className="flex items-baseline justify-between gap-2 pb-3 mb-4 border-b border-line">
                  <h3 className={`font-display font-bold text-lg sm:text-xl uppercase tracking-tight ${headingClass}`}>
                    {col.badge}
                  </h3>
                  <span className="font-mono text-sm text-2 tabular-nums">
                    {col.items.length} butir
                  </span>
                </div>

                <ul className="divide-y divide-line/60">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-3 text-sm sm:text-base text-1 leading-snug"
                    >
                      <span
                        className={`w-3 h-0.5 mt-2.5 shrink-0 ${accentBarClass}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
