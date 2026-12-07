import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const HIGHLIGHTS = [
  'Direct access to the builders',
  'Build + Promote in one team',
  'Reply within 2 hours',
  'Support after launch',
];

export const WhyTrioCraftStrip: React.FC = () => {
  return (
    <section
      aria-label="Why TrioCraft"
      className="w-full py-6 bg-[#0A0A0C] text-white border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm font-medium">
          {HIGHLIGHTS.map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
