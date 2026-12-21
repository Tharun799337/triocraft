import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, CheckCircle2, XCircle, MessageCircle, ArrowRight, AlertTriangle } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PACKAGE_PRICES, SITE_WHATSAPP } from '../config/site';

interface HealthResult {
  reachable: boolean;
  url: string;
  loadTimeMs?: number;
  score?: number;
  checks?: {
    https: boolean;
    mobileFriendly: boolean;
    fastLoad: boolean;
    whatsappOrContact: boolean;
    menuOrPrices: boolean;
  };
}

const CHECKLIST_QUESTIONS = [
  'Does your site use HTTPS (padlock icon in browser)?',
  'Is it easy to read and tap on a phone without zooming?',
  'Does it load in under 3 seconds on mobile data?',
  'Is there a visible WhatsApp or Call button on the first screen?',
  'Can visitors see your menu/services and prices without calling?',
  'Does your business appear on Google Maps with updated timings?',
];

export const HealthScorePage: React.FC = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<HealthResult | null>(null);
  const [checklist, setChecklist] = useState<boolean[]>(Array(6).fill(false));

  const apiBase = import.meta.env.VITE_API_URL ?? '';

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch(`${apiBase}/api/health-score`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not check this URL.');
      } else {
        setResult(data);
      }
    } catch {
      setResult({ reachable: false, url });
    } finally {
      setLoading(false);
    }
  };

  const checklistScore = Math.round((checklist.filter(Boolean).length / CHECKLIST_QUESTIONS.length) * 100);
  const displayScore = result?.reachable ? (result.score ?? 0) : checklistScore;
  const whatsappUrl = `${SITE_WHATSAPP}?text=${encodeURIComponent(
    `Hi TrioCraft, I checked my website (${result?.url || url || 'my business'}) and got a Health Score of ${displayScore}/100. Can you help fix it?`
  )}`;

  const topFixes: string[] = [];
  if (result?.reachable && result.checks) {
    if (!result.checks.mobileFriendly) topFixes.push('Add mobile-first responsive layout so phone visitors can tap easily.');
    if (!result.checks.whatsappOrContact) topFixes.push('Add a sticky WhatsApp & Call button on the first screen.');
    if (!result.checks.menuOrPrices) topFixes.push('Show clear services, menu, or starting prices upfront.');
    if (!result.checks.https) topFixes.push('Enable HTTPS SSL security so browsers do not show "Not Secure".');
    if (!result.checks.fastLoad) topFixes.push('Compress images and scripts to load under 2.5 seconds.');
  }

  return (
    <>
      <SEO
        title="Free Website Health Score | TrioCraft"
        description="Check your website's mobile-friendliness, speed, HTTPS, and WhatsApp conversion readiness in seconds."
      />

      <div className="py-16 md:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold uppercase tracking-wider">
            <Activity className="w-3.5 h-3.5" />
            <span>Free Website Health Score</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
            How Healthy Is Your <span className="text-clay-ink">Website?</span>
          </h1>
          <p className="text-sm text-muted">
            Paste your website URL for an instant, honest check — no email gate required.
          </p>
        </div>

        <form onSubmit={handleCheck} className="rounded-3xl bg-linen border border-line p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="e.g. yourbusiness.com"
              className="flex-1 px-4 py-3 rounded-xl bg-panel border border-line text-sm text-forest focus:outline-none focus:border-sage"
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-brand px-6 py-3 rounded-xl text-xs uppercase tracking-wider font-bold cursor-pointer"
            >
              {loading ? 'Checking...' : 'Check Score'}
            </button>
          </div>
          {error && <p className="text-xs text-clay-ink font-mono">{error}</p>}
        </form>

        {result && result.reachable && result.checks && (
          <div className="rounded-3xl bg-panel border border-line p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
              <div>
                <div className="text-xs font-mono uppercase text-muted">Measured Score</div>
                <div className="text-4xl font-display font-extrabold text-forest">
                  {result.score} <span className="text-lg text-muted">/ 100</span>
                </div>
              </div>
              <div className="text-xs font-mono text-muted">
                Load time: <strong className="text-forest">{result.loadTimeMs} ms</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                ['HTTPS Security', result.checks.https],
                ['Mobile-Friendly Viewport', result.checks.mobileFriendly],
                ['Fast Load (< 2.5s)', result.checks.fastLoad],
                ['WhatsApp / Contact Present', result.checks.whatsappOrContact],
                ['Menu / Prices / Booking Visible', result.checks.menuOrPrices],
              ].map(([label, ok]) => (
                <div key={String(label)} className="flex items-center gap-2 p-3 rounded-xl bg-linen border border-line">
                  {ok ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-clay-ink shrink-0" />
                  )}
                  <span className="font-medium text-forest">{String(label)}</span>
                </div>
              ))}
            </div>

            {topFixes.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-sm font-mono font-bold uppercase text-forest">Top Fixes</h2>
                <ul className="space-y-1.5 text-xs text-muted list-disc pl-5">
                  {topFixes.slice(0, 3).map((fix) => (
                    <li key={fix}>{fix}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand px-6 py-3 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>We fix all this from ₹{PACKAGE_PRICES.launch.toLocaleString('en-IN')}</span>
              </a>
              <Link
                to="/contact"
                className="text-xs font-mono font-bold text-clay-ink hover:underline inline-flex items-center gap-1"
              >
                <span>Or request a free quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {result && !result.reachable && (
          <div className="rounded-3xl bg-panel border border-line p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3 text-xs text-muted">
              <AlertTriangle className="w-4 h-4 text-clay-ink shrink-0 mt-0.5" />
              <div>
                <strong className="text-forest">Could not reach that URL automatically.</strong> Answer these 6 quick questions for an honest <strong className="text-forest">Estimate</strong>:
              </div>
            </div>

            <div className="space-y-2.5">
              {CHECKLIST_QUESTIONS.map((q, idx) => (
                <label key={q} className="flex items-center gap-3 p-3 rounded-xl bg-linen border border-line text-xs text-forest cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checklist[idx]}
                    onChange={() =>
                      setChecklist((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                    }
                    className="accent-clay-ink"
                  />
                  <span>{q}</span>
                </label>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-line">
              <div>
                <div className="text-xs font-mono uppercase text-muted">Estimated Score</div>
                <div className="text-2xl font-display font-extrabold text-forest">
                  {checklistScore} / 100
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand px-6 py-3 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>We fix all this from ₹{PACKAGE_PRICES.launch.toLocaleString('en-IN')}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
