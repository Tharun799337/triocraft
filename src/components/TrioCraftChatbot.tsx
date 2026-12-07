import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, X, Send, MessageCircle, ArrowRight } from 'lucide-react';
import { SITE_WHATSAPP } from '../config/site';

interface ChatMessage {
  sender: 'bot' | 'user';
  text: string;
}

const FAQ_KB: { keywords: string[]; answer: string }[] = [
  {
    keywords: ['price', 'cost', 'package', 'pricing', 'charge', 'fee'],
    answer:
      'We have 3 packages: Launch, Grow, and Scale (50% to start, 50% at launch, no hidden charges). Use our /estimate calculator or request a free quote for an exact figure.',
  },
  {
    keywords: ['service', 'build', 'website', 'app', 'chatbot', 'seo', 'promote', 'marketing'],
    answer:
      'We Build + Promote: Website & App Development, Digital Marketing & SEO, Influencer Marketing, Real-Time AI & Chatbots, Hospital & Healthcare Systems, and Creative Design & Video Editing.',
  },
  {
    keywords: ['time', 'timeline', 'days', 'long', 'fast', 'delivery'],
    answer:
      'Standard business websites launch in days, and custom web apps or AI chatbots take 2–4 weeks depending on scope. We reply within 2 hours, 7 days a week.',
  },
  {
    keywords: ['process', 'how', 'work', 'start', 'support'],
    answer:
      'Our process: 1) Free consultation call, 2) Clear fixed quote & timeline, 3) Build + Promote launch, 4) 30 days free post-launch bug fixing & full 100% IP ownership.',
  },
];

function matchFaq(input: string): string {
  const lower = input.toLowerCase();
  for (const item of FAQ_KB) {
    if (item.keywords.some((kw) => lower.includes(kw))) {
      return item.answer;
    }
  }
  return 'Thanks for asking! You can share your Name and WhatsApp number right here (e.g. "Rahul, 9876543210") and our team will reply within 2 hours — or use the quick actions below.';
}

export const TrioCraftChatbot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'bot',
      text: 'Hi! Ask me about TrioCraft services, packages, timelines, or share your Name + WhatsApp number to get a callback within 2 hours.',
    },
  ]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { sender: 'user', text: trimmed }]);
    setInput('');

    // Detect if user shared a phone/WhatsApp number (7+ digits)
    const phoneMatch = trimmed.match(/(\+?\d[\d\s-]{7,15}\d)/);
    if (phoneMatch) {
      const phone = phoneMatch[1].trim();
      const nameGuess = trimmed.replace(phoneMatch[0], '').replace(/[,:-]/g, '').trim() || 'Chatbot Visitor';
      try {
        const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:4000';
        await fetch(`${apiBase}/api/contacts`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: nameGuess,
            email: '',
            phone,
            service: 'Chatbot Lead',
            message: `Captured via live chatbot: ${trimmed}`,
            tag: 'CHATBOT',
          }),
        });
      } catch {
        // Non-blocking fallback
      }
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: `Got it! We saved your WhatsApp (${phone}). Our team will reply within 2 hours, 7 days a week.`,
        },
      ]);
      return;
    }

    const reply = matchFaq(trimmed);
    setMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
  };

  return (
    <div className="fixed bottom-36 right-4 md:bottom-20 md:right-6 z-40">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open TrioCraft AI Chatbot Demo"
          className="flex items-center gap-2 rounded-full bg-[#0A0A0C] text-white border border-teal-500/50 px-4 py-3 shadow-xl hover:border-teal-400 transition-transform hover:scale-105 cursor-pointer"
        >
          <Bot className="w-5 h-5 text-teal-400" />
          <span className="hidden sm:inline text-xs font-semibold">AI Demo Chat</span>
        </button>
      ) : (
        <div className="w-80 sm:w-96 rounded-2xl bg-[#0A0A0C] text-white border border-white/15 shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="p-3.5 bg-gradient-to-r from-teal-600/30 to-orange-500/20 border-b border-white/10 flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5 text-sm font-bold">
                <Bot className="w-4 h-4 text-teal-400" />
                <span>TrioCraft Assistant</span>
              </div>
              <p className="text-[11px] text-teal-300 mt-0.5">
                Try me — this is a live demo of the chatbots we build for clients.
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="p-3.5 space-y-2.5 max-h-64 overflow-y-auto text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2.5 rounded-xl leading-relaxed ${
                  m.sender === 'bot'
                    ? 'bg-white/10 text-slate-200 mr-6'
                    : 'bg-teal-600 text-white ml-6'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="px-3 pb-2 flex flex-wrap gap-1.5">
            <a
              href="/#pricing"
              onClick={() => setOpen(false)}
              className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-medium"
            >
              See Packages
            </a>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 text-[11px] font-medium inline-flex items-center gap-1"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
            <a
              href={SITE_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded-full bg-[#25D366]/20 text-[#25D366] hover:bg-[#25D366]/30 text-[11px] font-medium inline-flex items-center gap-1"
            >
              <MessageCircle className="w-3 h-3" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="p-2.5 border-t border-white/10 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question or share Name, WhatsApp..."
              className="flex-1 bg-white/10 border border-white/15 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-white cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
