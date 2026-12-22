import React, { useState, useRef, useEffect } from 'react';
import { MoveHorizontal } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const hasAutoPlayedRef = useRef(false);
  const userInteractedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const stopAuto = () => {
    userInteractedRef.current = true;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const updatePosition = (clientX: number) => {
    stopAuto();
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition(Math.round((x / rect.width) * 100));
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAutoPlayedRef.current || userInteractedRef.current) return;

        hasAutoPlayedRef.current = true;
        observer.disconnect();

        // Keyframes: centre (50) -> Before (88, pause 700ms) -> After (12, pause 700ms) -> centre (50)
        const segments: Array<{ from: number; to: number; duration: number }> = [
          { from: 50, to: 88, duration: 700 },
          { from: 88, to: 88, duration: 700 },
          { from: 88, to: 12, duration: 900 },
          { from: 12, to: 12, duration: 700 },
          { from: 12, to: 50, duration: 700 },
        ];

        let segIndex = 0;
        let segStart = performance.now();

        const step = (now: number) => {
          if (userInteractedRef.current) return;
          const seg = segments[segIndex];
          if (!seg) return;

          const elapsed = now - segStart;
          const t = Math.min(1, elapsed / seg.duration);
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          setPosition(Math.round(seg.from + (seg.to - seg.from) * eased));

          if (t >= 1) {
            segIndex += 1;
            segStart = now;
          }
          if (segIndex < segments.length) {
            rafRef.current = requestAnimationFrame(step);
          }
        };

        rafRef.current = requestAnimationFrame(step);
      },
      { threshold: 0.5 }
    );

    observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-6">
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
        onPointerDown={(e) => updatePosition(e.clientX)}
        onMouseMove={(e) => e.buttons === 1 && updatePosition(e.clientX)}
        onTouchStart={(e) => e.touches[0] && updatePosition(e.touches[0].clientX)}
        onTouchMove={(e) => e.touches[0] && updatePosition(e.touches[0].clientX)}
        className="relative w-full h-72 sm:h-96 rounded-3xl overflow-hidden border border-line shadow-sm select-none cursor-ew-resize touch-pan-y"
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

      {/* Quick Before / After Tap Buttons */}
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            stopAuto();
            setPosition(90);
          }}
          className="px-4 py-1.5 rounded-full border border-line bg-panel text-xs font-mono font-bold text-forest hover:border-clay cursor-pointer"
        >
          Before
        </button>
        <button
          type="button"
          onClick={() => {
            stopAuto();
            setPosition(50);
          }}
          className="px-4 py-1.5 rounded-full border border-line bg-panel text-xs font-mono font-bold text-forest hover:border-clay cursor-pointer"
        >
          Split
        </button>
        <button
          type="button"
          onClick={() => {
            stopAuto();
            setPosition(10);
          }}
          className="px-4 py-1.5 rounded-full border border-line bg-panel text-xs font-mono font-bold text-forest hover:border-clay cursor-pointer"
        >
          After
        </button>
      </div>
    </section>
  );
};
