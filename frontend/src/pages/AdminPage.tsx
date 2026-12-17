import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield, LogOut, Star, Trash2, CheckCircle, XCircle,
  MessageSquare, Users, Clock, Mail, Phone, ChevronDown, ChevronUp, Eye
} from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────────────────────
interface Review {
  id: number; name: string; role: string; quote: string;
  rating: number; tag: string; approved: boolean; created_at: string;
}
interface Contact {
  id: number; name: string; email: string; phone: string;
  service: string; message: string; read: boolean; created_at: string;
}

const API = import.meta.env.VITE_API_URL ?? '';
const TOKEN_KEY = 'tc_admin_token';

// ── Login Screen ──────────────────────────────────────────────────────────────
const LoginScreen: React.FC<{ onLogin: (token: string) => void }> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await fetch(`${API}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || typeof data?.token !== 'string' || !data.token) {
        setError(typeof data?.error === 'string' && data.error
          ? data.error
          : 'Admin login service is unavailable. Please try again later.');
        return;
      }
      sessionStorage.setItem(TOKEN_KEY, data.token);
      onLogin(data.token);
    } catch {
      setError('Could not reach the admin login service. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-forest to-forest-deep flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-clay-ink flex items-center justify-center mx-auto mb-4 shadow-lg shadow-clay/30">
            <Shield className="w-8 h-8 text-linen" />
          </div>
          <h1 className="text-2xl font-bold text-linen">Admin Portal</h1>
          <p className="text-sand text-sm mt-1">Trio Craft — Secure Access</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-linen/5 backdrop-blur-xl border border-linen/10 rounded-3xl p-8 space-y-5">
          <div>
            <label className="block text-xs font-bold text-sand uppercase tracking-wider mb-2">Username</label>
            <input
              type="text" required value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Enter admin username"
              className="w-full px-4 py-3 rounded-xl bg-linen/10 border border-linen/20 text-linen placeholder-sand focus:outline-none focus:border-clay focus:ring-1 focus:ring-clay text-sm transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-sand uppercase tracking-wider mb-2">Password</label>
            <input
              type="password" required value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full px-4 py-3 rounded-xl bg-linen/10 border border-linen/20 text-linen placeholder-sand focus:outline-none focus:border-clay focus:ring-1 focus:ring-clay text-sm transition-all"
            />
          </div>
          {error && (
            <div className="flex items-center gap-2 text-sand text-sm bg-clay/15 border border-clay/50 rounded-xl px-4 py-3">
              <XCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}
          <button
            type="submit" disabled={loading}
            className="w-full py-3.5 rounded-xl bg-clay-action text-linen font-bold text-sm uppercase tracking-wider hover:bg-clay-ink transition-all disabled:opacity-50 shadow-lg shadow-clay/20"
          >
            {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};

// ── Stat Card ─────────────────────────────────────────────────────────────────
const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: number; color: string }> = ({ icon, label, value, color }) => (
  <div className={`bg-linen rounded-2xl border border-line p-5 flex items-center gap-4 shadow-sm`}>
    <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>{icon}</div>
    <div>
      <div className="text-2xl font-bold text-forest">{value}</div>
      <div className="text-xs text-muted font-medium">{label}</div>
    </div>
  </div>
);

// ── Review Row ────────────────────────────────────────────────────────────────
const ReviewRow: React.FC<{ r: Review; token: string; onRefresh: () => void }> = ({ r, token, onRefresh }) => {
  const [expanded, setExpanded] = useState(false);

  const approve = async (approved: boolean) => {
    await fetch(`${API}/api/admin/reviews/${r.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify({ approved }),
    });
    onRefresh();
  };

  const remove = async () => {
    if (!confirm('Delete this review permanently?')) return;
    await fetch(`${API}/api/admin/reviews/${r.id}`, {
      method: 'DELETE', headers: { 'x-admin-token': token },
    });
    onRefresh();
  };

  return (
    <div className={`border rounded-2xl p-4 transition-all ${r.approved ? 'border-sand bg-sage-tint/40' : 'border-sand bg-clay-tint/40'}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-clay-ink to-clay-ink flex items-center justify-center text-linen font-bold text-sm flex-shrink-0">
            {r.name[0]}
          </div>
          <div className="min-w-0">
            <div className="font-bold text-sm text-forest">{r.name}</div>
            <div className="text-xs text-muted truncate">{r.role}</div>
            <div className="flex items-center gap-2 mt-1">
              {[...Array(r.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-clay text-clay-ink" />)}
              <span className="text-[10px] font-mono bg-linen border border-line px-2 py-0.5 rounded-full">{r.tag}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${r.approved ? 'bg-sage-tint text-sage-ink' : 'bg-clay-tint text-clay-ink'}`}>
                {r.approved ? '✓ Approved' : '⏳ Pending'}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button onClick={() => setExpanded(!expanded)} className="p-1.5 rounded-lg hover:bg-linen text-muted transition-colors" title="Expand">
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {!r.approved ? (
            <button onClick={() => approve(true)} className="p-1.5 rounded-lg bg-sage-tint hover:bg-sage-tint text-sage-ink transition-colors" title="Approve">
              <CheckCircle className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={() => approve(false)} className="p-1.5 rounded-lg bg-clay-tint hover:bg-clay-tint text-clay-ink transition-colors" title="Unapprove">
              <XCircle className="w-4 h-4" />
            </button>
          )}
          <button onClick={remove} className="p-1.5 rounded-lg bg-clay-tint hover:bg-clay-tint text-clay-ink transition-colors" title="Delete">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      {expanded && (
        <div className="mt-3 pl-12 text-sm text-forest italic border-t border-line/60 pt-3">
          "{r.quote}"
          <div className="text-xs text-muted mt-2 font-mono">
            {new Date(r.created_at).toLocaleString('en-IN')}
          </div>
        </div>
      )}
    </div>
  );
};

