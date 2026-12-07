/**
 * Estimate Calculator Configuration
 * Replace null values with real INR numbers when ready.
 * While null, the calculator displays "[TO FILL]" instead of inventing prices.
 */
export interface EstimateOption {
  id: string;
  label: string;
  minPrice: number | null; // [TO FILL]
  maxPrice: number | null; // [TO FILL]
}

export const PROJECT_TYPES: EstimateOption[] = [
  { id: 'business-website', label: 'Business Website', minPrice: null, maxPrice: null },
  { id: 'ecommerce', label: 'E-Commerce', minPrice: null, maxPrice: null },
  { id: 'web-app', label: 'Web App', minPrice: null, maxPrice: null },
  { id: 'ai-chatbot', label: 'AI Chatbot', minPrice: null, maxPrice: null },
  { id: 'puja-portal', label: 'Puja Portal', minPrice: null, maxPrice: null },
];

export const FEATURE_ADDONS: EstimateOption[] = [
  { id: 'online-payments', label: 'Online Payments (UPI / Cards)', minPrice: null, maxPrice: null },
  { id: 'booking-system', label: 'Booking System', minPrice: null, maxPrice: null },
  { id: 'admin-dashboard', label: 'Admin Dashboard', minPrice: null, maxPrice: null },
  { id: 'whatsapp-integration', label: 'WhatsApp Integration', minPrice: null, maxPrice: null },
  { id: 'promotion-launch', label: 'Promotion Launch Package', minPrice: null, maxPrice: null },
  { id: 'multi-language', label: 'Multi-language Support', minPrice: null, maxPrice: null },
];

export const TIMELINE_MULTIPLIERS = {
  standard: { label: 'Standard Timeline', multiplier: 1 },
  urgent: { label: 'Urgent Delivery', multiplier: 1.25 },
};
