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
    <div className="hidden lg:block bg-[#041242] border-b border-white/15 text-blue-100 text-xs">
      <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 tabular-nums">
            <Phone className="w-3.5 h-3.5 text-red-400" strokeWidth={2} />
            <a href={contact.phoneHref} className="hover:text-white transition-colors">
              {contact.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-blue-400/60">/</span>
            <a href={contact.secondaryPhoneHref} className="hover:text-white transition-colors">
              {contact.secondaryPhoneDisplay}
            </a>
          </div>

          <span className="inline-flex items-center gap-1.5 text-blue-200/85 whitespace-nowrap shrink-0">
            <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" strokeWidth={2} />
            <span>{contact.addressFull}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 text-red-300 font-medium whitespace-nowrap shrink-0">
            <Clock className="w-3.5 h-3.5 text-red-400 shrink-0" strokeWidth={2} />
            <span>24-Hour Services</span>
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {socials.map((social) => {
            const Icon = SOCIAL_ICONS[social.icon];
            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="w-6 h-6 rounded flex items-center justify-center text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Icon className="w-3.5 h-3.5" strokeWidth={1.85} />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
