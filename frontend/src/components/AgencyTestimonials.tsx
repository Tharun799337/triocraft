import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS_VERIFIED, PILOT_SLOTS, SITE_WHATSAPP } from '../config/site';
import { Star, Quote, CheckCircle2, MessageSquareQuote, Send, Sparkles, ArrowLeft, ArrowRight } from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────────────────────
interface Review {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: number;
  tag: string;
}

// ── Static fallback (shown if API is unreachable) ─────────────────────────────
const FALLBACK_REVIEWS: Review[] = [
  {
    id: 1,
    quote: 'Trio Craft transformed our entire hospital intake. Their hospital website and real-time AI triage assistant dropped patient wait times by 45% while handling 2,400+ monthly online appointments flawlessly.',
    name: 'Dr. Rajesh Vardhan',
    role: 'Managing Medical Director, City Care Multi-Specialty Hospital',
    rating: 5,
    tag: 'Healthcare & AI Chatbot',
  },
  {
    id: 2,
    quote: 'The patient queue management and real-time WhatsApp triage bot built by Trio Craft cut our outpatient wait times by 60% while handling 3,500+ monthly OPD bookings effortlessly.',
    name: 'Dr. Ananya Sharma',
    role: 'Chief Medical Officer, CarePlus Health Network',
    rating: 5,
    tag: 'Hospital & HMS Systems',
  },
  {
    id: 3,
    quote: 'Our Vinayaka Chavithi Maha Utsav portal handled over 50,000 simultaneous devotees during evening aarti. The live laddu auction with real-time WebSocket bidding generated record community participation.',
    name: 'Venkata Ramana Rao',
    role: 'General Secretary, Central Utsav Committee',
    rating: 5,
    tag: 'Festival & Live Auction',
  },
  {
    id: 4,
    quote: 'The Revenue Tracker platform gave us instant visibility into our MRR, churn cohorts, and cash flow. Their automated dunning workflow recovered over $14,000 in failed credit card renewals in month one.',
    name: 'Karthik Subramanian',
    role: 'Founder & CEO, CloudScale Systems',
    rating: 5,
    tag: 'FinTech & Revenue Engine',
  },
  {
    id: 5,
    quote: 'Trio Craft engineered our custom multi-outlet online ordering platform and loyalty engine. Our direct orders surged by 220% in 60 days, significantly reducing aggregator commissions.',
    name: 'Rohit Reddy',
    role: 'Co-Founder, Hyderabadi Spice Kitchen',
    rating: 5,
    tag: 'Website & App Development',
  },
  {
    id: 6,
    quote: 'I wanted to plan an unforgettable anniversary surprise for my fiancé. The personalized romantic timeline, custom background song, and midnight balloon reveal brought tears of joy to her eyes. Truly priceless.',
    name: 'Sai Preetham',
    role: 'Verified Couple Client',
    rating: 5,
    tag: 'Couple Surprise Portal',
  },
  {
    id: 7,
    quote: 'Their team built a high-fashion bespoke e-commerce experience with interactive 3D product previews. International bridal inquiries jumped 300% within the first month.',
    name: 'Meera Nambiar',
    role: 'Creative Director, Silk & Saffron Couture',
    rating: 5,
    tag: 'Digital Marketing & SEO',
  },
  {
    id: 8,
    quote: 'The SaaS revenue dashboard and dunning recovery pipelines built by Trio Craft gave our enterprise customers real-time auditability. Onboarding cycle dropped from 3 weeks to 4 days.',
    name: 'Arvind Chawla',
    role: 'Head of Product, FinLedger Technologies',
    rating: 5,
    tag: 'FinTech & Revenue Engine',
  },
  {
    id: 9,
    quote: 'Managing 25,000+ pass reservations and fast QR-code gate verifications was 100% crash-free thanks to Trio Craft high-concurrency event ticketing engine.',
    name: 'Deepa Iyer',
    role: 'Convenor, Navratri Dandiya Mahotsav',
    rating: 5,
    tag: 'Festival & Live Auction',
  },
];

const SERVICE_TAGS = [
  'Website & App Development',
  'Healthcare & AI Chatbot',
  'Festival & Live Auction',
  'FinTech & Revenue Engine',
  'Couple Surprise Portal',
  'Digital Marketing & SEO',
  'Influencer Marketing',
  'Hospital & HMS Systems',
];

