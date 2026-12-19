import React from 'react';

/** A thin band with phrases that scroll sideways, printed twice for a seamless loop. */
export const Marquee: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="overflow-hidden bg-[#141617] border-y border-white/10 py-2.5">
    <div className="marquee-track">
      {[...items, ...items].map((text, i) => (
        <span
          key={`${text}-${i}`}
          className="inline-flex items-center gap-3 px-5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-gray-200 whitespace-nowrap"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#fe3106] shrink-0" />
          {text}
        </span>
      ))}
    </div>
  </div>
);
