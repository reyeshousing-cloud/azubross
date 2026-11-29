import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const SOCIAL_ICONS = {
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
};

export function Footer({ onSelectService }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050B1E] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-white font-display font-bold text-xl tracking-tight"
            >
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M16 4L27 26H21.5L16 14.5L10.5 26H5L16 4Z" fill="#FFFFFF" />
                <path
                  d="M3.5 21.5C10.5 16.5 20.5 14.5 28.5 16.5C21.5 18 12.5 20.5 4.5 25L3.5 21.5Z"
                  fill="#EF4444"
                />
              </svg>
              <span>{SITE_CONFIG.companyName}</span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {SITE_CONFIG.description}
            </p>

            <div className="flex items-center gap-2.5 pt-2">
              {SITE_CONFIG.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-8 h-8 rounded-md border border-white/15 bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/30 transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" strokeWidth={1.85} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.isBold ? (
                      <strong className="font-bold text-white">{item.label}</strong>
                    ) : (
                      item.label
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.services.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {service.isBoldTitle ? (
                      <strong className="font-bold text-white">{service.title}</strong>
                    ) : (
                      service.title
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Contact
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div className="space-y-2.5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                      {SITE_CONFIG.contact.headOffice.label}
                    </p>
                    <p className="mt-0.5 leading-relaxed">
                      {SITE_CONFIG.contact.headOffice.address}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                      {SITE_CONFIG.contact.branchOffice.label}:
                    </p>
                    <p className="mt-0.5 leading-relaxed">
                      {SITE_CONFIG.contact.branchOffice.address}
                    </p>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-1 tabular-nums">
                  <a href={SITE_CONFIG.contact.phoneHref} className="hover:text-white transition-colors">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                  <a
                    href={SITE_CONFIG.contact.secondaryPhoneHref}
                    className="hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.contact.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {currentYear} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.contact.serviceHoursSummary}</p>
        </div>
      </div>
    </footer>
  );
}
