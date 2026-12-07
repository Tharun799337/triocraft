import React from 'react';
import { Code2, Megaphone, CheckCircle2 } from 'lucide-react';

export const BuildPromoteSection: React.FC = () => {
  return (
    <section id="build-promote" className="w-full py-16 sm:py-20 bg-[#FAF7F2] border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-mono font-bold uppercase tracking-wider mb-3">
            Our Differentiator
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#1a1f22]">
            Build + <span className="text-[#991B1B]">Promote</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569]">
            Most freelancers only build your website and leave you to figure out traffic. We do both.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Build Card */}
          <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600 mb-5">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display font-bold text-[#1a1f22] mb-2">Build</h3>
            <p className="text-sm text-[#475569] leading-relaxed mb-4">
              Website, app, or AI chatbot — engineered from the ground up to convert visitors into paying customers.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-[#334155]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Mobile-first, fast-loading custom websites &amp; apps</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>24/7 AI chatbots &amp; WhatsApp lead capture</span>
              </li>
            </ul>
          </div>

          {/* Promote Card */}
          <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 mb-5">
              <Megaphone className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display font-bold text-[#1a1f22] mb-2">Promote</h3>
            <p className="text-sm text-[#475569] leading-relaxed mb-4">
              Our promotion team runs launch campaigns, reels, influencer posts, and local ads to bring customers to your new site.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-[#334155]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                <span>Launch reels, influencer posts &amp; local SEO</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                <span>Targeted local ads that drive real enquiries</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-8 text-center text-base sm:text-lg font-display font-bold text-[#1a1f22]">
          One team for your website and your first customers.
        </p>
      </div>
    </section>
  );
};
