import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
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
          ? 'bg-white/92 backdrop-blur-xl border-b border-slate-200/90 shadow-sm'
          : 'bg-white/98 backdrop-blur-md border-b border-slate-200/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-[68px] flex items-center justify-between gap-4 xl:gap-6">
        {/* Brand Wordmark */}
        <Link
          to="/"
          onClick={closeMobile}
          className="inline-flex items-center gap-2.5 text-[#050B1E] font-display font-bold text-lg sm:text-xl tracking-[-0.02em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81E1E] rounded"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M16 4L27 26H21.5L16 14.5L10.5 26H5L16 4Z" fill="#0A1B4D" />
            <path
              d="M3.5 21.5C10.5 16.5 20.5 14.5 28.5 16.5C21.5 18 12.5 20.5 4.5 25L3.5 21.5Z"
              fill="#C81E1E"
            />
          </svg>
          <span>{SITE_CONFIG.companyName}</span>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {SITE_CONFIG.navigation.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-link-underline text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81E1E] rounded ${
                  isActive
                    ? 'is-active text-[#050B1E] font-semibold'
                    : 'text-slate-600 hover:text-[#050B1E]'
                }`
              }
            >
              {item.isBold ? (
                <strong className="font-bold text-[#050B1E]">{item.label}</strong>
              ) : (
                item.label
              )}
            </NavLink>
          ))}
        </nav>

        {/* Primary Action & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            onClick={closeMobile}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#050B1E] hover:bg-[#0A1B4D] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E]"
          >
            <span>Get a Free Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-red-400" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:text-[#050B1E] hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#C81E1E]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-1 shadow-xl"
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
                      ? 'bg-slate-100 text-[#050B1E] font-semibold'
                      : 'text-slate-600 hover:text-[#050B1E] hover:bg-slate-50'
                  }`
                }
              >
                {item.isBold ? (
                  <strong className="font-bold text-[#050B1E]">{item.label}</strong>
                ) : (
                  item.label
                )}
              </NavLink>
            ))}
          </nav>

          <div className="pt-4 mt-3 border-t border-slate-200 space-y-3">
            <Link
              to="/contact"
              onClick={closeMobile}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors"
            >
              <span>Get a Free Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <div className="px-2 pt-2 space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[#C81E1E] shrink-0" />
                <a href={SITE_CONFIG.contact.phoneHref} className="hover:text-[#050B1E]">
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
                <span>/</span>
                <a href={SITE_CONFIG.contact.secondaryPhoneHref} className="hover:text-[#050B1E]">
                  {SITE_CONFIG.contact.secondaryPhoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C81E1E] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p>
                    <strong className="text-[#050B1E]">{SITE_CONFIG.contact.headOffice.label}:</strong>{' '}
                    {SITE_CONFIG.contact.headOffice.address}
                  </p>
                  <p>
                    <strong className="text-[#050B1E]">{SITE_CONFIG.contact.branchOffice.label}:</strong>{' '}
                    {SITE_CONFIG.contact.branchOffice.address}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 font-medium text-[#050B1E]">
                <Clock className="w-3.5 h-3.5 text-[#C81E1E] shrink-0" />
                <span>24-Hour Service Desk</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
