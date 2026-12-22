import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, X, Send, MessageCircle, ArrowRight, Mic, Volume2, VolumeX } from 'lucide-react';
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
  return 'Thanks for asking! You can share your Name and WhatsApp number right here (e.g. "Rahul, 9000012345") and our team will reply within 2 hours — or use the quick actions below.';
}

export const TrioCraftChatbot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [listening, setListening] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'bot',
      text: 'Hi! Ask me about TrioCraft services, packages, timelines, or share your Name + WhatsApp number to get a callback within 2 hours.',
    },
  ]);

  const speakText = (text: string) => {
    if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => any; webkitSpeechRecognition?: new () => any }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => any }).webkitSpeechRecognition;
    if (!SpeechRec) return;
    const recognition = new SpeechRec();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    setListening(true);
    let silenceTimer: number | undefined;
    let latestTranscript = '';
    recognition.onresult = (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => {
      const transcript = event.results[0]?.[0]?.transcript || '';
      if (transcript) {
        latestTranscript = transcript;
        setInput(transcript);
        if (silenceTimer) window.clearTimeout(silenceTimer);
        silenceTimer = window.setTimeout(() => {
          recognition.stop();
        }, 3000);
      }
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => {
      setListening(false);
      if (silenceTimer) window.clearTimeout(silenceTimer);
      if (latestTranscript.trim()) {
        const form = document.querySelector<HTMLFormElement>('form[data-triocraft-chat-form]');
        if (form) form.requestSubmit();
      }
    };
    recognition.start();
  };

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
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:4000';
      fetch(`${apiBase}/api/contacts`, {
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
      }).catch(() => {
        // Non-blocking fallback
      });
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
    speakText(reply);
  };

  return (
    <div className="fixed bottom-36 right-4 md:bottom-20 md:right-6 z-40">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open TrioCraft AI Chatbot Demo"
          className="flex items-center gap-2 rounded-full bg-forest-deep text-linen border border-sage/50 px-4 py-3 shadow-xl hover:border-sage transition-transform hover:scale-105 cursor-pointer"
        >
          <Bot className="w-5 h-5 text-sand" />
          <span className="hidden sm:inline text-xs font-semibold">AI Demo Chat</span>
        </button>
      ) : (
        <div className="w-80 sm:w-96 rounded-2xl bg-white text-forest border border-line shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="p-3.5 bg-panel border-b border-line flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5 text-sm font-bold text-forest">
                <Bot className="w-4 h-4 text-clay-ink" />
                <span>TrioCraft Assistant</span>
              </div>
              <p className="text-[11px] text-muted mt-0.5">
                Try me — this is a live demo of the chatbots we build for clients.
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
              className="p-1 rounded-lg text-muted hover:text-forest hover:bg-line/30 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="p-3.5 space-y-2.5 max-h-64 overflow-y-auto text-xs bg-white">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2.5 rounded-xl leading-relaxed ${
                  m.sender === 'bot'
                    ? 'bg-panel text-forest border border-line mr-6'
                    : 'bg-forest-deep text-linen ml-6'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="px-3 pb-2 flex flex-wrap gap-1.5 bg-white">
            <a
              href="/#pricing"
              onClick={() => setOpen(false)}
              className="px-2.5 py-1 rounded-full bg-panel border border-line text-forest hover:border-clay text-[11px] font-medium"
            >
              See Packages
            </a>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="px-2.5 py-1 rounded-full bg-clay-tint border border-sand text-clay-ink hover:opacity-90 text-[11px] font-medium inline-flex items-center gap-1"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
            <a
              href={SITE_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded-full bg-sage-tint border border-sand text-sage-ink hover:opacity-90 text-[11px] font-medium inline-flex items-center gap-1"
            >
              <MessageCircle className="w-3 h-3" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Input */}
          <form data-triocraft-chat-form onSubmit={handleSend} className="p-2.5 border-t border-line bg-white flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question or share Name, WhatsApp..."
              className="flex-1 bg-panel border border-line rounded-xl px-3 py-2 text-xs text-forest placeholder-muted focus:outline-none focus:border-sage"
            />
            <button
              type="button"
              onClick={startListening}
              aria-label="Voice input"
              title={listening ? 'Listening...' : 'Speak'}
              className={`p-2 rounded-xl cursor-pointer transition-colors ${
                listening ? 'bg-clay-ink text-linen animate-pulse' : 'bg-panel border border-line text-forest hover:border-clay'
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setVoiceEnabled((v) => !v)}
              aria-label="Toggle voice reply"
              title={voiceEnabled ? 'Voice reply on' : 'Voice reply off'}
              className="p-2 rounded-xl bg-panel border border-line text-forest hover:border-clay cursor-pointer"
            >
              {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="submit"
              aria-label="Send message"
              className="p-2 rounded-xl bg-sage-ink hover:bg-sage-ink text-linen cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
