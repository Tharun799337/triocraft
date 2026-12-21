import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { NicheLandingTemplate } from '../components/NicheLandingTemplate';
import { PACKAGE_PRICES, PILOT_SLOTS, SITE_WHATSAPP } from '../config/site';

export const RestaurantWebsitesPage: React.FC = () => {
  const pilotWhatsAppUrl = `${SITE_WHATSAPP}?text=${encodeURIComponent(
    'Hi TrioCraft, I run a restaurant in Hyderabad and want the founding pilot offer.'
  )}`;

  return (
    <>
      <NicheLandingTemplate
        seoTitle="Websites for Restaurants in Hyderabad | TrioCraft"
        seoDescription={`Restaurant websites in Hyderabad from ₹${PACKAGE_PRICES.launch.toLocaleString('en-IN')} (most restaurants choose Grow ₹${PACKAGE_PRICES.grow.toLocaleString('en-IN')}) with online menus, table booking, WhatsApp ordering, and launch promotion.`}
        badge={`Restaurants · From ₹${PACKAGE_PRICES.launch.toLocaleString('en-IN')} (Grow ₹${PACKAGE_PRICES.grow.toLocaleString('en-IN')})`}
        headline="Websites for Restaurants in Hyderabad"
        subheadline="Turn hungry searchers into dine-in guests and direct online orders — with a fast mobile menu, table booking, Google reviews setup, and launch promotion by our promotion team."
        benefits={[
          {
            title: 'Online Menu & Direct Ordering',
            description:
              'Mobile-first digital menus with photos, categories, and direct WhatsApp or online ordering without heavy aggregator commissions.',
          },
          {
            title: 'Table Booking & Google Reviews',
            description:
              'Instant table reservation requests plus Google Maps and Google Business Profile optimization to boost local discovery.',
          },
          {
            title: 'Launch Promotion Included',
            description:
              'Our promotion team runs local reels, food-creator posts, and targeted Hyderabad ads to bring your first wave of diners.',
          },
        ]}
        caseStudyTitle="SAMPLE BUILD — Spice Route Kitchen (Demo)"
        caseStudyDescription="See what your restaurant could look like: a tappable sample digital menu with categories, veg/non-veg marks, prices, and instant WhatsApp ordering."
        caseStudyLink="/demos/restaurant-menu"
        faqs={[
          {
            q: 'Are you new? Why pilot pricing?',
            a: 'We are expanding into Hyderabad restaurants and onboarding founding partners at pilot pricing in exchange for showcase permission and an honest review. You get senior-level build + promotion; we earn our first restaurant case studies.',
          },
          {
            q: 'How much does a restaurant website cost?',
            a: `Restaurant websites start at ₹${PACKAGE_PRICES.grow.toLocaleString('en-IN')} (7 working days) for menu, WhatsApp ordering, and SEO, or ₹${PACKAGE_PRICES.scale.toLocaleString('en-IN')} with full launch promotion.`,
          },
          {
            q: 'Can customers order directly without Swiggy or Zomato commissions?',
            a: 'Yes. We set up direct WhatsApp ordering or integrated online ordering so repeat customers can order straight from your website.',
          },
          {
            q: 'How do you help bring customers after the website launches?',
            a: 'Our promotion team creates launch reels, coordinates local food-influencer posts, and runs geo-targeted ads around your restaurant.',
          },
          {
            q: 'Can we update menu items and prices ourselves?',
            a: 'Yes, we can set up an easy-to-update menu structure or handle updates for you with our post-launch support.',
          },
          {
            q: 'How long does it take to go live?',
            a: 'Typically 7 working days from menu & photo handoff to launch.',
          },
        ]}
      />

      {/* Founding Restaurants Pilot Offer */}
      {PILOT_SLOTS.restaurant > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="rounded-3xl bg-forest-deep text-linen p-8 sm:p-10 space-y-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-linen/10 text-sand text-xs font-mono font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Founding Restaurants Offer</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-clay-ink text-linen text-xs font-mono font-bold">
                {PILOT_SLOTS.restaurant} pilot slots open
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold">
                Be one of our first {PILOT_SLOTS.restaurant} Hyderabad restaurant partners
              </h2>
              <p className="text-sm sm:text-base text-sand max-w-3xl leading-relaxed">
                We are onboarding our first {PILOT_SLOTS.restaurant} Hyderabad restaurant partners at pilot pricing on your website + digital menu setup, and our promotion team helps bring your first online customers. In return we showcase your restaurant here and ask for an honest review.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-sand">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-clay-ink shrink-0" />
                <span>Online menu + WhatsApp ordering</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-clay-ink shrink-0" />
                <span>Google Maps &amp; reviews setup</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-clay-ink shrink-0" />
                <span>Starting from ₹{PACKAGE_PRICES.grow.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={pilotWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand px-6 py-3.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Claim a Pilot Slot</span>
              </a>
              <Link
                to="/contact?service=Restaurant+Website"
                className="px-6 py-3.5 rounded-full border border-linen/30 text-linen hover:bg-linen/10 transition-colors text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
              >
                <span>Request Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/#pricing"
                className="text-xs font-mono text-sand hover:text-linen underline"
              >
                See full pricing
              </Link>
            </div>
          </div>
        </section>
      )}

      <div className="bg-linen border-t border-line py-4 text-center text-xs font-mono text-muted">
        Also for:{' '}
        <Link to="/clinic-websites" className="text-clay-ink hover:underline font-semibold">
          Clinics &amp; Hospitals
        </Link>
        {' · '}
        <Link to="/puja-portals" className="text-clay-ink hover:underline font-semibold">
          Festival &amp; Puja Portals
        </Link>
      </div>
    </>
  );
};
