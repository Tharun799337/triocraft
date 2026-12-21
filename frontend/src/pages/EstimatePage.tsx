import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { SEO } from '../components/SEO';
import {
  PROJECT_TYPES,
  FEATURE_ADDONS,
  TIMELINE_MULTIPLIERS,
} from '../config/estimate';
import { PRICING_DISCLAIMER, PACKAGE_PRICES } from '../config/site';

export const EstimatePage: React.FC = () => {
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0].id);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<'standard' | 'urgent'>('standard');

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const selectedProject = PROJECT_TYPES.find((p) => p.id === projectType)!;
  const chosenAddons = FEATURE_ADDONS.filter((f) => selectedFeatures.includes(f.id));

  const { multiplier, daysMultiplier } = TIMELINE_MULTIPLIERS[timeline];
  const minPrice = Math.round(
    (selectedProject.minPrice +
      chosenAddons.reduce((sum, a) => sum + a.minPrice, 0)) *
      multiplier
  );
  const maxPrice = Math.round(
    (selectedProject.maxPrice +
      chosenAddons.reduce((sum, a) => sum + a.maxPrice, 0)) *
      multiplier
  );
  const rangeDisplay = `₹${minPrice.toLocaleString('en-IN')} – ₹${maxPrice.toLocaleString('en-IN')}`;

  const minDays = Math.max(
    2,
    Math.round(
      (selectedProject.minDays +
        chosenAddons.reduce((sum, a) => sum + a.minDays, 0)) *
        daysMultiplier
    )
  );
  const maxDays = Math.max(
    minDays,
    Math.round(
      (selectedProject.maxDays +
        chosenAddons.reduce((sum, a) => sum + a.maxDays, 0)) *
        daysMultiplier
    )
  );
  const deliveryDisplay =
    minDays === maxDays
      ? `${minDays} working days`
      : `${minDays}–${maxDays} working days`;

  const prefillMessage = `Estimate Request:\n- Project Type: ${selectedProject.label}\n- Features: ${
    chosenAddons.length > 0 ? chosenAddons.map((a) => a.label).join(', ') : 'None selected'
  }\n- Timeline: ${TIMELINE_MULTIPLIERS[timeline].label}\n- Estimated Range: ${rangeDisplay}\n- Estimated Delivery: ${deliveryDisplay}`;

  return (
    <>
      <SEO
        title="Get an Instant Estimate | TrioCraft"
        description="Calculate a quick ballpark estimate for your website, app, AI chatbot, or puja portal with TrioCraft."
      />

      <div className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            <span>Instant Estimate</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
            Get an Instant <span className="text-clay-ink">Project Estimate</span>
          </h1>
          <p className="text-sm sm:text-base text-muted">
            Select your project type, features, and timeline to see a ballpark range.
          </p>
        </div>

        <div className="rounded-3xl bg-linen border border-line p-6 sm:p-10 shadow-sm space-y-8">
          {/* Step 1: Project Type */}
          <div className="space-y-3">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-forest">
              Step 1: Project Type
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PROJECT_TYPES.map((pt) => (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => setProjectType(pt.id)}
                  className={`p-3.5 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer ${
                    projectType === pt.id
                      ? 'bg-forest-deep text-linen border-forest-deep'
                      : 'bg-panel text-forest border-line hover:border-clay'
                  }`}
                >
                  {pt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Feature Checkboxes */}
          <div className="space-y-3">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-forest">
              Step 2: Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FEATURE_ADDONS.map((feat) => {
                const checked = selectedFeatures.includes(feat.id);
                return (
                  <label
                    key={feat.id}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                      checked
                        ? 'bg-sage-tint border-sage text-forest'
                        : 'bg-panel border-line text-muted'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFeature(feat.id)}
                      className="sr-only"
                    />
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        checked ? 'text-sage-ink' : 'text-sand'
                      }`}
                    />
                    <span className="text-sm font-medium">{feat.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Step 3: Timeline */}
          <div className="space-y-3">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-forest">
              Step 3: Timeline
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(['standard', 'urgent'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTimeline(key)}
                  className={`p-3.5 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer ${
                    timeline === key
                      ? 'bg-forest-deep text-linen border-forest-deep'
                      : 'bg-panel text-forest border-line hover:border-clay'
                  }`}
                >
                  {TIMELINE_MULTIPLIERS[key].label}
                </button>
              ))}
            </div>
          </div>

          {/* Result */}
          <div className="rounded-2xl bg-panel border border-line p-6 text-center space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-muted">
              Estimated Range
            </div>
            <div className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
              {rangeDisplay}
            </div>
            {maxPrice > PACKAGE_PRICES.scale && (
              <div className="inline-block px-3 py-1 rounded-full bg-clay-tint border border-sand text-clay-ink text-xs font-mono font-bold">
                Custom quote above Scale (₹{PACKAGE_PRICES.scale.toLocaleString('en-IN')}+)
              </div>
            )}
            <div className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold">
              <Clock className="w-3.5 h-3.5" />
              <span>Estimated Delivery: {deliveryDisplay}</span>
            </div>
            <p className="text-xs sm:text-sm text-muted">
              Aligned with our Launch (₹{PACKAGE_PRICES.launch.toLocaleString('en-IN')}), Grow (₹{PACKAGE_PRICES.grow.toLocaleString('en-IN')}), and Scale (₹{PACKAGE_PRICES.scale.toLocaleString('en-IN')}) packages. Get an exact fixed quote free.
            </p>
            <p className="text-[11px] text-muted/80 font-mono">
              {PRICING_DISCLAIMER}
            </p>
            <Link
              to={`/contact?message=${encodeURIComponent(prefillMessage)}`}
              className="btn-brand px-8 py-3.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