// ── Contact Row ───────────────────────────────────────────────────────────────
const ContactRow: React.FC<{ c: Contact; token: string; onRefresh: () => void }> = ({ c, token, onRefresh }) => {
  const [expanded, setExpanded] = useState(false);

  const remove = async () => {
    if (!confirm('Delete this contact request?')) return;
    await fetch(`${API}/api/admin/contacts/${c.id}`, {
      method: 'DELETE', headers: { 'x-admin-token': token },
    });
    onRefresh();
  };

  return (
    <div className="border border-line bg-linen rounded-2xl p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-sage-ink to-sage-ink flex items-center justify-center text-linen font-bold text-sm flex-shrink-0">
            {c.name[0]}
          </div>
          <div className="min-w-0">
            <div className="font-bold text-sm text-forest">{c.name}</div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
              <a href={`mailto:${c.email}`} className="text-xs text-sage-ink hover:underline flex items-center gap-1">
                <Mail className="w-3 h-3" />{c.email}
              </a>
              {c.phone && (
                <a href={`tel:${c.phone}`} className="text-xs text-sage-ink hover:underline flex items-center gap-1">
                  <Phone className="w-3 h-3" />{c.phone}
                </a>
              )}
              <span className="text-[10px] font-mono bg-panel border border-line px-2 py-0.5 rounded-full">{c.service}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 p-1.5 rounded-lg hover:bg-panel text-xs text-muted transition-colors"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
            {expanded ? 'Hide details' : 'View details'}
          </button>
          <button onClick={remove} className="p-1.5 rounded-lg bg-clay-tint hover:bg-clay-tint text-clay-ink transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      {expanded && (
        <div className="mt-3 pl-12 text-sm text-forest border-t border-line/60 pt-3">
          <p className="whitespace-pre-wrap break-words text-muted">{c.message}</p>
          <div className="text-xs text-muted mt-2 font-mono">
            {new Date(c.created_at).toLocaleString('en-IN')}
          </div>
        </div>
      )}
    </div>
  );
};

