import React, { useState } from 'react';
import { CalendarClock, MessageCircle, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SITE_WHATSAPP } from '../config/site';

const DOCTORS = ['Dr. A. Sharma (General Physician)', 'Dr. R. Nair (Pediatrics)', 'Dr. S. Rao (Orthopedics)'];
const SLOTS = ['10:00 AM', '11:30 AM', '04:00 PM', '06:30 PM'];

export const ClinicTokenDemoPage: React.FC = () => {
  const [doctor, setDoctor] = useState(DOCTORS[0]);
  const [slot, setSlot] = useState(SLOTS[0]);
  const [token, setToken] = useState<string | null>(null);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Math.floor(10 + Math.random() * 89);
    setToken(`TC-${num}`);
  };

  return (
    <>
      <SEO
        title="Clinic Token & Slot Demo | TrioCraft"
        description="Sample clinic appointment slot and token generator demo by TrioCraft."
      />
      <div className="py-16 md:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold uppercase tracking-wider">
            <CalendarClock className="w-3.5 h-3.5" />
            <span>Sample Build · Clinic Token Demo</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
            Clinic <span className="text-clay-ink">Token &amp; Slot</span> Demo
          </h1>
          <p className="text-sm text-muted">
            Demo only — no real patient data is collected.
          </p>
        </div>

        <form onSubmit={handleBook} className="rounded-3xl bg-linen border border-line p-6 sm:p-10 space-y-5 shadow-xs">
          <label className="block space-y-1.5">
            <span className="text-xs font-mono font-bold uppercase text-forest">Select Doctor</span>
            <select
              value={doctor}
              onChange={(e) => setDoctor(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-panel border border-line text-sm text-forest"
            >
              {DOCTORS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>

          <div className="space-y-1.5">
            <span className="text-xs font-mono font-bold uppercase text-forest block">Select Time Slot</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SLOTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSlot(s)}
                  className={`py-2.5 rounded-xl border text-xs font-mono font-bold cursor-pointer ${
                    slot === s ? 'bg-forest-deep text-linen border-forest-deep' : 'bg-panel text-forest border-line'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-brand w-full py-3.5 rounded-full text-xs uppercase tracking-wider font-bold cursor-pointer">
            Generate Sample Token
          </button>

          {token && (
            <div className="rounded-2xl bg-sage-tint border border-sand p-5 text-center space-y-3">
              <CheckCircle2 className="w-7 h-7 text-sage-ink mx-auto" />
              <div className="text-xs font-mono uppercase text-muted">Sample Token Generated</div>
              <div className="text-3xl font-display font-extrabold text-forest">{token}</div>
              <div className="text-xs text-muted">{doctor} · {slot}</div>
              <a
                href={`${SITE_WHATSAPP}?text=${encodeURIComponent(
                  `Sample Clinic Token: ${token} for ${doctor} at ${slot}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono font-bold text-clay-ink underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Send Sample Token on WhatsApp</span>
              </a>
            </div>
          )}
        </form>
      </div>
    </>
  );
};
