import React, { useState, useRef } from 'react';
import { MoveHorizontal } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition(Math.round((x / rect.width) * 100));
  };

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <span className="inline-block px-3.5 py-1 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold uppercase tracking-wider">
          Transformation
        </span>
        <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-forest">
          From Outdated to <span className="text-clay-ink">High-Converting</span>
        </h2>
        <p className="text-xs sm:text-sm font-mono text-muted">Drag to see what we do.</p>
      </div>

      <div
        ref={containerRef}
        onMouseMove={(e) => e.buttons === 1 && updatePosition(e.clientX)}
        onTouchMove={(e) => e.touches[0] && updatePosition(e.touches[0].clientX)}
        onClick={(e) => updatePosition(e.clientX)}
        className="relative w-full h-72 sm:h-96 rounded-3xl overflow-hidden border border-line shadow-sm select-none cursor-ew-resize"
      >
        {/* Right Side: Modern TrioCraft Site */}
        <div className="absolute inset-0 bg-forest-deep text-linen p-6 sm:p-10 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-sand">
              After · TrioCraft Build
            </span>
            <span className="px-3 py-1 rounded-full bg-clay-ink text-linen text-[10px] font-mono font-bold uppercase">
              Mobile-First + WhatsApp
            </span>
          </div>
          <div className="space-y-3 max-w-md">
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold">
              Fast, Clear &amp; Built to Book Customers
            </h3>
            <p className="text-xs sm:text-sm text-sand">
              Instant WhatsApp ordering, Google Maps SEO, and clean mobile UX that loads in under 1.5 seconds.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="px-4 py-2 rounded-full bg-clay-ink text-linen text-xs font-bold">
              Book Now
            </span>
            <span className="px-4 py-2 rounded-full border border-linen/30 text-linen text-xs font-bold">
              View Menu
            </span>
          </div>
        </div>

        {/* Left Side: Outdated Site (clipped) */}
        <div
          className="absolute inset-0 bg-stone-200 text-stone-700 p-6 sm:p-10 flex flex-col justify-between border-r-2 border-clay-ink"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-stone-500">
              Before · Outdated Site
            </span>
            <span className="px-2 py-0.5 bg-stone-300 text-stone-600 text-[10px] font-mono">
              Slow · No Mobile Menu
            </span>
          </div>
          <div className="space-y-2 max-w-md">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-800">
              Welcome to Our Business Website
            </h3>
            <p className="text-xs sm:text-sm text-stone-600">
              Cluttered layout, tiny text on phones, no WhatsApp button, and hard-to-find contact details.
            </p>
          </div>
          <div className="text-xs underline text-blue-700">Click here to email us...</div>
        </div>

        {/* Drag Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-clay-ink pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-clay-ink text-linen flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>
      </div>
    </section>
  );
};
