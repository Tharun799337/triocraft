import { PACKAGE_PRICES } from './site';

/**
 * Estimate Calculator Configuration
 * Pricing and delivery estimates aligned with TrioCraft Launch, Grow, and Scale tiers.
 */
export interface EstimateOption {
  id: string;
  label: string;
  minPrice: number;
  maxPrice: number;
  minDays: number;
  maxDays: number;
}

export const PROJECT_TYPES: EstimateOption[] = [
  { id: 'business-website', label: 'Business Website', minPrice: PACKAGE_PRICES.launch, maxPrice: 7999, minDays: 3, maxDays: 5 },
  { id: 'restaurant-website', label: 'Restaurant Website', minPrice: PACKAGE_PRICES.launch, maxPrice: PACKAGE_PRICES.scale, minDays: 3, maxDays: 10 },
  { id: 'clinic-website', label: 'Clinic Website', minPrice: PACKAGE_PRICES.launch, maxPrice: PACKAGE_PRICES.scale, minDays: 3, maxDays: 10 },
  { id: 'ecommerce', label: 'E-Commerce', minPrice: PACKAGE_PRICES.grow, maxPrice: PACKAGE_PRICES.scale, minDays: 7, maxDays: 12 },
  { id: 'web-app', label: 'Web App', minPrice: PACKAGE_PRICES.scale, maxPrice: 24999, minDays: 12, maxDays: 18 },
  { id: 'ai-chatbot', label: 'AI Chatbot', minPrice: 7999, maxPrice: 12999, minDays: 5, maxDays: 8 },
  { id: 'puja-portal', label: 'Puja Portal', minPrice: PACKAGE_PRICES.grow, maxPrice: PACKAGE_PRICES.scale, minDays: 7, maxDays: 12 },
];

export const FEATURE_ADDONS: EstimateOption[] = [
  { id: 'online-payments', label: 'Online Payments (UPI / Cards)', minPrice: 1500, maxPrice: 2500, minDays: 1, maxDays: 2 },
  { id: 'booking-system', label: 'Booking System', minPrice: 2500, maxPrice: 4000, minDays: 2, maxDays: 3 },
  { id: 'admin-dashboard', label: 'Admin Dashboard', minPrice: 3000, maxPrice: 5000, minDays: 2, maxDays: 4 },
  { id: 'whatsapp-integration', label: 'WhatsApp Integration', minPrice: 1000, maxPrice: 1500, minDays: 1, maxDays: 1 },
  { id: 'promotion-launch', label: 'Promotion Launch Package', minPrice: 4000, maxPrice: 6000, minDays: 3, maxDays: 5 },
  { id: 'multi-language', label: 'Multi-language Support', minPrice: 2000, maxPrice: 3500, minDays: 2, maxDays: 3 },
];

export const TIMELINE_MULTIPLIERS = {
  standard: { label: 'Standard Timeline', multiplier: 1, daysMultiplier: 1 },
  urgent: { label: 'Urgent Delivery', multiplier: 1.25, daysMultiplier: 0.6 },
};