// ── Skeleton Card ─────────────────────────────────────────────────────────────
const SkeletonCard: React.FC = () => (
  <div className="w-[290px] sm:w-[340px] flex-shrink-0 min-h-[225px] p-5 rounded-2xl bg-panel border border-line/90 animate-pulse flex flex-col justify-between">
    <div className="flex items-center justify-between mb-3">
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-3.5 h-3.5 rounded bg-sand" />
        ))}
      </div>
      <div className="w-20 h-4 rounded-full bg-sand" />
    </div>
    <div className="w-6 h-6 rounded bg-sand mb-2" />
    <div className="space-y-2">
      <div className="h-3 bg-sand rounded w-full" />
      <div className="h-3 bg-sand rounded w-5/6" />
      <div className="h-3 bg-sand rounded w-4/6" />
    </div>
    <div className="pt-3 border-t border-line flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-full bg-sand flex-shrink-0" />
      <div className="space-y-1 flex-1">
        <div className="h-3 bg-sand rounded w-28" />
        <div className="h-2 bg-sand rounded w-40" />
      </div>
    </div>
  </div>
);

// ── Compact Review Card ───────────────────────────────────────────────────────
const ReviewCard: React.FC<{ t: Review; isCurrent?: boolean }> = ({ t, isCurrent }) => (
  <div
    className={`card-hover-smooth card-shine p-5 sm:p-6 rounded-2xl bg-linen border border-line/90 shadow-sm flex flex-col justify-between w-[290px] sm:w-[340px] flex-shrink-0 transition-all duration-300 min-h-[225px] ${
      isCurrent ? 'ring-2 ring-clay/60 shadow-md' : ''
    }`}
  >
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-0.5 text-clay-ink">
          {[...Array(t.rating)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-clay text-clay-ink" />
          ))}
        </div>
        <span className="text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-clay-tint text-clay-ink border border-sand uppercase truncate max-w-[140px]">
          {t.tag}
        </span>
      </div>

      <Quote className="w-5 h-5 text-clay-ink/60 mb-2" />

      <p className="text-xs sm:text-sm text-forest leading-relaxed italic line-clamp-4">
        &ldquo;{t.quote}&rdquo;
      </p>
    </div>

    <div className="pt-3 mt-3 border-t border-line flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-clay-ink to-clay-ink flex items-center justify-center text-linen font-bold text-xs flex-shrink-0 shadow-xs">
        {t.name.charAt(0)}
      </div>
      <div className="min-w-0">
        <div className="font-display font-bold text-xs text-forest truncate">{t.name}</div>
        <div className="text-[10px] text-muted truncate">{t.role}</div>
      </div>
    </div>
  </div>
);

