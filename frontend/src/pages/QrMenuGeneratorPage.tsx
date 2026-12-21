import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode';
import { QrCode, Download, ExternalLink, Sparkles } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SITE_URL } from '../config/site';

export const QrMenuGeneratorPage: React.FC = () => {
  const [restaurantName, setRestaurantName] = useState('Spice Route Kitchen');
  const [cuisine, setCuisine] = useState('Hyderabadi & Mughlai');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const trimmedName = restaurantName.trim() || 'Sample Restaurant';
  const menuUrl = `${SITE_URL}/demos/restaurant-menu?name=${encodeURIComponent(
    trimmedName
  )}${cuisine.trim() ? `&cuisine=${encodeURIComponent(cuisine.trim())}` : ''}`;

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, menuUrl, {
      width: 240,
      margin: 2,
      color: { dark: '#1a2e22', light: '#faf6ef' },
    }).catch(() => {});
  }, [menuUrl]);

  const handleDownloadCard = async () => {
    const card = document.createElement('canvas');
    card.width = 600;
    card.height = 760;
    const ctx = card.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#faf6ef';
    ctx.fillRect(0, 0, card.width, card.height);

    // Header band
    ctx.fillStyle = '#1a2e22';
    ctx.fillRect(0, 0, card.width, 150);

    ctx.fillStyle = '#faf6ef';
    ctx.font = 'bold 30px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(trimmedName, card.width / 2, 75);

    if (cuisine.trim()) {
      ctx.fillStyle = '#d4c5b0';
      ctx.font = '18px monospace';
      ctx.fillText(cuisine.trim(), card.width / 2, 115);
    }

    // QR Code
    const qrCanvas = document.createElement('canvas');
    await QRCode.toCanvas(qrCanvas, menuUrl, {
      width: 360,
      margin: 2,
      color: { dark: '#1a2e22', light: '#ffffff' },
    });
    ctx.drawImage(qrCanvas, (card.width - 360) / 2, 200);

    // Footer text
    ctx.fillStyle = '#1a2e22';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('Scan for Menu', card.width / 2, 620);

    ctx.fillStyle = '#7a6f64';
    ctx.font = '16px monospace';
    ctx.fillText('Sample Digital Menu by TrioCraft', card.width / 2, 670);

    const link = document.createElement('a');
    link.download = `${trimmedName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-qr-menu.png`;
    link.href = card.toDataURL('image/png');
    link.click();
  };

  return (
    <>
      <SEO
        title="Free QR Menu Generator Demo | TrioCraft"
        description="Generate a scannable QR code and printable table card for your restaurant's digital menu in seconds."
      />

      <div className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-tint border border-sand text-sage-ink text-xs font-mono font-bold uppercase tracking-wider">
            <QrCode className="w-3.5 h-3.5" />
            <span>QR Menu Generator · Demo</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-forest">
            Create Your <span className="text-clay-ink">QR Table Card</span>
          </h1>
          <p className="text-sm text-muted max-w-xl mx-auto">
            Type your restaurant name below to generate a scannable QR code that opens our sample digital menu personalised for your restaurant.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center rounded-3xl bg-linen border border-line p-6 sm:p-10 shadow-xs">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase text-forest block">
                Restaurant Name
              </label>
              <input
                type="text"
                value={restaurantName}
                onChange={(e) => setRestaurantName(e.target.value)}
                placeholder="e.g. Spice Route Kitchen"
                className="w-full px-4 py-3 rounded-xl bg-panel border border-line text-sm text-forest focus:outline-none focus:border-sage"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase text-forest block">
                Cuisine (Optional)
              </label>
              <input
                type="text"
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                placeholder="e.g. Hyderabadi & Mughlai"
                className="w-full px-4 py-3 rounded-xl bg-panel border border-line text-sm text-forest focus:outline-none focus:border-sage"
              />
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownloadCard}
                className="btn-brand px-6 py-3 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download QR Card (PNG)</span>
              </button>
              <Link
                to={`/demos/restaurant-menu?name=${encodeURIComponent(trimmedName)}${
                  cuisine.trim() ? `&cuisine=${encodeURIComponent(cuisine.trim())}` : ''
                }`}
                className="px-5 py-3 rounded-full border border-line text-forest hover:border-clay text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
              >
                <span>Open Menu</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Live QR Card Preview */}
          <div className="rounded-2xl bg-panel border border-line p-6 text-center space-y-3">
            <div className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-clay-ink">
              <Sparkles className="w-3 h-3" />
              <span>SAMPLE BUILD · SCAN TO TEST</span>
            </div>
            <div className="font-display font-bold text-lg text-forest">{trimmedName}</div>
            <div className="flex justify-center">
              <canvas ref={canvasRef} className="rounded-xl border border-line" />
            </div>
            <div className="text-xs font-mono font-bold text-forest">Scan for Menu</div>
          </div>
        </div>
      </div>
    </>
  );
};
