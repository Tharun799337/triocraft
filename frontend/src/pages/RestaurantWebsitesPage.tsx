import React from 'react';
import { NicheLandingTemplate } from '../components/NicheLandingTemplate';

export const RestaurantWebsitesPage: React.FC = () => {
  return (
    <>
    <NicheLandingTemplate
      seoTitle="Websites for Restaurants in Hyderabad | TrioCraft"
      seoDescription="Custom restaurant websites in Hyderabad with online menus, table booking, ordering, Google reviews, and launch promotion by TrioCraft."
      badge="Restaurant & Cafe Solutions"
      headline="Websites for Restaurants in Hyderabad"
      subheadline="Turn hungry searchers into dine-in guests and direct online orders — with a fast mobile menu, table booking, Google reviews setup, and launch promotion by our promotion team."
      benefits={[
        {
          title: 'Online Menu & Direct Ordering',
          description:
            'Mobile-first digital menus with photos, categories, and direct WhatsApp or online ordering without heavy aggregator commissions.',
        },
        {
          title: 'Table Booking & Google Reviews',
          description:
            'Instant table reservation requests plus Google Maps and Google Business Profile optimization to boost local discovery.',
        },
        {
          title: 'Launch Promotion Included',
          description:
            'Our promotion team runs local reels, food-creator posts, and targeted Hyderabad ads to bring your first wave of diners.',
        },
      ]}
      caseStudyTitle="Restaurant & Hospitality Digital Launch [TO FILL]"
      caseStudyDescription="We build conversion-focused restaurant websites paired with local Hyderabad promotion campaigns — helping dining spots increase direct table bookings and repeat orders."
      caseStudyLink="/projects"
      faqs={[
        {
          q: 'Can customers order directly without Swiggy or Zomato commissions?',
          a: 'Yes. We set up direct WhatsApp ordering or integrated online ordering so repeat customers can order straight from your website.',
        },
        {
          q: 'How do you help bring customers after the website launches?',
          a: 'Our promotion team creates launch reels, coordinates local food-influencer posts, and runs geo-targeted ads around your restaurant.',
        },
        {
          q: 'Can we update menu items and prices ourselves?',
          a: 'Yes, we can set up an easy-to-update menu structure or handle updates for you with our post-launch support.',
        },
      ]}
    />
    <div className="bg-linen border-t border-line py-4 text-center text-xs font-mono text-muted">
      Also for:{' '}
      <a href="/clinic-websites" className="text-clay-ink hover:underline font-semibold">Clinics &amp; Hospitals</a>
      {' · '}
      <a href="/puja-portals" className="text-clay-ink hover:underline font-semibold">Festival &amp; Puja Portals</a>
    </div>
    </>
  );
};
