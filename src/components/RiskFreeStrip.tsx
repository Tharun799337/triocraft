import React from 'react';
import { ShieldCheck } from 'lucide-react';

const POLICIES = [
  '30 days of free post-launch bug fixing',
  '100% source-code & IP ownership transferred to you',
  'NDA & confidentiality on request',
  'Milestone-based payments (50% start / 50% launch)',
];

export const RiskFreeStrip: React.FC = () => {
  return (
    <section
      aria-label="Work With Us Risk-Free"
      className="w-full py-10 bg-teal-950 text-white border-y border-teal-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-center">
        <h3 className="text-lg sm:text-xl font-display font-extrabold">
          Work With Us, <span className="text-teal-400">Risk-Free</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm text-left">
          {POLICIES.map((policy) => (
            <div
              key={policy}
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/5 border border-white/10"
            >
              <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>{policy}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