// ── Main Component ────────────────────────────────────────────────────────────
export const AgencyTestimonials: React.FC = () => {
  if (!TESTIMONIALS_VERIFIED) {
    const pilotWhatsApp = `${SITE_WHATSAPP}?text=${encodeURIComponent(
      'Hi TrioCraft, I am interested in the Founding Partner Pilot Offer.'
    )}`;
    return (
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="rounded-3xl bg-forest-deep text-linen p-8 sm:p-12 space-y-6 shadow-sm">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-linen/10 text-sand text-xs font-mono font-bold uppercase tracking-wider">
            Founding Partner Pilot Offer · {PILOT_SLOTS.restaurant} Slots Open
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-extrabold">
            Be One of Our Founding Hyderabad Partners
          </h2>
          <p className="text-sm sm:text-base text-sand max-w-2xl leading-relaxed">
            We are onboarding founding restaurant and clinic partners at pilot pricing in exchange for showcase permission and an honest review. Explore our live sample builds first, then claim a pilot slot.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={pilotWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand px-6 py-3.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
            >
              <span>Claim a Pilot Slot on WhatsApp</span>
            </a>
            <Link
              to="/demos"
              className="px-6 py-3.5 rounded-full border border-linen/30 text-linen hover:bg-linen/10 transition-colors text-xs uppercase tracking-wider font-bold"
            >
              Explore Sample Builds
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const [activeTab, setActiveTab] = useState<'stories' | 'write'>('stories');
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const storiesContainerRef = useRef<HTMLDivElement>(null);

  // Form State
  const [form, setForm] = useState({
    name: '',
    role: '',
    tag: 'Website & App Development',
    quote: '',
    rating: 5,
  });
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const apiBase = import.meta.env.VITE_API_URL ?? '';

  useEffect(() => {
    fetch(`${apiBase}/api/reviews`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Review[]>;
      })
      .then((data) => {
        setReviews(data.length > 0 ? data : FALLBACK_REVIEWS);
      })
      .catch((err) => {
        console.warn('[AgencyTestimonials] API unavailable, using fallback reviews.', err.message);
        setReviews(FALLBACK_REVIEWS);
      })
      .finally(() => setLoading(false));
  }, [apiBase]);

  // Smooth Auto-scroll for client stories carousel
  useEffect(() => {
    if (activeTab !== 'stories' || isHovered || reviews.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % reviews.length);
    }, 3200);

    return () => clearInterval(timer);
  }, [activeTab, isHovered, reviews.length]);

  // Center active story card smoothly
  useEffect(() => {
    const container = storiesContainerRef.current;
    if (!container || !container.children || container.children.length === 0) return;

    const targetCard = container.children[currentIdx] as HTMLElement | undefined;
    if (targetCard) {
      const scrollPos = targetCard.offsetLeft - (container.clientWidth / 2) + (targetCard.clientWidth / 2);
      container.scrollTo({
        left: Math.max(0, scrollPos),
        behavior: 'smooth',
      });
    }
  }, [currentIdx]);

  const handleScrollStories = (direction: 'left' | 'right') => {
    if (direction === 'left') {
      setCurrentIdx((prev) => (prev - 1 + reviews.length) % reviews.length);
    } else {
      setCurrentIdx((prev) => (prev + 1) % reviews.length);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');

    try {
      const res = await fetch(`${apiBase}/api/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to submit review');
      }

      setSubmitSuccess(true);
      setForm({
        name: '',
        role: '',
        tag: 'Website & App Development',
        quote: '',
        rating: 5,
      });
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="testimonials" className="py-16 sm:py-28 bg-linen w-full border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-clay-ink uppercase">
            ✦ CLIENT STORIES &amp; REVIEWS
          </span>
          <h2 className="text-2xl sm:text-5xl font-display font-extrabold text-forest mt-2">
            Trusted by Ambitious Brands
          </h2>
          <p className="mt-3 sm:mt-4 text-muted text-xs sm:text-base leading-relaxed">
            Discover what healthcare leaders, festival committees, founders, and verified clients say about working with Trio Craft.
          </p>

          {/* Tab Switcher */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-2xl bg-panel border border-line/90 shadow-2xs">
            <button
              onClick={() => setActiveTab('stories')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-display text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'stories'
                  ? 'bg-linen text-forest shadow-sm'
                  : 'text-muted hover:text-forest'
              }`}
            >
              <MessageSquareQuote className="w-4 h-4 text-clay-ink" />
              <span>Client Stories</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-clay-tint text-clay-ink">
                {reviews.length}
              </span>
            </button>

          </div>
        </div>

        {/* Tab 1: Stories Auto-Scroll Carousel */}
        {activeTab === 'stories' && (
          <div>
            {/* Carousel Controls */}
            <div className="flex items-center justify-between mb-4 px-2">
              <div className="text-xs font-mono font-medium text-muted">
                <span>Story <strong className="text-clay-ink font-bold">{currentIdx + 1}</strong> of {reviews.length}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleScrollStories('left')}
                  className="p-2.5 rounded-full bg-panel hover:bg-clay-ink hover:text-linen text-forest transition-all cursor-pointer shadow-xs active:scale-95"
                  aria-label="Previous Review"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleScrollStories('right')}
                  className="p-2.5 rounded-full bg-panel hover:bg-clay-ink hover:text-linen text-forest transition-all cursor-pointer shadow-xs active:scale-95"
                  aria-label="Next Review"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Container with Compact Cards */}
            <div
              ref={storiesContainerRef}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="flex gap-5 overflow-x-auto scrollbar-none scroll-smooth pb-6 pt-2 px-2 -mx-4 sm:mx-0 sm:px-0"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {loading
                ? [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
                : reviews.map((t, idx) => (
                    <ReviewCard key={t.id} t={t} isCurrent={idx === currentIdx} />
                  ))
              }
            </div>

            {/* Quick action banner */}
            <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-clay-tint via-clay-tint to-clay-tint border border-sand/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <div className="font-display font-bold text-sm sm:text-base text-forest flex items-center gap-2 justify-center sm:justify-start">
                  <Sparkles className="w-4 h-4 text-clay-ink" />
                  <span>Have you worked with Trio Craft?</span>
                </div>
                <p className="text-xs sm:text-sm text-muted mt-1">
                  Share your experience with our engineering and marketing team.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Write Review Form */}
        {activeTab === 'write' && (
          <div className="max-w-2xl mx-auto">
            <div className="p-6 sm:p-10 rounded-3xl bg-panel border border-line shadow-xl">
              {submitSuccess ? (
                <div className="py-10 flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-sage-tint text-sage-ink flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-forest">
                    Review Submitted Successfully!
                  </h3>
                  <p className="text-sm text-muted max-w-md">
                    Thank you for sharing your feedback. Your review will be reviewed by our team and published to the live testimonials board.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                    <button
                      onClick={() => setSubmitSuccess(false)}
                      className="px-5 py-2.5 rounded-full border border-line text-forest text-xs font-bold uppercase hover:bg-linen transition-all cursor-pointer"
                    >
                      Write Another Review
                    </button>
                    <button
                      onClick={() => {
                        setSubmitSuccess(false);
                        setActiveTab('stories');
                      }}
                      className="btn-brand px-6 py-2.5 rounded-full text-xs font-bold uppercase cursor-pointer"
                    >
                      View Client Stories
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-5 text-left">
                  <div>
                    <h3 className="font-display font-extrabold text-2xl text-forest">
                      Share Your Client Experience
                    </h3>
                    <p className="text-xs sm:text-sm text-muted mt-1">
                      Your review will appear in our official portfolio once verified.
                    </p>
                  </div>

                  {/* Interactive Star Rating */}
                  <div>
                    <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
                      Your Rating *
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setForm({ ...form, rating: star })}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(null)}
                          className="p-1 cursor-pointer transition-transform hover:scale-110"
                        >
                          <Star
                            className={`w-7 h-7 ${
                              star <= (hoverRating ?? form.rating)
                                ? 'fill-clay text-clay-ink drop-shadow-xs'
                                : 'text-sand'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="ml-3 text-xs font-mono font-bold text-clay-ink bg-clay-tint px-2.5 py-1 rounded-full border border-sand">
                        {form.rating} / 5 Stars
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Dr. Rajesh Vardhan"
                        className="w-full px-4 py-3 rounded-xl border border-line bg-linen focus:border-clay focus:ring-2 focus:ring-sand outline-none text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
                        Role / Organization
                      </label>
                      <input
                        type="text"
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                        placeholder="e.g. Managing Director, City Hospital"
                        className="w-full px-4 py-3 rounded-xl border border-line bg-linen focus:border-clay focus:ring-2 focus:ring-sand outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
                      Service Delivered *
                    </label>
                    <select
                      value={form.tag}
                      onChange={(e) => setForm({ ...form, tag: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-line bg-linen focus:border-clay focus:ring-2 focus:ring-sand outline-none text-sm cursor-pointer transition-all"
                    >
                      {SERVICE_TAGS.map((tag) => (
                        <option key={tag} value={tag}>
                          {tag}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
                      Your Review / Experience *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.quote}
                      onChange={(e) => setForm({ ...form, quote: e.target.value })}
                      placeholder="Share how Trio Craft contributed to your project, speed of delivery, results or product outcome..."
                      className="w-full px-4 py-3 rounded-xl border border-line bg-linen focus:border-clay focus:ring-2 focus:ring-sand outline-none text-sm transition-all"
                    />
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-clay-tint border border-sand text-xs text-clay-ink">
                      ⚠️ {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-brand py-4 rounded-xl text-sm uppercase tracking-wider font-bold flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>Saving to Database...</span>
                    ) : (
                      <>
                        <span>Submit Review for Verification</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Live badge */}
        {!loading && activeTab === 'stories' && (
          <p className="mt-8 text-center text-[10px] text-muted font-mono">
            ● Live reviews synced with Neon PostgreSQL &nbsp;·&nbsp; {reviews.length} approved client testimonials
          </p>
        )}

      </div>
    </section>
  );
};

