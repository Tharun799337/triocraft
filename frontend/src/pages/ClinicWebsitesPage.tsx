import React from 'react';
import { NicheLandingTemplate } from '../components/NicheLandingTemplate';

export const ClinicWebsitesPage: React.FC = () => {
  return (
    <>
    <NicheLandingTemplate
      seoTitle="Websites for Clinics & Hospitals | TrioCraft"
      seoDescription="Custom websites and portals for clinics and hospitals with doctor booking, OPD schedules, and 24/7 AI triage chatbots."
      badge="Healthcare & Clinical Systems"
      headline="Websites for Clinics & Hospitals"
      subheadline="Make it effortless for patients to find doctors, check OPD schedules, book appointments, and get instant answers with a 24/7 AI triage chatbot."
      benefits={[
        {
          title: 'Doctor Booking & OPD Schedules',
          description:
            'Clear department-wise doctor profiles, live OPD timings, and frictionless online appointment booking.',
        },
        {
          title: '24/7 AI Triage Chatbot',
          description:
            'An intelligent conversational assistant that answers patient questions, guides them to the right department, and flags emergencies.',
        },
        {
          title: 'Patient-First Mobile Experience',
          description:
            'Fast, accessible design with click-to-call, WhatsApp appointment support, and Google Maps directions.',
        },
      ]}
      caseStudyTitle="CareGrid Hospital HMS & Real-Time AI Chatbot"
      caseStudyDescription="Engineered clinical web portals, OPD scheduling, and a real-time AI patient triage chatbot that helps hospitals handle patient queries and bookings around the clock."
      caseStudyLink="/projects/caregrid-hospital-hms"
      faqs={[
        {
          q: 'Can patients book appointments directly on WhatsApp or the website?',
          a: 'Yes, we support both online booking forms and direct WhatsApp appointment flows.',
        },
        {
          q: 'What does the AI triage chatbot do?',
          a: 'It answers common clinic questions, helps patients identify the right specialist based on symptoms, and routes urgent cases appropriately.',
        },
        {
          q: 'Can we showcase multiple doctors and departments?',
          a: 'Yes, we structure clean department pages and individual doctor schedules that are easy for patients to browse on mobile.',
        },
      ]}
    />
    <div className="bg-linen border-t border-line py-4 text-center text-xs font-mono text-muted">
      Also for:{' '}
      <a href="/restaurant-websites" className="text-clay-ink hover:underline font-semibold">Restaurants in Hyderabad</a>
      {' · '}
      <a href="/puja-portals" className="text-clay-ink hover:underline font-semibold">Festival &amp; Puja Portals</a>
    </div>
    </>
  );
};
