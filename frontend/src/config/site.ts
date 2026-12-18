/**
 * Central site configuration — single source of truth for contact & social details.
 * Update SITE_PHONE_* here to switch the phone number across the entire site.
 */
export const SITE_PHONE_DISPLAY = '+91 98765 43210';
export const SITE_PHONE_TEL = '+919876543210';
export const SITE_WHATSAPP = 'https://wa.me/919876543210';

export const SITE_EMAIL = 'trioocraaft@gmail.com';
export const SITE_LINKEDIN = 'https://www.linkedin.com/in/trio-craft-697277446';
export const SITE_INSTAGRAM = ''; // Add Instagram URL when ready
export const ENABLE_FREE_MOCKUP_OFFER = false; // Switch to true when ready to launch free mockup offer

export const PACKAGE_PRICES = {
  launch: 4999,
  grow: 9999,
  scale: 14999,
} as const;

export const BUDGET_OPTIONS = [
  'Under ₹10,000',
  '₹10,000–25,000',
  '₹25,000–50,000',
  '₹50,000–1,00,000',
  '₹1,00,000+',
] as const;

export const PRICING_DISCLAIMER =
  'Domain & hosting extra at actuals. GST extra if applicable. 50% to start, 50% at launch.';

export const RESTAURANT_CASE_STUDY_URL = ''; // Add real restaurant case study URL when ready
export const BOOKING_CALENDAR_URL = ''; // Add Calendly/booking URL when ready
export const SITE_AVAILABILITY_TEXT = 'Currently accepting new projects';

export const TESTIMONIALS_VERIFIED = false; // Set true only after confirming testimonials are real
export const PILOT_SLOTS = {
  restaurant: 3,
  clinic: 3,
  puja: 5,
} as const;

export const NEXT_FESTIVAL = {
  name: 'Vinayaka Chavithi',
  date: '2027-09-04T00:00:00+05:30',
} as const;
