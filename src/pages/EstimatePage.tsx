import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import {
  PROJECT_TYPES,
  FEATURE_ADDONS,
  TIMELINE_MULTIPLIERS,
} from '../config/estimate';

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

  const hasAllPrices =
    selectedProject.minPrice !== null &&
    selectedProject.maxPrice !== null &&
    chosenAddons.every((a) => a.minPrice !== null && a.maxPrice !== null);

  let rangeDisplay = '₹[TO FILL] – ₹[TO FILL]';
  if (hasAllPrices) {
    const mult = TIMELINE_MULTIPLIERS[timeline].multiplier;
    const min = Math.round(
      ((selectedProject.minPrice ?? 0) +
        chosenAddons.reduce((sum, a) => sum + (a.minPrice ?? 0), 0)) *
        mult
    );
    const max = Math.round(
      ((selectedProject.maxPrice ?? 0) +
        chosenAddons.reduce((sum, a) => sum + (a.maxPrice ?? 0), 0)) *
        mult
    );
    rangeDisplay = `₹${min.toLocaleString('en-IN')} – ₹${max.toLocaleString('en-IN')}`;
  }

  const prefillMessage = `Estimate Request:\n- Project Type: ${selectedProject.label}\n- Features: ${
    chosenAddons.length > 0 ? chosenAddons.map((a) => a.label).join(', ') : 'None selected'
  }\n- Timeline: ${TIMELINE_MULTIPLIERS[timeline].label}`;

  return (
    <>
      <SEO
        title="Get an Instant Estimate | TrioCraft"
        description="Calculate a quick ballpark estimate for your website, app, AI chatbot, or puja portal with TrioCraft."
      />

      <div className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-mono font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            <span>Instant Estimate</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[#1a1f22]">
            Get an Instant <span className="text-[#991B1B]">Project Estimate</span>
          </h1>
          <p className="text-sm sm:text-base text-[#475569]">
            Select your project type, features, and timeline to see a ballpark range.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
          {/* Step 1: Project Type */}
          <div className="space-y-3">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#1a1f22]">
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
                      ? 'bg-[#0A0A0C] text-white border-[#0A0A0C]'
                      : 'bg-slate-50 text-[#1a1f22] border-slate-200 hover:border-amber-400'
                  }`}
                >
                  {pt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Feature Checkboxes */}
          <div className="space-y-3">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#1a1f22]">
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
                        ? 'bg-teal-50 border-teal-400 text-[#1a1f22]'
                        : 'bg-slate-50 border-slate-200 text-[#475569]'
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
                        checked ? 'text-teal-600' : 'text-slate-300'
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
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#1a1f22]">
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
                      ? 'bg-[#0A0A0C] text-white border-[#0A0A0C]'
                      : 'bg-slate-50 text-[#1a1f22] border-slate-200 hover:border-amber-400'
                  }`}
                >
                  {TIMELINE_MULTIPLIERS[key].label}
                </button>
              ))}
            </div>
          </div>

          {/* Result */}
          <div className="rounded-2xl bg-[#FAF7F2] border border-slate-200 p-6 text-center space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#5B5D7A]">
              Estimated Range
            </div>
            <div className="text-3xl sm:text-4xl font-display font-extrabold text-[#1a1f22]">
              {rangeDisplay}
            </div>
            <p className="text-xs sm:text-sm text-[#475569]">
              This is a ballpark. Get an exact fixed quote free.
            </p>
            <Link
              to={`/contact?message=${encodeURIComponent(prefillMessage)}`}
              className="btn-raiseup-gold px-8 py-3.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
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
