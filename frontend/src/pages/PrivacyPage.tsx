import React from 'react';
import { SEO } from '../components/SEO';
import { SITE_EMAIL, SUPPORT_HOURS, GRIEVANCE_CONTACT } from '../config/site';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Privacy Policy | TrioCraft"
        description="Privacy Policy for TrioCraft — how we collect, use, store, and protect your contact, form, and chat data."
      />
      <div className="py-16 md:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-forest">
        <div className="space-y-2 border-b border-line pb-6">
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold">Privacy Policy</h1>
          <p className="text-xs font-mono text-muted">
            Last updated: 21 December 2026 · TrioCraft (Hyderabad, Telangana) · Support Hours: {SUPPORT_HOURS} · Grievance Contact:{' '}
            <a href={`mailto:${GRIEVANCE_CONTACT}`} className="text-clay-ink underline">
              {GRIEVANCE_CONTACT}
            </a>
          </p>
        </div>

        <section className="space-y-3 text-sm text-muted leading-relaxed">
          <h2 className="text-lg font-display font-bold text-forest">1. Who We Are</h2>
          <p>
            This website is operated by <strong className="text-forest">TrioCraft</strong>, a web, AI, and digital growth studio based in Hyderabad, Telangana, India. For any privacy-related questions, contact us at{' '}
            <a href={`mailto:${SITE_EMAIL}`} className="text-clay-ink underline">
              {SITE_EMAIL}
            </a>.
          </p>
        </section>

        <section className="space-y-3 text-sm text-muted leading-relaxed">
          <h2 className="text-lg font-display font-bold text-forest">2. Data We Collect</h2>
          <p>
            When you submit a quote request, free website audit, or contact form, we collect your name, email address, phone/WhatsApp number, selected service/budget, and project message. When you interact with our AI demo chat, your messages are processed to generate responses.
          </p>
        </section>

        <section className="space-y-3 text-sm text-muted leading-relaxed">
          <h2 className="text-lg font-display font-bold text-forest">3. Cookies &amp; Analytics</h2>
          <p>
            We use essential browser storage (such as session storage for admin authentication) and standard performance metrics. We do not sell your personal data to third parties.
          </p>
        </section>

        <section className="space-y-3 text-sm text-muted leading-relaxed">
          <h2 className="text-lg font-display font-bold text-forest">4. Third-Party Processors (WhatsApp / Meta &amp; Email)</h2>
          <p>
            If you choose to message us via WhatsApp, your communication is governed by WhatsApp/Meta&apos;s privacy policy. Form enquiries are delivered to our studio email ({SITE_EMAIL}) and stored securely in our database so we can respond to your request.
          </p>
        </section>

        <section className="space-y-3 text-sm text-muted leading-relaxed">
          <h2 className="text-lg font-display font-bold text-forest">5. Data Retention &amp; Deletion</h2>
          <p>
            We retain enquiry records only as long as necessary to provide quotes, deliver projects, or comply with legal obligations. You may request access to or deletion of your data at any time by emailing{' '}
            <a href={`mailto:${SITE_EMAIL}`} className="text-clay-ink underline">
              {SITE_EMAIL}
            </a>.
          </p>
        </section>
      </div>
    </>
  );
};
