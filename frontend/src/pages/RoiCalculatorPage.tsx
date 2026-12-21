import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, ArrowRight, MessageCircle } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PACKAGE_PRICES, SITE_WHATSAPP } from '../config/site';

export const RoiCalculatorPage: React.FC = () => {
  const [extraOrdersPerDay, setExtraOrdersPerDay] = useState(3);
  const [avgBill, setAvgBill] = useState(350);

  const monthlyRevenue = extraOrdersPerDay * avgBill * 30;
  const launchCost = PACKAGE_PRICES.launch;
  const paybackDays = monthlyRevenue > 0 ? Math.max(1, Math.ceil((launchCost / monthlyRevenue) * 30)) : 0;

  return (
    <>
      <SEO
        title="ROI Calculator (Estimate) | TrioCraft"
        description="Estimate how extra direct orders per day compare against a ₹4,999 website investment."
      />
      <div className="py-16 md:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>ROI Estimator · Sample Math</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
            Website <span className="text-clay-ink">ROI Calculator</span>
          </h1>
          <p className="text-sm text-muted">
            See how even a few extra direct orders per day compare against our ₹{launchCost.toLocaleString('en-IN')} Launch package.
          </p>
        </div>

        <div className="rounded-3xl bg-linen border border-line p-6 sm:p-10 space-y-6 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <label className="space-y-2 block">
              <span className="text-xs font-mono font-bold uppercase text-forest block">
                Extra Direct Orders / Day: <strong className="text-clay-ink">{extraOrdersPerDay}</strong>
              </span>
              <input
                type="range"
                min={1}
                max={20}
                value={extraOrdersPerDay}
                onChange={(e) => setExtraOrdersPerDay(Number(e.target.value))}
                className="w-full accent-clay-ink"
              />
            </label>

            <label className="space-y-2 block">
              <span className="text-xs font-mono font-bold uppercase text-forest block">
                Average Bill (₹): <strong className="text-clay-ink">₹{avgBill}</strong>
              </span>
              <input
                type="range"
                min={100}
                max={2000}
                step={50}
                value={avgBill}
                onChange={(e) => setAvgBill(Number(e.target.value))}
                className="w-full accent-clay-ink"
              />
            </label>
          </div>

          <div className="rounded-2xl bg-panel border border-line p-6 text-center space-y-2">
            <div className="text-xs font-mono uppercase text-muted">Estimated Extra Monthly Revenue</div>
            <div className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
              ₹{monthlyRevenue.toLocaleString('en-IN')} / month
            </div>
            <p className="text-xs font-mono text-sage-ink">
              Assumptions: {extraOrdersPerDay} orders/day × ₹{avgBill} × 30 days. Launch cost (₹{launchCost.toLocaleString('en-IN')}) ≈ {paybackDays} days to break even (estimate only, not a guarantee).
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`${SITE_WHATSAPP}?text=${encodeURIComponent(
                `Hi TrioCraft, I tried the ROI calculator (est. ₹${monthlyRevenue.toLocaleString('en-IN')}/mo) and want to start with the Launch package.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand px-6 py-3 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Start on WhatsApp</span>
            </a>
            <Link
              to="/demos"
              className="text-xs font-mono font-bold text-clay-ink hover:underline inline-flex items-center gap-1"
            >
              <span>All Demos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
