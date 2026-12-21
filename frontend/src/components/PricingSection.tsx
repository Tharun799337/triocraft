import React from 'react';
import { Link } from 'react-router-dom';
import { PRICING_DISCLAIMER } from '../config/site';
import { CheckCircle2, ArrowRight, Clock } from 'lucide-react';

interface PricingTier {
  name: string;
  tagline: string;
  price: string;
  delivery: string;
  features: string[];
  highlighted?: boolean;
}

const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Launch',
    tagline: 'For local businesses getting online fast',
    price: '₹4,999/-',
    delivery: '3 working days',
    features: [
      'Custom business website',
      'Mobile-first responsive design',
      'Contact form + WhatsApp integration',
      'Google Maps + reviews setup',
    ],
  },
  {
    name: 'Grow',
    tagline: 'For businesses ready for bookings & SEO',
    price: '₹9,999/-',
    delivery: '7 working days',
    highlighted: true,
    features: [
      'Everything in Launch',
      'Online booking / ordering system',
      'Basic on-page SEO setup',
      'Google Business Profile optimization',
    ],
  },
  {
    name: 'Scale',
    tagline: 'Full build + launch promotion campaign',
    price: '₹14,999/-',
    delivery: '15 working days',
    features: [
      'Everything in Grow',
      '24/7 AI chatbot for lead capture',
      'Promotion launch campaign by our promotion team',
      'Reels, influencer & local ad setup',
    ],
  },
];

export const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="w-full py-16 sm:py-24 bg-linen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold uppercase tracking-wider mb-3">
            Transparent Packages
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
            Simple, Clear <span className="text-clay-ink">Pricing</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted">
            Choose a package that fits your stage — or request a custom quote.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between border transition-shadow ${
                tier.highlighted
                  ? 'bg-forest-deep text-linen border-sage/60 shadow-xl'
                  : 'bg-panel text-forest border-line shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                <h3 className="text-2xl font-display font-extrabold">{tier.name}</h3>
                <p
                  className={`mt-1 text-xs sm:text-sm ${
                    tier.highlighted ? 'text-sand' : 'text-muted'
                  }`}
                >
                  {tier.tagline}
                </p>

                <div className="mt-6 pb-6 border-b border-current/10">
                  <div className="text-xs font-mono uppercase tracking-wider opacity-75">
                    Starting at
                  </div>
                  <div className="text-3xl font-display font-extrabold mt-1">
                    {tier.price}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono opacity-80">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Delivery: {tier.delivery}</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          tier.highlighted ? 'text-sand' : 'text-sage-ink'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  to={`/contact?message=${encodeURIComponent(`Selected Package: ${tier.name} (${tier.price})`)}&budget=${encodeURIComponent(
                    tier.name === 'Launch'
                      ? 'Under ₹5,000'
                      : tier.name === 'Grow'
                      ? '₹5,000–10,000'
                      : '₹10,000–15,000'
                  )}`}
                  className={`w-full py-3.5 px-5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center justify-center gap-2 transition-all ${
                    tier.highlighted
                      ? 'bg-gradient-to-r from-sage-ink to-clay-ink text-linen hover:opacity-90'
                      : 'btn-brand'
                  }`}
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center space-y-3">
          <p className="text-xs sm:text-sm font-mono text-muted">
            {PRICING_DISCLAIMER}
          </p>
          <Link
            to="/estimate"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sage-ink hover:text-sage-ink underline"
          >
            <span>Get an Instant Estimate →</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
