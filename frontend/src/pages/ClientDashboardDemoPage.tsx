import React from 'react';
import { LayoutDashboard, ShoppingBag, MessageSquare, BarChart3 } from 'lucide-react';
import { SEO } from '../components/SEO';

const SAMPLE_ORDERS = [
  { id: '#1042', item: 'Sample — Nizami Chicken Biryani x2', status: 'WhatsApp Sent', amount: '₹680' },
  { id: '#1041', item: 'Sample — Paneer Tikka + Garlic Naan', status: 'Confirmed', amount: '₹335' },
  { id: '#1040', item: 'Sample — Irani Chai & Biscuits x4', status: 'Delivered', amount: '₹240' },
];

export const ClientDashboardDemoPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Client Dashboard Preview (Sample) | TrioCraft"
        description="Sample client dashboard preview showing how TrioCraft clients track orders, enquiries, and analytics."
      />
      <div className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold uppercase tracking-wider">
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Sample Data · Client Dashboard Preview</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
            Client <span className="text-clay-ink">Dashboard Preview</span>
          </h1>
          <p className="text-sm text-muted">
            All numbers below are sample data to show what your admin panel looks like.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-linen border border-line p-5 space-y-1">
            <ShoppingBag className="w-5 h-5 text-clay-ink" />
            <div className="text-xs font-mono text-muted">Sample Orders Today</div>
            <div className="text-2xl font-display font-extrabold text-forest">18</div>
          </div>
          <div className="rounded-2xl bg-linen border border-line p-5 space-y-1">
            <MessageSquare className="w-5 h-5 text-sage-ink" />
            <div className="text-xs font-mono text-muted">Sample Enquiries</div>
            <div className="text-2xl font-display font-extrabold text-forest">7</div>
          </div>
          <div className="rounded-2xl bg-linen border border-line p-5 space-y-1">
            <BarChart3 className="w-5 h-5 text-clay-ink" />
            <div className="text-xs font-mono text-muted">Sample Page Views</div>
            <div className="text-2xl font-display font-extrabold text-forest">420</div>
          </div>
        </div>

        <div className="rounded-3xl bg-linen border border-line p-6 space-y-4">
          <h2 className="text-sm font-mono font-bold uppercase text-forest">Sample Recent Orders</h2>
          <div className="divide-y divide-line">
            {SAMPLE_ORDERS.map((o) => (
              <div key={o.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <strong className="text-forest">{o.id}</strong> · <span className="text-muted">{o.item}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-sage-tint text-sage-ink font-mono">{o.status}</span>
                  <strong className="text-forest font-mono">{o.amount}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
