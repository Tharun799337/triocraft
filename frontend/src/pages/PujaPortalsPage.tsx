import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, Sparkles, Clock } from 'lucide-react';
import { NicheLandingTemplate } from '../components/NicheLandingTemplate';
import { NEXT_FESTIVAL, PACKAGE_PRICES, PILOT_SLOTS, PUJA_BOOKING_DEADLINE_TEXT, SITE_WHATSAPP } from '../config/site';

export const PujaPortalsPage: React.FC = () => {
  const [daysLeft, setDaysLeft] = useState<number>(() => {
    const diff = new Date(NEXT_FESTIVAL.date).getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      const diff = new Date(NEXT_FESTIVAL.date).getTime() - Date.now();
      setDaysLeft(Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24))));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const committeeWhatsAppUrl = `${SITE_WHATSAPP}?text=${encodeURIComponent(
    `Hi TrioCraft, we are a temple/festival committee looking to book an early portal slot for ${NEXT_FESTIVAL.name}.`
  )}`;

  return (
    <>
      {/* Live Festival Countdown Banner */}
      <div className="bg-forest-deep text-linen py-3 px-4 text-center text-xs font-mono">
        <span className="inline-flex flex-wrap items-center justify-center gap-2">
          <Clock className="w-3.5 h-3.5 text-clay-ink" />
          <span>
            <strong>{daysLeft} days</strong> to {NEXT_FESTIVAL.name} — {PUJA_BOOKING_DEADLINE_TEXT}.
          </span>
          <a
            href={committeeWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-sand hover:text-linen font-bold ml-1"
          >
            Book committee slot →
          </a>
        </span>
      </div>

      <NicheLandingTemplate
        seoTitle="Festival & Puja Portals in Hyderabad | TrioCraft"
        seoDescription={`Festival and puja portals from ₹${PACKAGE_PRICES.launch.toLocaleString('en-IN')} (most committees choose Grow ₹${PACKAGE_PRICES.grow.toLocaleString('en-IN')}) with online seva bookings, UPI donations, and QR pass entry.`}
        badge={`Festival & Puja Portals · From ₹${PACKAGE_PRICES.launch.toLocaleString('en-IN')} (Grow ₹${PACKAGE_PRICES.grow.toLocaleString('en-IN')})`}
        headline="Festival & Puja Portals Built for Scale"
        subheadline="Handle festival-scale traffic smoothly with online seva & pass booking, instant UPI donations, QR-code gate verification, and bilingual (Telugu/English) devotee portals."
        benefits={[
          {
            title: 'Online Seva & Pass Booking',
            description:
              'Devotees can book seva slots, annadanam passes, or VIP darshan tickets online with instant QR passes.',
          },
          {
            title: 'UPI Donations & Receipts',
            description:
              'Accept direct UPI and card contributions with automated digital receipts and transparent committee reporting.',
          },
          {
            title: 'Built for Festival-Scale Traffic',
            description:
              'Fast mobile-first pages engineered to stay responsive during peak aarti, visarjan, and festival announcements.',
          },
        ]}
        caseStudyTitle="SAMPLE BUILD — Vinayaka Chavithi Utsav Portal"
        caseStudyDescription="A sample festival portal demonstrating seva bookings, QR gate passes, live event schedules, and UPI donation flows."
        caseStudyLink="/demos"
        faqs={[
          {
            q: 'Are you new? Why pilot pricing?',
            a: 'We offer early-bird committee pricing for temples and festival committees in exchange for showcase permission and an honest review. You get a reliable, festival-ready portal + promotion support.',
          },
          {
            q: 'How much does a puja or festival portal cost?',
            a: `Portals start at ₹${PACKAGE_PRICES.grow.toLocaleString('en-IN')} (7 working days) for event schedules, seva/pass booking, and UPI integration, or ₹${PACKAGE_PRICES.scale.toLocaleString('en-IN')} with full promotion.`,
          },
          {
            q: 'Can devotees pay via UPI (PhonePe, GPay, Paytm)?',
            a: 'Yes. We integrate standard UPI and card payment gateways so devotees can contribute or book passes in seconds.',
          },
          {
            q: 'Do you support Telugu and English?',
            a: 'Yes, we can build bilingual portals so both local devotees and NRI families can navigate comfortably.',
          },
          {
            q: 'Can volunteers verify passes at the gate?',
            a: 'Yes, we can include QR-code passes that volunteers can scan on any smartphone at the mandapam or temple entrance.',
          },
          {
            q: 'When should our committee book?',
            a: `At least 2–3 weeks before ${NEXT_FESTIVAL.name} so there is plenty of time for testing and community promotion.`,
          },
        ]}
      />

      {PILOT_SLOTS.puja > 0 && (
        <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="rounded-3xl bg-forest-deep text-linen p-8 sm:p-10 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-linen/10 text-sand text-xs font-mono font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Early Committee Offer</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-clay-ink text-linen text-xs font-mono font-bold">
                {PILOT_SLOTS.puja} committee slots open
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold">
              Book your committee portal before {NEXT_FESTIVAL.name}
            </h2>
            <p className="text-sm sm:text-base text-sand max-w-3xl">
              Lock in early-bird portal pricing for your temple or festival committee — includes seva/pass booking, UPI donations, and mobile-first schedule pages.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={committeeWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand px-6 py-3.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Committee Slot</span>
              </a>
              <Link
                to="/contact?service=Puja+Portal"
                className="px-6 py-3.5 rounded-full border border-linen/30 text-linen hover:bg-linen/10 transition-colors text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
              >
                <span>Request Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <div className="bg-linen border-t border-line py-4 text-center text-xs font-mono text-muted">
        Also for:{' '}
        <Link to="/restaurant-websites" className="text-clay-ink hover:underline font-semibold">
          Restaurants &amp; Cafes
        </Link>
        {' · '}
        <Link to="/clinic-websites" className="text-clay-ink hover:underline font-semibold">
          Clinics &amp; Hospitals
        </Link>
      </div>
    </>
  );
};
