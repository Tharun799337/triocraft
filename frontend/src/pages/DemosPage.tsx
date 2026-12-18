import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Sparkles, ArrowRight } from 'lucide-react';
import { FloatingNavbar } from '../components/FloatingNavbar';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';

const LIVE_DEMOS = [
  {
    id: 'aura-coffee',
    badge: '3D Kinetic Web Experience',
    title: 'AURA // Artisan Coffee Roasters',
    subtitle: 'Interactive Three.js 3D Atelier & Brew Bar',
    description:
      'A real-time 3D product showcase featuring scroll-driven vessel disassembly, interactive brew bar fluid/crema switching, roast degree shader simulation, and ambient cafe acoustics.',
    href: '/demos/aura-coffee.html',
    tags: ['Three.js 3D', 'Interactive UI', 'Web Audio', 'Luxury Brand'],
  },
  {
    id: 'godavari-vantillu',
    badge: 'E-Commerce & Heritage Brand',
    title: 'Godavari Vantillu',
    subtitle: 'Authentic Andhra Sweets, Pickles & Karam Podulu',
    description:
      'A rich, conversion-focused storefront for traditional Andhra delicacies — featuring curated product categories, authentic storytelling, and seamless ordering experience.',
    href: '/demos/godavari-vantillu.html',
    tags: ['E-Commerce', 'Food & Retail', 'Responsive', 'High Conversion'],
  },
  {
    id: 'restaurant-menu',
    badge: 'Sample Build · Restaurant Menu',
    title: 'Sample — Spice Route Kitchen (Demo)',
    subtitle: 'Tappable Digital Menu with Instant WhatsApp Ordering',
    description:
      'Interactive sample menu featuring category filters, veg/non-veg indicators, INR pricing, and one-tap WhatsApp ordering per dish.',
    href: '/demos/restaurant-menu',
    tags: ['Digital Menu', 'WhatsApp Ordering', 'Mobile-First', 'Sample Build'],
  },
  {
    id: 'estimate-calculator',
    badge: 'Interactive Tool',
    title: 'Instant Project Estimate Calculator',
    subtitle: 'Live INR Pricing & Delivery Timeline Estimator',
    description:
      'Select your project type, feature add-ons, and timeline to get an instant ballpark price range and working-day delivery estimate.',
    href: '/estimate',
    tags: ['Calculator', 'Transparent Pricing', 'Interactive'],
  },
];

export const DemosPage: React.FC = () => {
  return (
    <div className="relative min-h-screen text-forest font-sans selection:bg-clay-tint selection:text-clay-ink overflow-x-hidden bg-linen">
      <SEO
        title="Live Interactive Demos | TrioCraft"
        description="Explore live interactive website demos built by TrioCraft — from real-time 3D product experiences to high-converting e-commerce storefronts."
      />

      <FloatingNavbar />

      <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-24">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-panel border border-line text-xs font-mono uppercase tracking-wider text-clay-ink mb-4">
            <span className="w-2 h-2 rounded-full bg-sage-ink animate-pulse" />
            All demos are sample builds by TrioCraft.
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold font-display text-forest tracking-tight">
            Interactive <span className="text-clay-ink">Live Demos</span>
          </h1>
          <p className="mt-4 text-base text-muted leading-relaxed">
            Click any demo below to launch the full live website in a new tab and experience our design, speed, and interactivity firsthand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LIVE_DEMOS.map((demo) => (
            <div
              key={demo.id}
              className="rounded-3xl glass-card bg-linen/95 border border-line shadow-card-3d p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-tint border border-sand text-[11px] font-mono font-semibold text-sage-ink mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  {demo.badge}
                </div>

                <h2 className="text-2xl font-bold font-display text-forest">
                  {demo.title}
                </h2>
                <p className="text-xs font-mono text-clay-ink font-semibold mt-1">
                  {demo.subtitle}
                </p>

                <p className="text-sm text-muted leading-relaxed mt-4">
                  {demo.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {demo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-panel border border-line text-[11px] font-mono text-forest"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-line">
                <a
                  href={demo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-forest text-linen font-semibold text-xs uppercase tracking-wider hover:bg-forest/90 transition-all shadow-sm"
                >
                  <span>Launch Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-linen hover:bg-panel text-forest border border-line font-semibold text-xs uppercase tracking-wider transition-all"
                >
                  <span>Build Like This</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};
