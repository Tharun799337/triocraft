import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { NicheLandingTemplate } from '../components/NicheLandingTemplate';
import { PACKAGE_PRICES, PILOT_SLOTS, SITE_WHATSAPP } from '../config/site';

export const ClinicWebsitesPage: React.FC = () => {
  const pilotWhatsAppUrl = `${SITE_WHATSAPP}?text=${encodeURIComponent(
    'Hi TrioCraft, I run a clinic in Hyderabad and want the founding clinic pilot offer.'
  )}`;

  return (
    <>
      <NicheLandingTemplate
        seoTitle="Clinic & Hospital Websites in Hyderabad | TrioCraft"
        seoDescription={`Clinic and hospital websites in Hyderabad from ₹${PACKAGE_PRICES.launch.toLocaleString('en-IN')} (most clinics choose Grow ₹${PACKAGE_PRICES.grow.toLocaleString('en-IN')}) with online appointment booking, doctor profiles, and AI triage chat.`}
        badge={`Clinics & Hospitals · From ₹${PACKAGE_PRICES.launch.toLocaleString('en-IN')} (Grow ₹${PACKAGE_PRICES.grow.toLocaleString('en-IN')})`}
        headline="Websites for Clinics & Hospitals in Hyderabad"
        subheadline="Make it effortless for patients to book appointments online, find your clinic on Google Maps, and get instant answers 24/7 via WhatsApp or AI chat."
        benefits={[
          {
            title: 'Online Appointment Booking',
            description:
              'Slot-based booking by doctor and department with instant WhatsApp or SMS confirmation to reduce front-desk phone load.',
          },
          {
            title: 'Doctor Profiles & Google Maps',
            description:
              'Clear specialist bios, clinic timings, and Google Business Profile optimization so local patients find and trust your practice.',
          },
          {
            title: '24/7 Patient Query Assistant',
            description:
              'Automated AI chat for clinic timings, directions, and pre-visit prep — routing urgent cases straight to your reception.',
          },
        ]}
        caseStudyTitle="CareGrid HMS — Product Build / Demo Deployment"
        caseStudyDescription="An internal product build and demo deployment showcasing multi-doctor scheduling, queue management, and patient-first booking flows."
        caseStudyLink="/demos"
        faqs={[
          {
            q: 'Are you new? Why pilot pricing?',
            a: 'We are onboarding founding Hyderabad clinics at pilot pricing in exchange for showcase permission and an honest review. You get a senior-level build + local promotion; we earn our first clinic case studies.',
          },
          {
            q: 'How much does a clinic website cost?',
            a: `Clinic websites start at ₹${PACKAGE_PRICES.grow.toLocaleString('en-IN')} (7 working days) for doctor profiles, appointment booking, and SEO, or ₹${PACKAGE_PRICES.scale.toLocaleString('en-IN')} with AI chat and launch promotion.`,
          },
          {
            q: 'Can patients book appointments on WhatsApp?',
            a: 'Yes. Patients can book directly on the website or via a guided WhatsApp booking flow connected to your reception number.',
          },
          {
            q: 'Is the AI chat safe for medical queries?',
            a: 'Our AI assistant only handles clinic timings, directions, and general pre-visit info — it never diagnoses or prescribes.',
          },
          {
            q: 'How do you help bring new patients?',
            a: 'Our promotion team optimizes your Google Business Profile, sets up local SEO, and runs geo-targeted awareness campaigns.',
          },
          {
            q: 'How long does it take to launch?',
            a: 'Typically 7 working days once we receive your doctor profiles, timings, and clinic photos.',
          },
        ]}
      />

      {/* Medical Disclaimer */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="rounded-2xl bg-panel border border-line p-4 flex items-start gap-3 text-xs text-muted">
          <AlertCircle className="w-4 h-4 text-clay-ink shrink-0 mt-0.5" />
          <p>
            <strong className="text-forest">Medical Disclaimer:</strong> Any AI triage or chat assistant integrated by TrioCraft is strictly for appointment scheduling, clinic timings, and general information — it is not a substitute for professional medical advice, diagnosis, or treatment.
          </p>
        </div>
      </div>

      {/* Founding Clinics Pilot Offer */}
      {PILOT_SLOTS.clinic > 0 && (
        <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="rounded-3xl bg-forest-deep text-linen p-8 sm:p-10 space-y-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-linen/10 text-sand text-xs font-mono font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Founding Clinics Offer</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-clay-ink text-linen text-xs font-mono font-bold">
                {PILOT_SLOTS.clinic} pilot slots open
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold">
                Be one of our first {PILOT_SLOTS.clinic} Hyderabad clinic partners
              </h2>
              <p className="text-sm sm:text-base text-sand max-w-3xl leading-relaxed">
                We are onboarding our first {PILOT_SLOTS.clinic} Hyderabad clinics at pilot pricing on your website + online appointment booking setup, plus local Google Business Profile optimization.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-sand">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-clay-ink shrink-0" />
                <span>Online appointment booking</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-clay-ink shrink-0" />
                <span>Doctor profiles &amp; Maps SEO</span>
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
                to="/contact?service=Clinic+Website"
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
        <Link to="/restaurant-websites" className="text-clay-ink hover:underline font-semibold">
          Restaurants &amp; Cafes
        </Link>
        {' · '}
        <Link to="/puja-portals" className="text-clay-ink hover:underline font-semibold">
          Festival &amp; Puja Portals
        </Link>
      </div>
    </>
  );
};