// ── Main Admin Dashboard ──────────────────────────────────────────────────────
export const AdminPage: React.FC = () => {
  const navigate = useNavigate();
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(TOKEN_KEY));
  const [tab, setTab] = useState<'reviews' | 'contacts'>('contacts');
  const [reviews, setReviews] = useState<Review[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const loadId = useRef(0);

  const fetchData = useCallback(async (t: string, showLoading = true) => {
    const id = ++loadId.current;
    if (showLoading) setLoading(true);

    try {
      const headers = { 'x-admin-token': t };
      const responses = await Promise.allSettled([
        fetch(`${API}/api/admin/reviews`, { headers, cache: 'no-store' }),
        fetch(`${API}/api/admin/contacts`, { headers, cache: 'no-store' }),
      ]);
      if (id !== loadId.current) return;
      if (responses.some(result => result.status === 'fulfilled' && result.value.status === 401)) {
        sessionStorage.removeItem(TOKEN_KEY);
        setToken(null);
        return;
      }

      const [nextReviews, nextContacts] = await Promise.all(responses.map(async result => {
        if (result.status !== 'fulfilled' || !result.value.ok) return null;
        const data = await result.value.json().catch(() => null);
        return Array.isArray(data) ? data : null;
      }));
      if (id !== loadId.current) return;
      if (nextReviews) setReviews(nextReviews);
      if (nextContacts) setContacts(nextContacts);
      setDataError(!nextContacts
        ? 'Could not refresh quote requests. Please try again.'
        : !nextReviews ? 'Could not refresh reviews. Please try again.' : null);
    } finally {
      if (id === loadId.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    void fetchData(token);
    const refresh = () => void fetchData(token, false);
    window.addEventListener('focus', refresh);
    return () => window.removeEventListener('focus', refresh);
  }, [token, fetchData]);

  useEffect(() => {
    if (!token || tab !== 'contacts') return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') void fetchData(token, false);
    }, 15000);
    return () => window.clearInterval(timer);
  }, [token, tab, fetchData]);

  const handleLogout = async () => {
    if (token) {
      await fetch(`${API}/api/admin/logout`, {
        method: 'POST', headers: { 'x-admin-token': token },
      });
    }
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
  };

  if (!token) {
    return <LoginScreen onLogin={t => setToken(t)} />;
  }

  const pendingReviews = reviews.filter(r => !r.approved);
  const approvedReviews = reviews.filter(r => r.approved);

  return (
    <div className="min-h-screen bg-linen">
      {/* Header */}
      <div className="bg-forest text-linen px-4 sm:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-clay-ink flex items-center justify-center">
              <Shield className="w-4 h-4 text-linen" />
            </div>
            <div>
              <div className="font-bold text-sm">Trio Craft Admin</div>
              <div className="text-xs text-sand">Management Dashboard</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/')} className="text-xs text-sand hover:text-linen transition-colors">
              ← Back to Site
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs bg-linen/10 hover:bg-linen/20 px-3 py-2 rounded-xl transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard icon={<MessageSquare className="w-5 h-5 text-sage-ink" />} label="Total Requests" value={contacts.length} color="bg-sage-tint" />
          <StatCard icon={<Clock className="w-5 h-5 text-clay-ink" />} label="Pending Reviews" value={pendingReviews.length} color="bg-clay-tint" />
          <StatCard icon={<CheckCircle className="w-5 h-5 text-sage-ink" />} label="Live Reviews" value={approvedReviews.length} color="bg-sage-tint" />
          <StatCard icon={<Users className="w-5 h-5 text-sage-ink" />} label="Total Reviews" value={reviews.length} color="bg-sage-tint" />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-linen border border-line rounded-2xl p-1 w-fit shadow-sm">
          <button
            onClick={() => setTab('contacts')}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${tab === 'contacts' ? 'bg-forest-deep text-linen shadow' : 'text-muted hover:text-forest'}`}
          >
            📥 Quote Requests
            {contacts.length > 0 && <span className="ml-2 bg-sage-ink text-linen text-[10px] px-1.5 py-0.5 rounded-full">{contacts.length}</span>}
          </button>
          <button
            onClick={() => setTab('reviews')}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${tab === 'reviews' ? 'bg-forest-deep text-linen shadow' : 'text-muted hover:text-forest'}`}
          >
            ⭐ Reviews
            {pendingReviews.length > 0 && <span className="ml-2 bg-clay-ink text-linen text-[10px] px-1.5 py-0.5 rounded-full">{pendingReviews.length}</span>}
          </button>
        </div>

        {dataError && (
          <p role="alert" className="mb-4 rounded-xl border border-sand bg-clay-tint px-4 py-3 text-sm text-clay-ink">
            {dataError}
          </p>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 rounded-full border-2 border-clay border-t-transparent animate-spin" />
          </div>
        ) : tab === 'contacts' ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold text-forest">Quote Requests ({contacts.length})</h2>
              <button onClick={() => fetchData(token)} className="text-xs text-clay-ink hover:underline">↻ Refresh</button>
            </div>
            {contacts.length === 0 ? (
              <div className="text-center py-16 text-muted text-sm">No contact requests yet.</div>
            ) : (
              contacts.map(c => <ContactRow key={c.id} c={c} token={token} onRefresh={() => fetchData(token)} />)
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold text-forest">All Reviews ({reviews.length})</h2>
              <button onClick={() => fetchData(token)} className="text-xs text-clay-ink hover:underline">↻ Refresh</button>
            </div>
            {reviews.length === 0 ? (
              <div className="text-center py-16 text-muted text-sm">No reviews yet.</div>
            ) : (
              reviews.map(r => <ReviewRow key={r.id} r={r} token={token} onRefresh={() => fetchData(token)} />)
            )}
          </div>
        )}
      </div>
    </div>
  );
};
