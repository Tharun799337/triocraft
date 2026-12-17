import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { Button } from './Button';
import { Menu, X, Sparkles, ArrowRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Projects', path: '/projects' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' }
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-forest-deep/85 backdrop-blur-md border-b border-sage/80 py-3 shadow-lg shadow-forest-deep/30'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sage-ink via-sage-ink to-sage-ink p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-md shadow-sage/20">
              <div className="w-full h-full bg-forest-deep rounded-[10px] flex items-center justify-center">
                <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sage-ink to-sage-ink font-mono text-lg">
                  T
                </span>
              </div>
            </div>
            
            <div className="flex flex-col">
              <span className="text-lg font-bold text-linen tracking-tight group-hover:text-sage-ink transition-colors">
                {PROFILE.name}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sage-ink animate-pulse" />
                <span className="text-[11px] font-mono text-sage-ink font-medium">
                  Available for Hire
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 rounded-full bg-forest/60 backdrop-blur-md border border-sage/80">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                    active
                      ? 'text-linen bg-forest/90 shadow-sm border border-sage/60 font-semibold'
                      : 'text-sand hover:text-linen hover:bg-forest/40'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-sage-ink rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/contact">
              <Button variant="primary" size="sm" icon={Sparkles}>
                Let's Work Together
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-sand hover:text-linen bg-forest/80 border border-sage focus:outline-none focus:ring-2 focus:ring-sage"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden bg-forest-deep/95 backdrop-blur-xl border-b border-sage px-4 pt-3 pb-6 animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-2 mb-4">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${
                    active
                      ? 'bg-sage-ink/10 text-sand border border-sage/30 font-semibold'
                      : 'text-sand hover:bg-forest/60'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Link to="/contact" className="block">
            <Button variant="primary" size="md" className="w-full justify-center" icon={ArrowRight}>
              Let's Work Together
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
};
