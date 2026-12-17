import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import { SEO } from './SEO';
import { FreeAuditSection } from './FreeAuditSection';

export interface NicheBenefit {
  title: string;
  description: string;
}

export interface NicheFAQ {
  q: string;
  a: string;
}

export interface NicheLandingProps {
  seoTitle: string;
  seoDescription: string;
  badge: string;
  headline: string;
  subheadline: string;
  benefits: NicheBenefit[];
  caseStudyTitle: string;
  caseStudyDescription: string;
  caseStudyLink?: string;
  faqs: NicheFAQ[];
}

export const NicheLandingTemplate: React.FC<NicheLandingProps> = ({
  seoTitle,
  seoDescription,
  badge,
  headline,
  subheadline,
  benefits,
  caseStudyTitle,
  caseStudyDescription,
  caseStudyLink,
  faqs,
}) => {
  return (
    <>
      <SEO title={seoTitle} description={seoDescription} />

      <div className="py-16 md:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto space-y-6">
          <span className="inline-block px-3.5 py-1 rounded-full bg-clay-tint border border-sand text-clay-ink text-xs font-mono font-bold uppercase tracking-wider">
            {badge}
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-forest leading-tight">
            {headline}
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            {subheadline}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="btn-brand px-8 py-4 rounded-full text-sm uppercase tracking-wider font-bold inline-flex items-center gap-2.5"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/projects"
              className="px-7 py-4 rounded-full bg-linen hover:bg-panel text-forest border border-line font-bold text-sm shadow-sm transition-all inline-flex items-center"
            >
              <span>See Our Work</span>
            </Link>
          </div>
        </section>

        {/* 3 Benefits */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl bg-panel border border-line p-7 space-y-3 shadow-sm"
            >
              <CheckCircle2 className="w-6 h-6 text-sage-ink" />
              <h2 className="text-lg font-display font-bold text-forest">{b.title}</h2>
              <p className="text-sm text-muted leading-relaxed">{b.description}</p>
            </div>
          ))}
        </section>

        {/* Relevant Case Study */}
        <section className="rounded-3xl bg-forest-deep text-linen p-8 sm:p-12 border border-linen/10 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-sand">
            Featured Case Study
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold">
            {caseStudyTitle}
          </h2>
          <p className="text-sm sm:text-base text-sand max-w-3xl leading-relaxed">
            {caseStudyDescription}
          </p>
          {caseStudyLink && (
            <div className="pt-2">
              <Link
                to={caseStudyLink}
                className="inline-flex items-center gap-2 text-sm font-semibold text-sand hover:text-linen"
              >
                <span>View Full Case Study</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </section>

        {/* 3 FAQs */}
        <section className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-center gap-2">
            <HelpCircle className="w-5 h-5 text-clay-ink" />
            <h2 className="text-2xl font-display font-extrabold text-forest">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl bg-linen border border-line p-6 space-y-2 shadow-xs"
              >
                <h3 className="text-base font-display font-bold text-forest">{faq.q}</h3>
                <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-forest">
            Ready to launch?
          </h2>
          <Link
            to="/contact"
            className="btn-brand px-8 py-4 rounded-full text-sm uppercase tracking-wider font-bold inline-flex items-center gap-2.5"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
      <FreeAuditSection />
    </>
  );
};
