import React from 'react';
import { NicheLandingTemplate } from '../components/NicheLandingTemplate';

export const PujaPortalsPage: React.FC = () => {
  return (
    <>
    <NicheLandingTemplate
      seoTitle="Festival & Puja Portals | TrioCraft"
      seoDescription="Custom festival and temple puja portals with online puja booking, live aarti streaming, UPI donations, and QR passes."
      badge="Festival & Community Portals"
      headline="Festival & Puja Portals"
      subheadline="Bring devotees together online with seamless puja booking, live aarti streaming, instant UPI donations, and QR-verified event passes."
      benefits={[
        {
          title: 'Online Puja Booking & QR Passes',
          description:
            'Let devotees book sevas, archana, or festival slots online and receive instant QR-coded entry passes.',
        },
        {
          title: 'Live Aarti Streaming',
          description:
            'Embed high-availability live video streams so devotees anywhere in the world can join daily aarti and special darshan.',
        },
        {
          title: 'Instant UPI Donations',
          description:
            'Frictionless UPI and payment gateway integration for transparent, instant festival and temple contributions.',
        },
      ]}
      caseStudyTitle="Vinayaka Chaturthi Community Portal"
      caseStudyDescription="Built a dedicated festival portal featuring online puja & seva bookings, live aarti streaming, committee coordination, and instant UPI donation tracking for devotees."
      caseStudyLink="/projects/vinayaka-chaturthi-portal"
      faqs={[
        {
          q: 'Can devotees donate via UPI apps like GPay and PhonePe?',
          a: 'Yes, we integrate standard UPI deep links and QR codes so devotees can contribute in seconds from any UPI app.',
        },
        {
          q: 'How do QR passes work at the venue?',
          a: 'After booking a puja or event slot, the devotee receives a unique QR pass that volunteers can scan at the entrance.',
        },
        {
          q: 'Can the portal handle high traffic during peak festival days?',
          a: 'Yes, we build on fast static/edge architectures designed to stay responsive even during peak darshan and aarti hours.',
        },
      ]}
    />
    <div className="bg-linen border-t border-line py-4 text-center text-xs font-mono text-muted">
      Also for:{' '}
      <a href="/restaurant-websites" className="text-clay-ink hover:underline font-semibold">Restaurants in Hyderabad</a>
      {' · '}
      <a href="/clinic-websites" className="text-clay-ink hover:underline font-semibold">Clinics &amp; Hospitals</a>
    </div>
    </>
  );
};
