import React, { useState } from 'react';
import { Video, CheckCircle2, FileDown, Send } from 'lucide-react';

export const FreeAuditSection: React.FC = () => {
  const [url, setUrl] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim() || !contact.trim()) return;
    setLoading(true);
    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:4000';
      await fetch(`${apiBase}/api/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Website Audit Request',
          email: contact.includes('@') ? contact.trim() : 'audit@triocraft.in',
          phone: contact.includes('@') ? '' : contact.trim(),
          service: 'Free Website Audit',
          message: `Audit requested for URL: ${url.trim()} | Contact: ${contact.trim()}`,
          tag: 'AUDIT',
        }),
      });
    } catch {
      // Non-blocking
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  };

  return (
    <section id="free-audit" className="w-full py-16 sm:py-20 bg-panel border-y border-line">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-linen border border-line p-7 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-clay-tint border border-sand text-clay-ink text-xs font-mono font-bold uppercase tracking-wider">
              <Video className="w-3.5 h-3.5" />
              <span>Free Website Audit</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-forest">
              3 Things Losing You Customers
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              We record a short video audit of your website — 3 things losing you customers — free, no obligation.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-muted">
              <FileDown className="w-4 h-4 text-sage-ink shrink-0" />
              <span>
                Bonus: 10-Point Website Checklist for Business Owners (sent via auto-reply)
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="p-6 rounded-2xl bg-sage-tint border border-sand text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-sage-ink mx-auto" />
                <div className="font-display font-bold text-forest">Audit Request Received!</div>
                <p className="text-xs text-muted">
                  We reply within 2 hours, 7 days a week, with your video audit &amp; checklist.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Your website URL (e.g. https://yourbusiness.com)"
                  className="w-full px-4 py-3 rounded-xl bg-panel border border-line text-sm text-forest focus:outline-none focus:border-sage"
                />
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Your WhatsApp number or Email"
                  className="w-full px-4 py-3 rounded-xl bg-panel border border-line text-sm text-forest focus:outline-none focus:border-sage"
                />
                <label className="flex items-start gap-2 text-xs text-muted cursor-pointer">
                  <input type="checkbox" required className="mt-0.5 accent-clay-ink" />
                  <span>
                    I agree to the{' '}
                    <a href="/privacy" className="text-clay-ink underline">
                      Privacy Policy
                    </a>{' '}
                    and consent to TrioCraft contacting me.
                  </span>
                </label>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-brand py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? 'Sending...' : 'Send My Free Audit'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
