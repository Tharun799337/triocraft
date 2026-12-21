import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Phone,
  TrendingUp,
  Megaphone,
  Globe,
  Building2,
  Bot,
  Video,
  HeartPulse,
  Sparkles,
  LineChart,
  Heart,
  Cpu,
  ArrowUpRight
} from 'lucide-react';

interface SubItem {
  name: string;
  desc: string;
  href: string;
  icon: React.ElementType;
}

// Services in the Services Dropdown
const servicesList: SubItem[] = [
  {
    name: 'Digital Marketing & SEO',
    desc: 'Google Search, Meta Ads, and ROI conversion funnels',
    href: '/services',
    icon: TrendingUp
  },
  {
    name: 'Influencer Marketing',
    desc: 'Verified creator matchmaking & viral short-form reels',
    href: '/services',
    icon: Megaphone
  },
  {
    name: 'Website & App Development',
    desc: 'Modern React 19, Next.js, and high-performance apps',
    href: '/services',
    icon: Globe
  },
  {
    name: 'Websites for Restaurants',
    desc: 'Online menu, direct ordering, table booking & launch promotion',
    href: '/restaurant-websites',
    icon: Globe
  },
  {
    name: 'Clinic & Hospital Websites',
    desc: 'Doctor booking, AI triage & CareGrid clinical ERP',
    href: '/clinic-websites',
    icon: Building2
  },
  {
    name: 'Festival & Puja Portals',
    desc: 'Community celebrations, donations & event schedules',
    href: '/puja-portals',
    icon: Globe
  },
  {
    name: 'Real-Time AI & Chatbots',
    desc: '24/7 autonomous triage copilot & WhatsApp automation',
    href: '/services',
    icon: Bot
  },
  {
    name: 'Creative Design & Video',
    desc: 'Viral reels video editing, brand identity & UI/UX',
    href: '/services',
    icon: Video
  },
];

// Dedicated Projects Dropdown
const projectsList: SubItem[] = [
  {
    name: 'Hospital Management System',
    desc: 'Enterprise bed telemetry, EHR records & pharmacy POS',
    href: '/projects',
    icon: Building2
  },
  {
    name: 'Hospital Website',
    desc: '24/7 OPD doctor booking & encrypted medical records',
    href: '/projects',
    icon: HeartPulse
  },
  {
    name: 'Vinayaka Chavithi Maha Utsav Portal',
    desc: 'Online puja bookings, 4K aarti stream & laddu auction',
    href: '/projects',
    icon: Sparkles
  },
  {
    name: 'Revenue Tracker',
    desc: 'Real-time MRR/ARR analytics & Stripe webhook sync',
    href: '/projects',
    icon: LineChart
  },
  {
    name: 'ForeverAfter Couple Surprise & Apology',
    desc: 'Romantic milestone journeys & midnight music reveals',
    href: '/projects',
    icon: Heart
  },
  {
    name: 'Real-Time Chatbots',
    desc: '18ms streaming conversational triage & symptom check',
    href: '/projects',
    icon: Cpu
  },
];

