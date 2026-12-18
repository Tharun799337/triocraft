import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Calculator, ArrowRight } from 'lucide-react';
import { PROJECT_TYPES, TIMELINE_MULTIPLIERS } from '../config/estimate';

export const HeroDemoStrip: React.FC = () => {
  const [projectId, setProjectId] = useState(PROJECT_TYPES[0].id);
  const [timeline, setTimeline] = useState<'standard' | 'urgent'>('standard');

  const selected = PROJECT_TYPES.find((p) => p.id === projectId) || PROJECT_TYPES[0];
  const { multiplier, daysMultiplier } = TIMELINE_MULTIPLIERS[timeline];
  const minPrice = Math.round(selected.minPrice * multiplier);
  const maxPrice = Math.round(selected.maxPrice * multiplier);
  const minDays = Math.max(2, Math.round(selected.minDays * daysMultiplier));

  const openChatbot = () => {
    const btn = document.querySelector<HTMLButtonElement>('button[aria-label*="AI" i], button[title*="AI" i]');
    if (btn) btn.click();
    else window.dispatchEvent(new CustomEvent('triocraft:open-chat'));
  };

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: AI Demo Chat */}
        <div className="rounded-2xl bg-linen border border-line p-6 flex flex-col justify-between gap-4 shadow-xs">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-clay-ink">
              <Bot className="w-3.5 h-3.5" />
              <span>Try It in 10 Seconds</span>
            </span>
            <h3 className="text-lg font-display font-bold text-forest">
              Chat with our AI demo
            </h3>
            <p className="text-xs text-muted leading-relaxed">
              Ask about pricing, delivery timelines, or how we build + promote websites in Hyderabad.
            </p>
          </div>
          <button
            type="button"
            onClick={openChatbot}
            className="btn-brand px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center justify-center gap-2 w-fit cursor-pointer"
          >
            <Bot className="w-4 h-4" />
            <span>Open AI Demo Chat</span>
          </button>
        </div>

        {/* Card 2: Mini 30-Second Estimator */}
        <div className="rounded-2xl bg-panel border border-line p-6 flex flex-col justify-between gap-4 shadow-xs">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-sage-ink">
              <Calculator className="w-3.5 h-3.5" />
              <span>Get Your Price in 30 Seconds</span>
            </span>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                aria-label="Select project type"
                className="rounded-xl border border-line bg-linen px-3 py-2 text-xs font-medium text-forest"
              >
                {PROJECT_TYPES.map((pt) => (
                  <option key={pt.id} value={pt.id}>
                    {pt.label}
                  </option>
                ))}
              </select>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value as 'standard' | 'urgent')}
                aria-label="Select timeline"
                className="rounded-xl border border-line bg-linen px-3 py-2 text-xs font-medium text-forest"
              >
                <option value="standard">{TIMELINE_MULTIPLIERS.standard.label}</option>
                <option value="urgent">{TIMELINE_MULTIPLIERS.urgent.label}</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div>
              <div className="text-lg font-display font-extrabold text-forest">
                ₹{minPrice.toLocaleString('en-IN')} – ₹{maxPrice.toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] font-mono text-muted">
                Est. delivery: ~{minDays} working days
              </div>
            </div>
            <Link
              to="/estimate"
              className="text-xs font-mono font-bold text-clay-ink hover:underline inline-flex items-center gap-1"
            >
              <span>Full Calculator</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
