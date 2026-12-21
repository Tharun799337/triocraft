import React, { useState } from 'react';
import { Sparkles, Heart, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/SEO';

const SEVAS = [
  { id: 'archana', label: 'Sample Archana Seva', amount: 151 },
  { id: 'annadanam', label: 'Sample Annadanam Contribution', amount: 501 },
  { id: 'prasadam', label: 'Sample Laddu Prasadam Box', amount: 251 },
];

export const PujaDonationDemoPage: React.FC = () => {
  const [totalDonations, setTotalDonations] = useState(124);
  const [selectedSeva, setSelectedSeva] = useState(SEVAS[0]);
  const [booked, setBooked] = useState(false);

  const handleDemoBook = (e: React.FormEvent) => {
    e.preventDefault();
    setTotalDonations((c) => c + 1);
    setBooked(true);
  };

  return (
    <>
      <SEO
        title="Puja Donation & Prasadam Demo | TrioCraft"
        description="Sample festival donation counter and prasadam booking demo by TrioCraft."
      />
      <div className="py-16 md:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sample Build · No Real Payments</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
            Puja Donation &amp; <span className="text-clay-ink">Prasadam</span> Demo
          </h1>
          <p className="text-sm text-muted">
            Interactive sample flow for festival committees. No real money is charged.
          </p>
        </div>

        <div className="rounded-3xl bg-forest-deep text-linen p-6 text-center space-y-1">
          <div className="text-xs font-mono uppercase text-sand">Sample Devotee Contributions</div>
          <div className="text-4xl font-display font-extrabold">{totalDonations}</div>
        </div>

        <form onSubmit={handleDemoBook} className="rounded-3xl bg-linen border border-line p-6 sm:p-10 space-y-5 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {SEVAS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSelectedSeva(s);
                  setBooked(false);
                }}
                className={`p-4 rounded-xl border text-left cursor-pointer ${
                  selectedSeva.id === s.id
                    ? 'bg-forest-deep text-linen border-forest-deep'
                    : 'bg-panel text-forest border-line'
                }`}
              >
                <div className="text-sm font-bold">{s.label}</div>
                <div className="text-xs font-mono opacity-80">₹{s.amount} (Sample)</div>
              </button>
            ))}
          </div>

          <button type="submit" className="btn-brand w-full py-3.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center justify-center gap-2 cursor-pointer">
            <Heart className="w-4 h-4" />
            <span>Simulate Seva / Prasadam Booking</span>
          </button>

          {booked && (
            <div className="rounded-2xl bg-sage-tint border border-sand p-4 flex items-center gap-3 text-xs text-forest">
              <CheckCircle2 className="w-5 h-5 text-sage-ink shrink-0" />
              <span>
                Sample receipt generated for <strong>{selectedSeva.label}</strong> (₹{selectedSeva.amount}).
              </span>
            </div>
          )}
        </form>
      </div>
    </>
  );
};
