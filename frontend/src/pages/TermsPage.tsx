import React from 'react';
import { SEO } from '../components/SEO';
import { SITE_EMAIL } from '../config/site';

export const TermsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms of Service | TrioCraft"
        description="Terms of Service for TrioCraft — payment terms, IP transfer, revisions, post-launch warranty, refunds, and jurisdiction."
      />
      <div className="py-16 md:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-forest">
        <div className="space-y-2 border-b border-line pb-6">
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold">Terms of Service</h1>
          <p className="text-xs font-mono text-muted">Last updated: December 2026 · TrioCraft (Hyderabad, Telangana)</p>
        </div>

        <section className="space-y-3 text-sm text-muted leading-relaxed">
          <h2 className="text-lg font-display font-bold text-forest">1. Payment Terms</h2>
          <p>
            All website, app, and AI projects follow a <strong className="text-forest">50% advance to start, 50% upon launch</strong> payment structure unless otherwise agreed in writing. Domain registration, hosting, and third-party APIs are billed at actuals. GST is extra if applicable.
          </p>
        </section>

        <section className="space-y-3 text-sm text-muted leading-relaxed">
          <h2 className="text-lg font-display font-bold text-forest">2. Intellectual Property (IP) Transfer</h2>
          <p>
            Full ownership and source-code/design rights for custom deliverables transfer to the client upon receipt of 100% of the agreed project fee. TrioCraft retains the right to showcase completed work in its portfolio unless an NDA specifies otherwise.
          </p>
        </section>

        <section className="space-y-3 text-sm text-muted leading-relaxed">
          <h2 className="text-lg font-display font-bold text-forest">3. Revisions &amp; Scope</h2>
          <p>
            Each package includes up to 2 rounds of design/content revisions during the build phase. Additional features or scope changes outside the agreed quote are estimated and billed separately.
          </p>
        </section>

        <section className="space-y-3 text-sm text-muted leading-relaxed">
          <h2 className="text-lg font-display font-bold text-forest">4. 30-Day Post-Launch Bug-Fix Warranty</h2>
          <p>
            We provide a <strong className="text-forest">30-day post-launch warranty</strong> covering any functional bugs or layout issues in the delivered build at no extra cost.
          </p>
        </section>

        <section className="space-y-3 text-sm text-muted leading-relaxed">
          <h2 className="text-lg font-display font-bold text-forest">5. Refund &amp; Cancellation Policy</h2>
          <p>
            The initial 50% advance covers discovery, architecture, and design setup and is non-refundable once work has commenced. If a project is cancelled mid-way, completed milestones will be billed proportionally.
          </p>
        </section>

        <section className="space-y-3 text-sm text-muted leading-relaxed">
          <h2 className="text-lg font-display font-bold text-forest">6. Limitation of Liability &amp; Jurisdiction</h2>
          <p>
            TrioCraft&apos;s total liability for any claim is limited to the amount paid by the client for the specific project. These terms are governed by the laws of India, with exclusive jurisdiction in the courts of <strong className="text-forest">Hyderabad, Telangana</strong>. Questions? Email{' '}
            <a href={`mailto:${SITE_EMAIL}`} className="text-clay-ink underline">
              {SITE_EMAIL}
            </a>.
          </p>
        </section>
      </div>
    </>
  );
};
