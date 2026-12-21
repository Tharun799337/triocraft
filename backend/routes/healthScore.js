import express from 'express';

const router = express.Router();

// Simple in-memory per-IP rate limiter: max 10 checks per 15 minutes
const rateMap = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 10;

function isPrivateHost(hostname) {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower === '0.0.0.0' ||
    lower === '::1' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  const parts = lower.split('.').map(Number);
  if (parts.length === 4 && parts.every((n) => !Number.isNaN(n))) {
    if (parts[0] === 10) return true;
    if (parts[0] === 127) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
  }
  return false;
}

router.post('/', async (req, res) => {
  const ip = req.ip || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = rateMap.get(ip) || { count: 0, resetAt: now + WINDOW_MS };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + WINDOW_MS;
  }
  entry.count += 1;
  rateMap.set(ip, entry);

  if (entry.count > MAX_REQUESTS) {
    return res.status(429).json({ error: 'Too many checks. Please try again in 15 minutes.' });
  }

  let rawUrl = String(req.body?.url || '').trim();
  if (!rawUrl) {
    return res.status(400).json({ error: 'Please enter a website URL.' });
  }
  if (!/^https?:\/\//i.test(rawUrl)) {
    rawUrl = `https://${rawUrl}`;
  }

  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return res.status(400).json({ error: 'Invalid URL format.' });
  }

  if (!['http:', 'https:'].includes(parsed.protocol) || isPrivateHost(parsed.hostname)) {
    return res.status(400).json({ error: 'Private or invalid hostnames are not allowed.' });
  }

  const start = Date.now();
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(parsed.toString(), {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'TrioCraft-HealthCheck/1.0' },
    });
    clearTimeout(timeout);

    const loadTimeMs = Date.now() - start;
    const html = await response.text();
    const lowerHtml = html.toLowerCase();

    const hasHttps = response.url.startsWith('https://');
    const hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html);
    const hasWhatsAppOrContact =
      lowerHtml.includes('wa.me') ||
      lowerHtml.includes('whatsapp') ||
      lowerHtml.includes('tel:') ||
      lowerHtml.includes('contact');
    const hasMenuOrPrices =
      lowerHtml.includes('menu') ||
      lowerHtml.includes('₹') ||
      lowerHtml.includes('price') ||
      lowerHtml.includes('book');
    const fastLoad = loadTimeMs < 2500;

    const checks = {
      https: hasHttps,
      mobileFriendly: hasViewport,
      fastLoad,
      whatsappOrContact: hasWhatsAppOrContact,
      menuOrPrices: hasMenuOrPrices,
    };

    const score =
      (checks.https ? 20 : 0) +
      (checks.mobileFriendly ? 25 : 0) +
      (checks.fastLoad ? 20 : 10) +
      (checks.whatsappOrContact ? 20 : 0) +
      (checks.menuOrPrices ? 15 : 0);

    return res.json({
      reachable: true,
      url: response.url,
      loadTimeMs,
      score,
      checks,
    });
  } catch {
    return res.json({
      reachable: false,
      url: parsed.toString(),
    });
  }
});

export default router;
