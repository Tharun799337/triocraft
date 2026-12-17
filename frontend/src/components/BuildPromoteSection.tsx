import React from 'react';
import { Code2, Megaphone, CheckCircle2 } from 'lucide-react';

export const BuildPromoteSection: React.FC = () => {
  return (
    <section id="build-promote" className="w-full py-16 sm:py-20 bg-panel border-y border-line/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-clay-tint text-clay-ink text-xs font-mono font-bold uppercase tracking-wider mb-3">
            Our Differentiator
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
            Build + <span className="text-clay-ink">Promote</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted">
            Most freelancers only build your website and leave you to figure out traffic. We do both.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Build Card */}
          <div className="rounded-2xl bg-linen border border-line p-7 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-sage-tint border border-sand flex items-center justify-center text-sage-ink mb-5">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display font-bold text-forest mb-2">Build</h3>
            <p className="text-sm text-muted leading-relaxed mb-4">
              Website, app, or AI chatbot — engineered from the ground up to convert visitors into paying customers.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-forest">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sage-ink shrink-0" />
                <span>Mobile-first, fast-loading custom websites &amp; apps</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sage-ink shrink-0" />
                <span>24/7 AI chatbots &amp; WhatsApp lead capture</span>
              </li>
            </ul>
          </div>

          {/* Promote Card */}
          <div className="rounded-2xl bg-linen border border-line p-7 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-clay-tint border border-sand flex items-center justify-center text-clay-ink mb-5">
              <Megaphone className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display font-bold text-forest mb-2">Promote</h3>
            <p className="text-sm text-muted leading-relaxed mb-4">
              Our promotion team runs launch campaigns, reels, influencer posts, and local ads to bring customers to your new site.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-forest">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-clay-ink shrink-0" />
                <span>Launch reels, influencer posts &amp; local SEO</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-clay-ink shrink-0" />
                <span>Targeted local ads that drive real enquiries</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-8 text-center text-base sm:text-lg font-display font-bold text-forest">
          One team for your website and your first customers.
        </p>
      </div>
    </section>
  );
};
