import { Router } from 'express';
import sql from '../db.js';

const router = Router();

/**
 * Optional email delivery via Resend API (RESEND_API_KEY) if configured.
 * Sends full enquiry to trioocraaft@gmail.com and instant auto-reply to visitor.
 */
async function sendEnquiryEmails({ name, email, phone, company, service, budget, message, tag }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log('[Email] RESEND_API_KEY not set — skipping email dispatch (saved to DB).');
    return;
  }

  const fromAddress = process.env.EMAIL_FROM || 'TrioCraft <onboarding@resend.dev>';
  const ownerEmail = process.env.OWNER_EMAIL || 'trioocraaft@gmail.com';

  try {
    // 1. Email full enquiry to TrioCraft
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [ownerEmail],
        subject: `[TrioCraft Lead${tag ? ` - ${tag}` : ''}] ${name} — ${service}`,
        text: `New enquiry received:\n\nName: ${name}\nEmail: ${email}\nPhone / WhatsApp: ${phone || 'N/A'}\nCompany: ${company || 'N/A'}\nService: ${service}\nBudget: ${budget || 'N/A'}\nTag: ${tag || 'GENERAL'}\n\nDetails:\n${message}`,
      }),
    });

    // 2. Instant auto-reply to visitor (only if valid email)
    if (email && email.includes('@')) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [email],
          subject: 'Thanks for contacting TrioCraft!',
          text: `Hi ${name},\n\nThanks for contacting TrioCraft — we reply within 2 hours, 7 days a week.\n\nHere is what happens next:\n1. We review your project details and reply within 2 hours.\n2. We schedule a quick free consultation call.\n3. You receive a clear fixed quote & timeline.\n\nBest regards,\nTrioCraft Design & Development Studio\nHyderabad`,
        }),
      });
    }
  } catch (emailErr) {
    console.error('[Email] Failed to send email:', emailErr.message);
  }
}

// POST /api/contacts — save contact form submission & trigger emails
router.post('/', async (req, res) => {
  const {
    name,
    email = '',
    phone = '',
    company = '',
    service = 'General',
    budget = '',
    message,
    tag = '',
  } = req.body ?? {};

  if (!name || !message) {
    return res.status(400).json({ error: 'name and message are required' });
  }

  const enrichedMessage = [
    company ? `Company: ${company}` : null,
    budget ? `Budget: ${budget}` : null,
    tag ? `Tag: ${tag}` : null,
    message,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    await sql`
      INSERT INTO contacts (name, email, phone, service, message)
      VALUES (${name}, ${email || 'chatbot@triocraft.in'}, ${phone}, ${service}, ${enrichedMessage})
    `;

    // Fire-and-forget email dispatch
    sendEnquiryEmails({ name, email, phone, company, service, budget, message, tag });

    return res.status(201).json({
      message: 'Thanks for contacting TrioCraft — we reply within 2 hours, 7 days a week.',
    });
  } catch (err) {
    console.error('[POST /api/contacts] DB error:', err.message);
    return res.status(500).json({ error: 'Failed to save contact request' });
  }
});

export default router;
