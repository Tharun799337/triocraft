import React from 'react';
import { FloatingNavbar } from '../components/FloatingNavbar';
import { LuxuryHero } from '../components/LuxuryHero';
import { HeroDemoStrip } from '../components/HeroDemoStrip';
import { BuildPromoteSection } from '../components/BuildPromoteSection';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ProjectShowcase } from '../components/ProjectShowcase';
import { AgencyServices } from '../components/AgencyServices';
import { PricingSection } from '../components/PricingSection';
import { AgencyTestimonials } from '../components/AgencyTestimonials';
import { WhyTrioCraftStrip } from '../components/WhyTrioCraftStrip';
import { FreeAuditSection } from '../components/FreeAuditSection';
import { RiskFreeStrip } from '../components/RiskFreeStrip';
import { FreeMockupSection } from '../components/FreeMockupSection';
import { AgencyFAQ } from '../components/AgencyFAQ';
import { AgencyContact } from '../components/AgencyContact';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';

export const HomePage: React.FC = () => {
  return (
    <div className="relative min-h-screen text-forest font-sans selection:bg-clay-tint selection:text-clay-ink overflow-x-hidden bg-linen">
      <SEO
        title="TrioCraft | Website, AI Chatbot & App Development in Hyderabad"
        description="TrioCraft is a full-service digital agency in Hyderabad. We build custom websites, hospital management systems (HMS), real-time AI chatbots, influencer marketing campaigns, and revenue intelligence platforms."
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              name: 'TrioCraft',
              alternateName: 'TrioCraft Design & Development',
              url: 'https://triocraft.in/',
            },
            {
              '@type': 'ProfessionalService',
              name: 'TrioCraft',
              alternateName: ['Trio Craft', 'TrioCraft Digital Agency', 'TrioCraft Design & Development'],
              url: 'https://triocraft.in/',
              logo: {
                '@type': 'ImageObject',
                url: 'https://triocraft.in/triocraft-logo.png',
                width: 512,
                height: 512,
              },
              image: 'https://triocraft.in/triocraft-logo.png',
              description: 'TrioCraft is a full-service digital design, custom engineering, and AI agency based in Hyderabad, India. We build web applications, hospital management systems, AI chatbots, influencer marketing campaigns, and revenue-scaling platforms.',
              email: 'trioocraaft@gmail.com',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Hyderabad',
                addressRegion: 'Telangana',
                addressCountry: 'IN',
              },
              areaServed: 'Worldwide',
              serviceType: ['Web Development', 'Digital Marketing', 'AI Chatbot Development', 'Hospital Management Systems', 'Influencer Marketing'],
              priceRange: '₹₹',
            },
          ],
        }}
      />

      {/* Sticky Agency Header */}
      <FloatingNavbar />

      {/* Main Agency Viewport */}
      <main className="w-full flex flex-col items-center">
        {/* 1. Hero */}
        <LuxuryHero />
        <HeroDemoStrip />

        {/* 2. Build + Promote */}
        <BuildPromoteSection />
        <BeforeAfterSlider />

        {/* 3. Services */}
        <AgencyServices />

        {/* Who We Build For */}
        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-forest">
              Who We Build For
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl glass-card bg-linen/95 border border-line shadow-card-3d p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold font-display text-forest mb-2">
                  Restaurants in Hyderabad
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  Online menu, direct ordering, table booking, and launch promotion built to bring diners to your tables.
                </p>
              </div>
              <a href="/restaurant-websites" className="text-sm font-semibold text-clay-ink hover:underline">
                See how it works →
              </a>
            </div>

            <div className="rounded-2xl glass-card bg-linen/95 border border-line shadow-card-3d p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold font-display text-forest mb-2">
                  Clinics &amp; Hospitals
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  Doctor booking, 24/7 AI patient triage, and CareGrid clinical management systems.
                </p>
              </div>
              <a href="/clinic-websites" className="text-sm font-semibold text-clay-ink hover:underline">
                See how it works →
              </a>
            </div>

            <div className="rounded-2xl glass-card bg-linen/95 border border-line shadow-card-3d p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold font-display text-forest mb-2">
                  Festival &amp; Puja Portals
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  Community celebration portals with event schedules, online donations, and live updates.
                </p>
              </div>
              <a href="/puja-portals" className="text-sm font-semibold text-clay-ink hover:underline">
                See how it works →
              </a>
            </div>
          </div>
        </section>

        {/* 4. Pricing */}
        <PricingSection />

        {/* 5. Projects */}
        <ProjectShowcase />

        {/* 6. Testimonials */}
        <AgencyTestimonials />

        {/* 7. Why TrioCraft strip */}
        <WhyTrioCraftStrip />

        {/* Free Website Audit Lead Magnet */}
        <FreeAuditSection />

        {/* Work With Us, Risk-Free */}
        <RiskFreeStrip />

        {/* Free Mockup Offer (off by default via ENABLE_FREE_MOCKUP_OFFER) */}
        <FreeMockupSection />

        {/* Frequently Asked Questions */}
        <AgencyFAQ />

        {/* Direct Contact & Consultation Quote Form */}
        <AgencyContact />
      </main>

      {/* Agency Footer */}
      <Footer />
    </div>
  );
};
