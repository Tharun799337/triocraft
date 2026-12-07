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
          <span className="inline-block px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono font-bold uppercase tracking-wider">
            {badge}
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-[#1a1f22] leading-tight">
            {headline}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            {subheadline}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="btn-raiseup-gold px-8 py-4 rounded-full text-sm uppercase tracking-wider font-bold inline-flex items-center gap-2.5"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/projects"
              className="px-7 py-4 rounded-full bg-white hover:bg-slate-50 text-[#1a1f22] border border-slate-300 font-bold text-sm shadow-sm transition-all inline-flex items-center"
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
              className="rounded-2xl bg-[#FAF7F2] border border-slate-200 p-7 space-y-3 shadow-sm"
            >
              <CheckCircle2 className="w-6 h-6 text-teal-600" />
              <h2 className="text-lg font-display font-bold text-[#1a1f22]">{b.title}</h2>
              <p className="text-sm text-[#475569] leading-relaxed">{b.description}</p>
            </div>
          ))}
        </section>

        {/* Relevant Case Study */}
        <section className="rounded-3xl bg-[#0A0A0C] text-white p-8 sm:p-12 border border-white/10 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-teal-400">
            Featured Case Study
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold">
            {caseStudyTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {caseStudyDescription}
          </p>
          {caseStudyLink && (
            <div className="pt-2">
              <Link
                to={caseStudyLink}
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-400 hover:text-teal-300"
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
            <HelpCircle className="w-5 h-5 text-amber-600" />
            <h2 className="text-2xl font-display font-extrabold text-[#1a1f22]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl bg-white border border-slate-200 p-6 space-y-2 shadow-xs"
              >
                <h3 className="text-base font-display font-bold text-[#1a1f22]">{faq.q}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#1a1f22]">
            Ready to launch?
          </h2>
          <Link
            to="/contact"
            className="btn-raiseup-gold px-8 py-4 rounded-full text-sm uppercase tracking-wider font-bold inline-flex items-center gap-2.5"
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
