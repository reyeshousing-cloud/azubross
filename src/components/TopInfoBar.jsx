import { Phone, MapPin, Clock, Linkedin, Twitter, Instagram } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const SOCIAL_ICONS = {
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
};

export function TopInfoBar() {
  const { contact, socials } = SITE_CONFIG;

  return (
    <div className="hidden lg:block bg-[#050B1E] border-b border-white/10 text-slate-300 text-[11.5px] tracking-wide">
      <div className="max-w-7xl mx-auto px-6 h-8 flex items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 tabular-nums">
            <Phone className="w-3 h-3 text-red-400" strokeWidth={2} />
            <a href={contact.phoneHref} className="hover:text-white transition-colors">
              {contact.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-slate-600">/</span>
            <a href={contact.secondaryPhoneHref} className="hover:text-white transition-colors">
              {contact.secondaryPhoneDisplay}
            </a>
          </div>

          <span className="inline-flex items-center gap-1.5 text-slate-400 whitespace-nowrap shrink-0">
            <MapPin className="w-3 h-3 text-red-400 shrink-0" strokeWidth={2} />
            <span>{contact.topBarAddress}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium whitespace-nowrap shrink-0">
            <Clock className="w-3 h-3 text-red-400 shrink-0" strokeWidth={2} />
            <span>24-Hour Services</span>
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {socials.map((social) => {
            const Icon = SOCIAL_ICONS[social.icon];
            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="w-5 h-5 rounded flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <Icon className="w-3 h-3" strokeWidth={1.85} />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
