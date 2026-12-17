import React, { useState, useEffect, useRef } from 'react';
import { Layers, ExternalLink, X, ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

// ── Ornate Baroque Filigree Corner (Matches Image 2 Antique Gold Frame) ──────
const BaroqueFiligreeCorner: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => {
  const rotation = {
    tl: '',
    tr: 'scale-x-[-1]',
    bl: 'scale-y-[-1]',
    br: 'scale-[-1]',
  }[position];

  const posClasses = {
    tl: '-top-2 -left-2',
    tr: '-top-2 -right-2',
    bl: '-bottom-2 -left-2',
    br: '-bottom-2 -right-2',
  }[position];

  return (
    <svg
      className={`absolute ${posClasses} w-9 h-9 pointer-events-none z-30 transform ${rotation} filter drop-shadow-[0_2px_4px_rgba(46,58,47,0.7)]`}
      viewBox="0 0 48 48"
      fill="none"
    >
      <path
        d="M6 6 C18 6 24 10 26 22 C28 14 36 10 44 10 C36 14 34 26 34 42 C28 30 18 28 12 42 C12 32 16 22 6 22 C12 22 6 18 6 6 Z"
        fill="url(#baroqueGoldGrad)"
      />
      <circle cx="10" cy="10" r="3.2" fill="var(--color-linen)" />
      <circle cx="10" cy="10" r="1.5" fill="var(--color-forest)" />
      <defs>
        <linearGradient id="baroqueGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-linen)" />
          <stop offset="35%" stopColor="var(--color-clay)" />
          <stop offset="70%" stopColor="var(--color-sage)" />
          <stop offset="100%" stopColor="var(--color-forest)" />
        </linearGradient>
      </defs>
    </svg>
  );
};

interface ProjectItem {
  id: string;
  category: 'all' | 'festival' | 'fintech' | 'couple' | 'healthcare' | 'genai';
  categoryLabel: string;
  title: string;
  desc: string;
  image: string;
  badge: string;
  badgeColor: string;
  metric: string;
  stack: string[];
  architecture: string;
  status: string;
}

const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'hospital-hms',
    category: 'healthcare',
    categoryLabel: 'Healthcare & HMS',
    title: 'Hospital Management System',
    desc: 'Clinical OS with floor-by-floor live bed ward tracking, emergency triage, electronic health records (EHR), and automated pharmacy POS.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80',
    badge: 'Live Hospital ERP',
    badgeColor: 'bg-sage-tint text-sage-ink border-sand',
    metric: '184 / 200 Beds Monitored',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
    architecture: 'Ward Terminals → Secure SSL Reverse Proxy → Node.js HMS API Cluster → PostgreSQL Clinical Relational Store → Redis Ward Mutex Cache → Thermal Receipt & Lab Printers.',
    status: 'Live Multi-Specialty Hospital ERP',
  },
  {
    id: 'hospital-web',
    category: 'healthcare',
    categoryLabel: 'Hospital Portal',
    title: 'Hospital Website',
    desc: 'High-converting hospital web platform with live doctor rosters, specialty departments, real-time OPD booking, and telehealth portal.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    badge: '24/7 OPD & Telehealth',
    badgeColor: 'bg-sage-tint text-sage-ink border-sand',
    metric: '2,400+ Monthly Bookings',
    stack: ['React 19', 'Next.js', 'Tailwind', 'Node.js', 'WebSockets'],
    architecture: 'Client React Portal → Edge CDN Ingress → Express Healthcare Gateway → Doctor Schedule Mutex Lock → Patient SMS/WhatsApp Dispatcher.',
    status: 'NABH & HIPAA Compliant Healthcare Portal',
  },
  {
    id: 'vinayaka-utsav',
    category: 'festival',
    categoryLabel: 'Festival & Community',
    title: 'Vinayaka Chavithi Maha Utsav Portal',
    desc: 'Temple & pandal festival portal with online puja bookings, 4K live aarti streaming, UPI digital hundi, and real-time laddu auction.',
    image: 'https://images.unsplash.com/photo-1613422954567-8eade6e47038?auto=format&fit=crop&w=1200&q=80',
    badge: 'Live Puja & Auction',
    badgeColor: 'bg-clay-tint text-clay-ink border-sand',
    metric: '50,000+ Concurrent Devotees',
    stack: ['React', 'TypeScript', 'WebSockets', 'UPI Gateway', 'Redis'],
    architecture: 'Devotee Web Client → Cloudflare Edge CDN → Node.js WebSocket Cluster → Redis Mutex Bidding Engine → PostgreSQL Financial Ledger → Instant WhatsApp/SMS E-Receipts.',
    status: 'Festive High-Traffic Production Platform',
  },
  {
    id: 'revenue-pulse',
    category: 'fintech',
    categoryLabel: 'Fintech & SaaS',
    title: 'Revenue Tracker',
    desc: 'Recurring revenue telemetry platform with Stripe/PayPal webhook sync, MRR/ARR analytics, churn prediction, and automated dunning.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    badge: 'Stripe & PayPal Sync',
    badgeColor: 'bg-sage-tint text-sage-ink border-sand',
    metric: '$579,000 Annualized ARR',
    stack: ['React 19', 'FastAPI', 'TimescaleDB', 'PostgreSQL', 'Chart.js'],
    architecture: 'Stripe/PayPal Payment Gateways → Webhook Ingestion Buffer → TimescaleDB Continuous Aggregates → Redis Financial Cache → Real-Time Analytics UI.',
    status: 'Live FinTech SaaS Operations',
  },
  {
    id: 'couple-surprise',
    category: 'couple',
    categoryLabel: 'Couple & Lifestyle',
    title: 'ForeverAfter Couple Surprise & Apology',
    desc: 'Personalized couple web experiences featuring romantic milestone timelines, sincere interactive apology notes, and midnight music reveals.',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    badge: 'Surprise & Apology',
    badgeColor: 'bg-clay-tint text-clay-ink border-sand',
    metric: '100% Forgiveness & Delight',
    stack: ['React', 'Framer Motion', 'Canvas Confetti', 'Howler.js'],
    architecture: 'Client Responsive SPA → Cloudinary Media Optimization CDN → Localized Midnight Trigger → Interactive Music Player Engine → Confetti Burst Reveal.',
    status: 'Bespoke Emotional Couple Portals',
  },
  {
    id: 'health-bot',
    category: 'genai',
    categoryLabel: 'AI & Chatbots',
    title: 'Real-Time Chatbots',
    desc: 'Autonomous 24/7 patient triage conversational copilot providing symptom checks, doctor matching, and multi-lingual voice/text streaming.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    badge: '18ms Streaming AI',
    badgeColor: 'bg-sage-tint text-sage-ink border-sand',
    metric: '18ms Stream Latency (12+ Langs)',
    stack: ['Python', 'FastAPI', 'LangChain', 'WebSockets', 'Llama-3'],
    architecture: 'Patient Client (Web/WhatsApp) → WebSocket Gateway → HIPAA Token Redactor → RAG Clinical Protocol Retriever → Streaming Medical LLM → Doctor Booking Dispatch.',
    status: '24/7 Live Clinical Intake Bot',
  },
];

