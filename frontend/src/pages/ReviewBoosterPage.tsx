import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Star, Download } from 'lucide-react';
import { SEO } from '../components/SEO';

export const ReviewBoosterPage: React.FC = () => {
  const [businessName, setBusinessName] = useState('Your Business Name');
  const [reviewUrl, setReviewUrl] = useState('https://g.page/r/your-google-review-link/review');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !reviewUrl.trim()) return;
    QRCode.toCanvas(canvasRef.current, reviewUrl.trim(), {
      width: 220,
      margin: 2,
      color: { dark: '#1a2e22', light: '#faf6ef' },
    }).catch(() => {});
  }, [reviewUrl]);

  const handleDownload = async () => {
    const card = document.createElement('canvas');
    card.width = 600;
    card.height = 720;
    const ctx = card.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#faf6ef';
    ctx.fillRect(0, 0, card.width, card.height);
    ctx.fillStyle = '#1a2e22';
    ctx.fillRect(0, 0, card.width, 140);
    ctx.fillStyle = '#faf6ef';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(businessName.trim() || 'Your Business', card.width / 2, 82);

    const qrCanvas = document.createElement('canvas');
    await QRCode.toCanvas(qrCanvas, reviewUrl.trim() || 'https://google.com', {
      width: 340,
      margin: 2,
      color: { dark: '#1a2e22', light: '#ffffff' },
    });
    ctx.drawImage(qrCanvas, (card.width - 340) / 2, 185);

    ctx.fillStyle = '#1a2e22';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('Loved our service? Leave a Google Review!', card.width / 2, 590);
    ctx.fillStyle = '#7a6f64';
    ctx.font = '15px monospace';
    ctx.fillText('Powered by TrioCraft', card.width / 2, 645);

    const link = document.createElement('a');
    link.download = 'google-review-qr-card.png';
    link.href = card.toDataURL('image/png');
    link.click();
  };

  return (
    <>
      <SEO
        title="Google Review Booster QR Demo | TrioCraft"
        description="Paste your Google review link to generate a printable QR card for your counter or tables."
      />
      <div className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5" />
            <span>Google Review Booster · Demo</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
            Printable <span className="text-clay-ink">Review QR Card</span>
          </h1>
          <p className="text-sm text-muted">
            Paste your real Google Business review link to generate a table/counter QR card.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center rounded-3xl bg-linen border border-line p-6 sm:p-10 shadow-xs">
          <div className="space-y-4">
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
              <span className="text-xs font-mono font-bold uppercase text-forest">Google Review Link</span>
              <input
                type="url"
                value={reviewUrl}
                onChange={(e) => setReviewUrl(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-panel border border-line text-sm text-forest"
              />
            </label>
            <button
              type="button"
              onClick={handleDownload}
              className="btn-brand px-6 py-3 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download QR Card (PNG)</span>
            </button>
          </div>

          <div className="rounded-2xl bg-panel border border-line p-6 text-center space-y-3">
            <div className="font-display font-bold text-lg text-forest">{businessName}</div>
            <div className="flex justify-center">
              <canvas ref={canvasRef} className="rounded-xl border border-line" />
            </div>
            <div className="text-xs font-mono text-muted">Scan to leave a Google Review</div>
          </div>
        </div>
      </div>
    </>
  );
};
