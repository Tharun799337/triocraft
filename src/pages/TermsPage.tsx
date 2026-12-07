import React from 'react';
import { SEO } from '../components/SEO';
import { SITE_EMAIL } from '../config/site';

export const TermsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms of Service | TrioCraft"
        description="Terms of Service for TrioCraft Design & Development Studio."
      />
      <div className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-[#1a1f22]">
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold">Terms of Service</h1>
        <p className="text-sm text-slate-500 font-mono">Last updated: December 2026</p>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-xl font-display font-bold text-[#1a1f22]">1. Scope &amp; Proposals</h2>
          <p>
            All website, app, AI chatbot, and promotion projects begin with a written scope and
            timeline agreed upon by both TrioCraft and the client.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-xl font-display font-bold text-[#1a1f22]">2. Payment Terms</h2>
          <p>
            Standard project billing is 50% upfront to start and 50% upon launch/delivery, with no
            hidden charges. Any additional features requested outside the agreed scope will be
            quoted separately before work begins.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-xl font-display font-bold text-[#1a1f22]">3. Intellectual Property</h2>
          <p>
            Upon full and final payment, the client receives full ownership of the custom source
            code, designs, and deliverables created for their project.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-xl font-display font-bold text-[#1a1f22]">4. Contact</h2>
          <p>
            For questions regarding these terms, please contact{' '}
            <a href={`mailto:${SITE_EMAIL}`} className="text-indigo-600 underline">
              {SITE_EMAIL}
            </a>.
          </p>
        </section>
      </div>
    </>
  );
};
