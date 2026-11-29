import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[#061A5C]/98 backdrop-blur-md border-b border-white/15 shadow-lg shadow-blue-950/30'
          : 'bg-[#061A5C]/95 backdrop-blur-sm border-b border-white/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <Link
          to="/"
          onClick={closeMobile}
          className="inline-flex items-center gap-2.5 text-white font-display font-bold text-lg sm:text-xl tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400 rounded"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M16 4L27 26H21.5L16 14.5L10.5 26H5L16 4Z" fill="#FFFFFF" />
            <path
              d="M3.5 21.5C10.5 16.5 20.5 14.5 28.5 16.5C21.5 18 12.5 20.5 4.5 25L3.5 21.5Z"
              fill="#EF4444"
            />
          </svg>
          <span>{SITE_CONFIG.brandShort}</span>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {SITE_CONFIG.navigation.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-link-underline text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400 rounded ${
                  isActive ? 'is-active text-white font-semibold' : 'text-blue-100 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Primary Action & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            onClick={closeMobile}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#D61C1C] hover:bg-[#B91C1C] active:bg-[#991B1B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
          >
            Get a Free Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-blue-100 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-red-400"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#041242] border-t border-white/15 px-4 pt-3 pb-6 space-y-1 shadow-2xl"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {SITE_CONFIG.navigation.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/'}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-white/15 text-white font-semibold'
                      : 'text-blue-100 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-4 mt-3 border-t border-white/15 space-y-3">
            <Link
              to="/contact"
              onClick={closeMobile}
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#D61C1C] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors"
            >
              Get a Free Quote
            </Link>

            <div className="px-2 pt-2 space-y-2 text-xs text-blue-200">
              <div className="flex items-center gap-2 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <a href={SITE_CONFIG.contact.phoneHref} className="hover:text-white">
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
                <span>/</span>
                <a href={SITE_CONFIG.contact.secondaryPhoneHref} className="hover:text-white">
                  {SITE_CONFIG.contact.secondaryPhoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.addressFull}</span>
              </div>
              <div className="flex items-center gap-2 text-red-300">
                <Clock className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <span>24-Hour Service Desk</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
