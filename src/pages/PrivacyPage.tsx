import React from 'react';
import { SEO } from '../components/SEO';
import { SITE_EMAIL } from '../config/site';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Privacy Policy | TrioCraft"
        description="Privacy Policy for TrioCraft Design & Development Studio in Hyderabad."
      />
      <div className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-[#1a1f22]">
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold">Privacy Policy</h1>
        <p className="text-sm text-slate-500 font-mono">Last updated: December 2026</p>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-xl font-display font-bold text-[#1a1f22]">1. Information We Collect</h2>
          <p>
            When you submit a quote request or contact form on TrioCraft, we collect your name,
            email address, phone/WhatsApp number, selected service, and project details solely to
            respond to your enquiry and provide a project consultation.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-xl font-display font-bold text-[#1a1f22]">2. How We Use Your Information</h2>
          <p>
            We use your contact details strictly to communicate with you about your project,
            prepare proposals, and deliver requested services. We never sell, rent, or share your
            personal information with third parties for marketing purposes.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-xl font-display font-bold text-[#1a1f22]">3. Data Security &amp; Retention</h2>
          <p>
            We take reasonable technical and organizational measures to protect your submitted
            information. You may request deletion of your contact records at any time by emailing{' '}
            <a href={`mailto:${SITE_EMAIL}`} className="text-indigo-600 underline">
              {SITE_EMAIL}
            </a>.
          </p>
        </section>
      </div>
    </>
  );
};
