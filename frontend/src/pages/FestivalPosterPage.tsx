import React, { useState } from 'react';
import { Image as ImageIcon, Download } from 'lucide-react';
import { SEO } from '../components/SEO';

export const FestivalPosterPage: React.FC = () => {
  const [businessName, setBusinessName] = useState('Your Business Name');
  const [greeting, setGreeting] = useState('Wishing you a Happy Vinayaka Chavithi!');

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#1a2e22';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#c86d44';
    ctx.lineWidth = 12;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    ctx.fillStyle = '#faf6ef';
    ctx.font = 'bold 46px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(greeting, canvas.width / 2, 420, 600);

    ctx.fillStyle = '#c86d44';
    ctx.font = 'bold 38px sans-serif';
    ctx.fillText(businessName.trim() || 'Your Business', canvas.width / 2, 560, 600);

    ctx.fillStyle = '#d4c5b0';
    ctx.font = '20px monospace';
    ctx.fillText('Created with TrioCraft Free Poster Tool', canvas.width / 2, 980);

    const link = document.createElement('a');
    link.download = 'whatsapp-festival-poster.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <>
      <SEO
        title="Free Festival Poster Generator | TrioCraft"
        description="Create and download a free WhatsApp-status festival poster with your business name."
      />
      <div className="py-16 md:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold uppercase tracking-wider">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Free WhatsApp Status Tool</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
            Festival <span className="text-clay-ink">Poster Generator</span>
          </h1>
          <p className="text-sm text-muted">
            Enter your business name and greeting to download a ready WhatsApp-status poster.
          </p>
        </div>

        <div className="rounded-3xl bg-linen border border-line p-6 sm:p-10 space-y-5 shadow-xs">
          <label className="block space-y-1.5">
            <span className="text-xs font-mono font-bold uppercase text-forest">Business Name</span>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-panel border border-line text-sm text-forest"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-mono font-bold uppercase text-forest">Festival Greeting</span>
            <input
              type="text"
              value={greeting}
              onChange={(e) => setGreeting(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-panel border border-line text-sm text-forest"
            />
          </label>

          <div className="rounded-2xl bg-forest-deep text-linen p-8 text-center space-y-4 border-4 border-clay-ink">
            <div className="text-xl font-display font-extrabold">{greeting}</div>
            <div className="text-lg font-bold text-clay-ink">{businessName}</div>
            <div className="text-[11px] font-mono text-sand">Created with TrioCraft Free Poster Tool</div>
          </div>

          <button
            type="button"
            onClick={handleDownload}
            className="btn-brand w-full py-3.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download WhatsApp Poster (PNG)</span>
          </button>
        </div>
      </div>
    </>
  );
};
