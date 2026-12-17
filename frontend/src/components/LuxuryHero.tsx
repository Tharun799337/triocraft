import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { DeveloperHero3D } from './DeveloperHero3D';

export const LuxuryHero: React.FC = () => {
  return (
    <section id="hero" className="pt-28 pb-16 sm:pb-24 w-full relative overflow-hidden bg-gradient-to-b from-linen via-panel to-linen">
      {/* Curved warm accent background wing on the right (Softened, non-dominating) */}
      <div className="absolute right-0 top-0 w-full lg:w-1/2 h-full pointer-events-none overflow-hidden z-0 opacity-50">
        <div className="absolute -right-24 -top-24 w-[460px] h-[460px] rounded-full bg-gradient-to-br from-clay/30 via-clay/20 to-clay/20 blur-3xl transform rotate-12" />
        <div className="absolute right-12 top-32 w-[360px] h-[360px] rounded-full bg-gradient-to-tr from-clay/20 to-clay/25 blur-2xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[580px]">
          
          {/* Left Column: Bold Typography & Action Module (Raiseup Style) */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            
            {/* Availability & Welcome Tag */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold">
                <span className="w-2 h-2 rounded-full bg-sage-ink animate-pulse" />
                <span>Currently accepting new projects</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-clay-tint border border-sand/90 text-clay-ink text-xs font-mono font-bold tracking-wider uppercase shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-clay-ink" />
                <span>WELCOME TO TRIO CRAFT STUDIO</span>
              </div>
            </div>

            {/* Giant Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-forest leading-[1.08]">
              We Build Websites That{' '}
              <span className="text-clay-ink">Bring You Customers.</span>
            </h1>

            {/* Subtitle Value Proposition */}
            <p className="mt-6 text-base sm:text-lg text-muted leading-relaxed max-w-xl">
              TrioCraft is a Hyderabad design &amp; development studio. We build your website — and our promotion team brings your first customers to it.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <Link
                to="/contact"
                className="btn-brand px-8 py-4 rounded-full text-sm uppercase tracking-wider font-bold inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/projects"
                className="px-7 py-4 rounded-full bg-linen hover:bg-panel text-forest border border-line font-bold text-sm shadow-sm hover:border-clay transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>See Our Work</span>
              </Link>

              <Link
                to="/demos"
                className="px-7 py-4 rounded-full bg-forest hover:bg-forest/90 text-linen font-bold text-sm shadow-sm transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>Live Demos</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust Bullet Items */}
            <div className="mt-10 pt-6 border-t border-line/90 w-full flex items-center gap-2 text-xs font-semibold text-forest">
              <CheckCircle2 className="w-4 h-4 text-sage-ink flex-shrink-0" />
              <span>24/7 Dedicated Client Support &amp; Architecture Guarantee</span>
            </div>

          </div>

          {/* Right Column: 3D Developer Sitting in Chair Working Animation */}
          <div className="lg:col-span-6 relative w-full flex items-center justify-center">
            {/* The Interactive 3D Workstation */}
            <DeveloperHero3D />
          </div>

        </div>
      </div>
    </section>
  );
};