export const ProjectShowcase: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [inspectProject, setInspectProject] = useState<ProjectItem | null>(null);
  const [isCardHovered, setIsCardHovered] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredProjects = activeFilter === 'all'
    ? PROJECTS_LIST
    : PROJECTS_LIST.filter(p => p.category === activeFilter);

  // Reset index when filter changes
  useEffect(() => {
    setCurrentIndex(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeFilter]);

  // Smooth Automatic Continuous Auto-Scroll Timer (no play/pause button needed)
  useEffect(() => {
    if (isCardHovered || filteredProjects.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
    }, 2800);

    return () => clearInterval(timer);
  }, [isCardHovered, filteredProjects.length]);

  // Smoothly center the active card directly in the middle of the viewport
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || !container.children || container.children.length === 0) return;

    const targetCard = container.children[currentIndex] as HTMLElement | undefined;
    if (targetCard) {
      const scrollPos = targetCard.offsetLeft - (container.clientWidth / 2) + (targetCard.clientWidth / 2);
      container.scrollTo({
        left: Math.max(0, scrollPos),
        behavior: 'smooth',
      });
    }
  }, [currentIndex]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (direction === 'left') {
      setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
    } else {
      setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
    }
  };

  return (
    <section id="projects" className="py-20 bg-linen w-full border-b border-line overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-clay-tint border border-sand text-clay-ink text-xs font-mono font-semibold mb-3">
              <Layers className="w-3.5 h-3.5 text-clay-ink" />
              <span>✦ REAL-WORLD PROJECTS &amp; CASE STUDIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-forest">
              Our Featured Projects
            </h2>
          </div>

          {/* Controls: Left & Right Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleScroll('left')}
              className="p-3 rounded-full bg-panel hover:bg-clay-ink hover:text-linen text-forest transition-all cursor-pointer shadow-xs active:scale-95"
              aria-label="Previous Project"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => handleScroll('right')}
              className="p-3 rounded-full bg-panel hover:bg-clay-ink hover:text-linen text-forest transition-all cursor-pointer shadow-xs active:scale-95"
              aria-label="Next Project"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-3 border-b border-line">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'healthcare', label: 'Hospital & Healthcare' },
            { id: 'festival', label: 'Festival & Puja' },
            { id: 'fintech', label: 'SaaS & Revenue' },
            { id: 'couple', label: 'Couple Surprises' },
            { id: 'genai', label: 'AI & Chatbots' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-clay-ink text-linen font-bold shadow-xs'
                  : 'text-muted hover:text-forest hover:bg-panel'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Minimal Auto-Scrolling Carousel Container */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-6 overflow-x-auto scrollbar-none scroll-smooth py-12 px-6 sm:px-16 -mx-4 sm:mx-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {filteredProjects.map((project, idx) => {
            const isMiddle = idx === currentIndex;
            return (
              <div
                key={project.id}
                onMouseEnter={() => setIsCardHovered(true)}
                onMouseLeave={() => setIsCardHovered(false)}
                onClick={() => setInspectProject(project)}
                className={`flex-shrink-0 transition-all duration-500 ease-out cursor-pointer relative ${
                  isMiddle
                    ? 'w-[260px] sm:w-[295px] scale-[1.04] z-20'
                    : 'w-[230px] sm:w-[265px] scale-[0.96] opacity-75 hover:opacity-100 z-10'
                }`}
              >
                {/* Ornate Baroque Gold Frame Wrapper for the Middle Card (Image 2 Theme) */}
                <div
                  className={`w-full h-full flex flex-col justify-between transition-all duration-500 relative ${
                    isMiddle
                      ? 'p-[3px] rounded-[28px] bg-gradient-to-b from-sand via-clay to-clay-ink shadow-[0_16px_45px_rgba(201,111,79,0.45),0_0_30px_rgba(217,201,178,0.3)] ring-1 ring-sand/80 overflow-visible'
                      : 'rounded-2xl bg-linen border border-line/90 shadow-sm card-hover-smooth card-shine overflow-hidden'
                  }`}
                >
                  {isMiddle && (
                    <>
                      <BaroqueFiligreeCorner position="tl" />
                      <BaroqueFiligreeCorner position="tr" />
                      <BaroqueFiligreeCorner position="bl" />
                      <BaroqueFiligreeCorner position="br" />
                      {/* Spotlight label */}
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-40 px-3 py-0.5 rounded-full bg-sand text-forest font-black font-mono text-[9px] uppercase tracking-widest shadow-[0_4px_14px_rgba(201,111,79,0.6)] border border-sand flex items-center gap-1.5 whitespace-nowrap">
                        <Sparkles className="w-3 h-3 text-forest-deep fill-forest-deep" />
                        <span>SPOTLIGHT</span>
                        <Sparkles className="w-3 h-3 text-forest-deep fill-forest-deep" />
                      </div>
                    </>
                  )}

                  {/* Card Interior */}
                  <div className={`w-full h-full bg-linen flex flex-col justify-between overflow-hidden ${isMiddle ? 'rounded-[25px]' : 'rounded-2xl'}`}>
                    <div>
                      {/* Compact Photographic Image */}
                      <div className="relative w-full h-36 sm:h-40 overflow-hidden bg-panel">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                        
                        {/* Category Pill Over Image */}
                        <div className="absolute top-2.5 left-2.5">
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-linen/95 text-forest shadow-sm backdrop-blur-xs">
                            {project.categoryLabel}
                          </span>
                        </div>

                        {/* Status Badge Over Image */}
                        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
                          <span className="truncate rounded-full bg-forest px-2 py-0.5 text-[11px] font-bold text-linen">
                            {project.metric}
                          </span>
                          <span className="px-1.5 py-0.5 rounded-full text-[8.5px] font-mono font-bold border backdrop-blur-xs bg-linen/90 text-forest">
                            {project.badge}
                          </span>
                        </div>
                      </div>

                      {/* Compact Card Body */}
                      <div className="p-4 sm:p-5">
                        <h3 className={`font-display font-bold text-sm sm:text-base mb-1.5 line-clamp-1 transition-colors ${
                          isMiddle ? 'text-clay-ink font-extrabold' : 'text-forest group-hover:text-clay-ink'
                        }`}>
                          {project.title}
                        </h3>

                        <p className="text-xs text-muted leading-relaxed line-clamp-2 mb-3">
                          {project.desc}
                        </p>

                        {/* Concise Tech Stack */}
                        <div className="flex flex-wrap gap-1">
                          {project.stack.slice(0, 3).map((item, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded bg-panel border border-line text-[9px] font-mono text-forest"
                            >
                              {item}
                            </span>
                          ))}
                          {project.stack.length > 3 && (
                            <span className="px-1.5 py-0.5 rounded bg-panel text-[9px] font-mono text-muted">
                              +{project.stack.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Compact Card Footer Action */}
                    <div className="p-4 sm:p-5 pt-0">
                      <div className="pt-3 border-t border-line flex items-center justify-between text-[11px] font-bold text-clay-ink group-hover:text-clay-ink">
                        <span className="flex items-center gap-1.5">
                          <span>View Specs</span>
                          <ExternalLink className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <span className="text-[9px] font-mono text-muted uppercase">Case Study</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Pagination Dot Indicators & Hint */}
        <div className="mt-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted font-mono">
          <div className="flex items-center gap-2">
            {filteredProjects.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === currentIndex
                    ? 'w-7 bg-clay-ink shadow-xs'
                    : 'w-2 bg-sand hover:bg-sand'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">● Auto-advancing carousel</span>
            <span>{filteredProjects.length} Featured Projects</span>
            <a href="/projects" className="text-clay-ink hover:underline font-semibold">
              See all 13 projects →
            </a>
          </div>
        </div>

      </div>

      {/* Blueprint Architecture Modal */}
      {inspectProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-deep/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl rounded-3xl p-6 sm:p-8 bg-linen border border-line shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-line">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sage-ink animate-pulse" />
                <h3 className="font-display font-bold text-lg text-forest">
                  {inspectProject.title}
                </h3>
              </div>
              <button
                onClick={() => setInspectProject(null)}
                className="p-1.5 rounded-full hover:bg-panel text-muted transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div className="rounded-2xl overflow-hidden h-56 bg-panel">
                <img
                  src={inspectProject.image}
                  alt={inspectProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <span className="text-[11px] font-mono font-bold text-clay-ink uppercase">
                  Overview &amp; Impact
                </span>
                <p className="text-sm text-forest leading-relaxed mt-1">
                  {inspectProject.desc}
                </p>
              </div>

              <div>
                <span className="text-[11px] font-mono font-bold text-clay-ink uppercase">
                  Architecture &amp; Dataflow
                </span>
                <p className="text-xs text-forest bg-panel p-4 rounded-xl font-mono leading-relaxed border border-line mt-1">
                  {inspectProject.architecture}
                </p>
              </div>

              <div>
                <span className="text-[11px] font-mono font-bold text-muted uppercase mb-2 block">
                  Tech Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {inspectProject.stack.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-clay-tint border border-sand text-clay-ink text-xs font-mono font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-between">
                <span className="text-xs text-sage-ink font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-sage-ink" />
                  <span>{inspectProject.status}</span>
                </span>
                <button
                  onClick={() => setInspectProject(null)}
                  className="btn-brand px-6 py-2 rounded-full text-xs font-bold uppercase cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