export const FloatingNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [servicesOpen, setServicesOpen] = useState<boolean>(false);
  const [projectsOpen, setProjectsOpen] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const location = useLocation();

  const servicesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const projectsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setProjectsOpen(false);
  }, [location.pathname]);

  const handleServicesEnter = () => {
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    if (projectsTimeoutRef.current) clearTimeout(projectsTimeoutRef.current);
    setProjectsOpen(false);
    setServicesOpen(true);
  };

  const handleServicesLeave = () => {
    servicesTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 150);
  };

  const handleProjectsEnter = () => {
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    if (projectsTimeoutRef.current) clearTimeout(projectsTimeoutRef.current);
    setServicesOpen(false);
    setProjectsOpen(true);
  };

  const handleProjectsLeave = () => {
    projectsTimeoutRef.current = setTimeout(() => {
      setProjectsOpen(false);
    }, 150);
  };

  const closeAll = () => {
    setMobileOpen(false);
    setServicesOpen(false);
    setProjectsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-linen/95 backdrop-blur-md shadow-md border-b border-line/80 py-3'
          : 'bg-linen/90 backdrop-blur-sm py-4 border-b border-line'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo with Official Transparent Emblem */}
        <Link
          to="/"
          onClick={closeAll}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <img
            src="/triocraft-emblem.png"
            alt="TrioCraft Official Emblem"
            className="w-10 h-10 object-contain drop-shadow-sm group-hover:scale-105 group-hover:rotate-1 transition-all duration-300"
          />
          <div className="flex flex-col text-left">
            <span className="font-display font-medium text-2xl sm:text-[26px] text-forest tracking-tight leading-none">
              Trio<span className="text-clay-ink font-semibold">Craft</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-muted font-medium mt-1">
              Design &amp; Development
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links — Multi-Page Routes */}
        <nav className="hidden lg:flex items-center space-x-7 text-[16px] font-medium text-forest">
          <NavLink
            to="/"
            end
            onClick={closeAll}
            className={({ isActive }) =>
              `hover:text-clay-ink transition-colors py-1.5 px-1 relative group ${
                isActive ? 'text-clay-ink font-semibold' : 'text-forest'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span>Home</span>
                <span
                  className={`absolute bottom-0 left-1 right-1 h-0.5 bg-clay-ink transition-transform origin-left duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </>
            )}
          </NavLink>

          <NavLink
            to="/about"
            onClick={closeAll}
            className={({ isActive }) =>
              `hover:text-clay-ink transition-colors py-1.5 px-1 relative group ${
                isActive ? 'text-clay-ink font-semibold' : 'text-forest'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span>About</span>
                <span
                  className={`absolute bottom-0 left-1 right-1 h-0.5 bg-clay-ink transition-transform origin-left duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </>
            )}
          </NavLink>

          {/* 1. SERVICES DROPDOWN */}
          <div
            className="relative py-1.5"
            onMouseEnter={handleServicesEnter}
            onMouseLeave={handleServicesLeave}
          >
            <NavLink
              to="/services"
              onClick={closeAll}
              className={({ isActive }) =>
                `flex items-center gap-1.5 py-0.5 px-1 transition-colors cursor-pointer relative group ${
                  isActive || servicesOpen ? 'text-clay-ink font-semibold' : 'text-forest hover:text-clay-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted transition-transform duration-300 ease-out ${
                      servicesOpen ? 'rotate-180 text-clay-ink' : ''
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 left-1 right-1 h-0.5 bg-clay-ink transition-transform origin-left duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>

            {/* Smooth Animated Dropdown Container */}
            <div
              className={`absolute top-full left-0 w-[420px] p-3 bg-linen/98 backdrop-blur-xl rounded-2xl shadow-2xl shadow-forest/10 border border-line/90 transition-all duration-200 ease-out z-50 ${
                servicesOpen
                  ? 'opacity-100 translate-y-2 pointer-events-auto visible scale-100'
                  : 'opacity-0 translate-y-0 pointer-events-none invisible scale-[0.98]'
              }`}
            >
              <div className="absolute -top-3 left-0 w-full h-3" />

              <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-clay-ink border-b border-line mb-1 flex items-center justify-between">
                <span>Our Capabilities</span>
                <Link
                  to="/services"
                  onClick={closeAll}
                  className="text-[10px] text-clay-ink hover:underline font-semibold"
                >
                  View All &rarr;
                </Link>
              </div>

              <div className="space-y-1">
                {servicesList.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={idx}
                      to={item.href}
                      onClick={closeAll}
                      className="p-2.5 rounded-xl hover:bg-clay-tint/70 border border-transparent hover:border-sand/60 transition-all duration-150 group cursor-pointer flex items-start gap-3 text-left"
                    >
                      <div className="w-8 h-8 rounded-lg bg-clay-tint/70 text-clay-ink flex items-center justify-center flex-shrink-0 group-hover:bg-clay-ink group-hover:text-linen transition-colors duration-200 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[14.5px] font-medium text-forest group-hover:text-clay-ink transition-colors flex items-center justify-between">
                          <span>{item.name}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-clay-ink" />
                        </div>
                        <div className="text-[12px] text-muted font-normal mt-0.5 leading-snug line-clamp-1">
                          {item.desc}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. PROJECTS DROPDOWN */}
          <div
            className="relative py-1.5"
            onMouseEnter={handleProjectsEnter}
            onMouseLeave={handleProjectsLeave}
          >
            <NavLink
              to="/projects"
              onClick={closeAll}
              className={({ isActive }) =>
                `flex items-center gap-1.5 py-0.5 px-1 transition-colors cursor-pointer relative group ${
                  isActive || projectsOpen ? 'text-clay-ink font-semibold' : 'text-forest hover:text-clay-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Projects</span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted transition-transform duration-300 ease-out ${
                      projectsOpen ? 'rotate-180 text-clay-ink' : ''
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 left-1 right-1 h-0.5 bg-clay-ink transition-transform origin-left duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>

            {/* Smooth Animated Dropdown Container */}
            <div
              className={`absolute top-full left-0 w-[440px] p-3 bg-linen/98 backdrop-blur-xl rounded-2xl shadow-2xl shadow-forest/10 border border-line/90 transition-all duration-200 ease-out z-50 ${
                projectsOpen
                  ? 'opacity-100 translate-y-2 pointer-events-auto visible scale-100'
                  : 'opacity-0 translate-y-0 pointer-events-none invisible scale-[0.98]'
              }`}
            >
              <div className="absolute -top-3 left-0 w-full h-3" />

              <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-clay-ink border-b border-line mb-1 flex items-center justify-between">
                <span>Featured Case Studies</span>
                <Link
                  to="/projects"
                  onClick={closeAll}
                  className="text-[10px] text-clay-ink hover:underline font-semibold"
                >
                  View All &rarr;
                </Link>
              </div>

              <div className="space-y-1">
                {projectsList.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={idx}
                      to={item.href}
                      onClick={closeAll}
                      className="p-2.5 rounded-xl hover:bg-clay-tint/70 border border-transparent hover:border-sand/60 transition-all duration-150 group cursor-pointer flex items-start gap-3 text-left"
                    >
                      <div className="w-8 h-8 rounded-lg bg-clay-tint/70 text-clay-ink flex items-center justify-center flex-shrink-0 group-hover:bg-clay-ink group-hover:text-linen transition-colors duration-200 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[14.5px] font-medium text-forest group-hover:text-clay-ink transition-colors flex items-center justify-between">
                          <span className="truncate pr-2">{item.name}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-clay-ink flex-shrink-0" />
                        </div>
                        <div className="text-[12px] text-muted font-normal mt-0.5 leading-snug line-clamp-1">
                          {item.desc}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <NavLink
            to="/blog"
            onClick={closeAll}
            className={({ isActive }) =>
              `hover:text-clay-ink transition-colors py-1.5 px-1 relative group ${
                isActive ? 'text-clay-ink font-semibold' : 'text-forest'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span>Blog</span>
                <span
                  className={`absolute bottom-0 left-1 right-1 h-0.5 bg-clay-ink transition-transform origin-left duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </>
            )}
          </NavLink>

          <NavLink
            to="/contact"
            onClick={closeAll}
            className={({ isActive }) =>
              `hover:text-clay-ink transition-colors py-1.5 px-1 relative group ${
                isActive ? 'text-clay-ink font-semibold' : 'text-forest'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span>Contact</span>
                <span
                  className={`absolute bottom-0 left-1 right-1 h-0.5 bg-clay-ink transition-transform origin-left duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </>
            )}
          </NavLink>
        </nav>

        {/* Right CTA Button & Click-to-Call */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={`tel:${SITE_PHONE_TEL}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-clay-ink transition-colors px-2 py-1.5 rounded-lg"
            title={`Call ${SITE_PHONE_DISPLAY}`}
          >
            <Phone className="w-3.5 h-3.5 text-clay-ink" />
            <span className="hidden xl:inline">{SITE_PHONE_DISPLAY}</span>
          </a>
          <button
            type="button"
            onClick={useLanguage().toggleLang}
            className="px-3 py-1.5 rounded-full border border-line bg-panel text-xs font-mono font-bold text-forest hover:border-clay transition-colors cursor-pointer"
            aria-label="Toggle Language"
          >
            {useLanguage().lang === 'en' ? 'తెలుగు' : 'EN'}
          </button>
          <Link
            to="/contact"
            onClick={closeAll}
            className="btn-brand px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold inline-flex items-center gap-2 cursor-pointer shadow-md hover:shadow-lg transition-all"
          >
            <span>{useLanguage().t.nav.getQuote}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={useLanguage().toggleLang}
            className="px-2.5 py-1.5 rounded-full border border-line bg-panel text-[11px] font-mono font-bold text-forest"
            aria-label="Toggle Language"
          >
            {useLanguage().lang === 'en' ? 'తెలుగు' : 'EN'}
          </button>
          <Link
            to="/contact"
            onClick={closeAll}
            className="btn-brand px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center"
          >
            {useLanguage().t.nav.getQuote}
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-xl text-forest hover:bg-panel transition-colors cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-linen border-b border-line px-6 py-5 shadow-2xl animate-in slide-in-from-top-4 max-h-[85vh] overflow-y-auto text-left">
          <div className="flex flex-col space-y-3 font-medium text-[16px] text-forest">
            <NavLink
              to="/"
              end
              onClick={closeAll}
              className={({ isActive }) =>
                `py-2 border-b border-line transition-colors ${
                  isActive ? 'text-clay-ink font-semibold' : 'hover:text-clay-ink'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={closeAll}
              className={({ isActive }) =>
                `py-2 border-b border-line transition-colors ${
                  isActive ? 'text-clay-ink font-semibold' : 'hover:text-clay-ink'
                }`
              }
            >
              About
            </NavLink>

            <NavLink
              to="/services"
              onClick={closeAll}
              className={({ isActive }) =>
                `py-2 border-b border-line transition-colors ${
                  isActive ? 'text-clay-ink font-semibold' : 'hover:text-clay-ink'
                }`
              }
            >
              Services
            </NavLink>

            <NavLink
              to="/projects"
              onClick={closeAll}
              className={({ isActive }) =>
                `py-2 border-b border-line transition-colors ${
                  isActive ? 'text-clay-ink font-semibold' : 'hover:text-clay-ink'
                }`
              }
            >
              Projects
            </NavLink>

            <NavLink
              to="/estimate"
              onClick={closeAll}
              className={({ isActive }) =>
                `py-2 border-b border-line transition-colors ${
                  isActive ? 'text-clay-ink font-semibold' : 'hover:text-clay-ink'
                }`
              }
            >
              Instant Estimate
            </NavLink>

            <NavLink
              to="/blog"
              onClick={closeAll}
              className={({ isActive }) =>
                `py-2 border-b border-line transition-colors ${
                  isActive ? 'text-clay-ink font-semibold' : 'hover:text-clay-ink'
                }`
              }
            >
              Blog
            </NavLink>

            <NavLink
              to="/contact"
              onClick={closeAll}
              className={({ isActive }) =>
                `py-2 hover:text-clay-ink transition-colors ${
                  isActive ? 'text-clay-ink font-semibold' : ''
                }`
              }
            >
              Contact Us
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};
export default FloatingNavbar;
