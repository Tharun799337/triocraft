import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { LinkedinIcon } from './Icons';
import { SITE_LINKEDIN, SITE_INSTAGRAM } from '../config/site';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-linen border-t border-line text-forest pt-16 pb-20 md:pb-12 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-line">

          {/* Col 1: Brand & About */}
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-3">
              <img
                src="/triocraft-emblem.png"
                alt="TrioCraft Official Emblem"
                className="w-10 h-10 object-contain drop-shadow-xs"
              />
              <div className="flex flex-col text-left">
                <span className="font-display font-medium text-2xl text-forest tracking-tight leading-none">
                  Trio<span className="text-clay-ink font-semibold">Craft</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted font-medium mt-0.5">
                  Design &amp; Development
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Trio Craft is a full-service digital design, custom engineering, and AI agency. We create impactful web applications, hospital management systems, viral influencer campaigns, and revenue-scaling platforms.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={SITE_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-linen border border-line flex items-center justify-center text-muted hover:text-clay-ink hover:border-clay transition-colors shadow-xs"
                title="LinkedIn"
                aria-label="TrioCraft LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_INSTAGRAM || '#'}
                target={SITE_INSTAGRAM ? '_blank' : undefined}
                rel={SITE_INSTAGRAM ? 'noopener noreferrer' : undefined}
                className="w-9 h-9 rounded-xl bg-linen border border-line flex items-center justify-center text-muted hover:text-clay-ink hover:border-clay transition-colors shadow-xs"
                title={SITE_INSTAGRAM ? 'Instagram' : 'Instagram [TO FILL]'}
                aria-label="TrioCraft Instagram"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3 text-left">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-forest">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-muted">
              <li>
                <Link to="/" className="hover:text-clay-ink transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-clay-ink transition-colors">About TrioCraft</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-clay-ink transition-colors">Services &amp; Capabilities</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-clay-ink transition-colors">Projects &amp; Case Studies</Link>
              </li>
              <li>
                <Link to="/demos" className="hover:text-clay-ink transition-colors">Live Demos</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-clay-ink transition-colors">Engineering Blog</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-clay-ink transition-colors">Contact &amp; Get a Quote</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services Directory */}
          <div className="space-y-3 text-left">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-forest">
              Our Specialties
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-muted">
              <li>
                <Link to="/services" className="hover:text-clay-ink transition-colors">Digital Marketing &amp; SEO</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-clay-ink transition-colors">Influencer Marketing</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-clay-ink transition-colors">Website &amp; App Development</Link>
              </li>
              <li>
                <Link to="/restaurant-websites" className="hover:text-clay-ink transition-colors">Websites for Restaurants</Link>
              </li>
              <li>
                <Link to="/clinic-websites" className="hover:text-clay-ink transition-colors">Clinic &amp; Hospital Websites</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-clay-ink transition-colors">Real-Time Clinical AI Chatbots</Link>
              </li>
              <li>
                <Link to="/puja-portals" className="hover:text-clay-ink transition-colors">Festival &amp; Puja Portals</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-clay-ink transition-colors">Couple Surprise &amp; Apology Sites</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Office */}
          <div className="space-y-3 text-left">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-forest">
              Contact Office
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-muted">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-clay-ink flex-shrink-0 mt-0.5" />
                <span>Hyderabad, Telangana, India (Global Remote Service)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-clay-ink flex-shrink-0" />
                <a href="mailto:trioocraaft@gmail.com" className="hover:text-clay-ink font-semibold">
                  trioocraaft@gmail.com
                </a>
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="btn-brand w-full py-2.5 rounded-full text-xs uppercase font-bold inline-flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Policy */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-muted gap-4">
          <div>
            &copy; {currentYear} TrioCraft Digital &amp; AI Agency. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            <Link
              to="/admin"
              aria-label="Admin login"
              title="Admin login"
              className="inline-flex size-9 items-center justify-center rounded-lg text-muted hover:bg-clay-tint hover:text-clay-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors"
            >
              <ShieldCheck className="size-4" aria-hidden="true" />
            </Link>
            <Link to="/privacy" className="text-muted hover:text-forest transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-muted hover:text-forest transition-colors">
              Terms of Service
            </Link>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-forest transition-colors cursor-pointer"
            >
              Back to Top ↑
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
