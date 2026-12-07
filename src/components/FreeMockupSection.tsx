import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ENABLE_FREE_MOCKUP_OFFER } from '../config/site';

export const FreeMockupSection: React.FC = () => {
  if (!ENABLE_FREE_MOCKUP_OFFER) {
    return null;
  }

  return (
    <section id="free-mockup" className="w-full py-16 bg-[#0A0A0C] text-white border-y border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Zero-Risk Offer</span>
        </span>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold">
          See Your Homepage Before You Pay
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          We design your homepage mockup free. Love it? We build it. Don&apos;t? You pay nothing.
        </p>
        <div className="pt-2">
          <Link
            to="/contact?tag=MOCKUP"
            className="btn-raiseup-gold px-8 py-4 rounded-full text-sm uppercase tracking-wider font-bold inline-flex items-center gap-2.5"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
