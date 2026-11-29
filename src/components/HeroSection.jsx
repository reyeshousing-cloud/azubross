import { Link } from 'react-router-dom';
import { Zap, Headset, ShieldCheck, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from './SafeImage';

const HIGHLIGHT_ICONS = {
  zap: Zap,
  headset: Headset,
  checkShield: ShieldCheck,
};

export function HeroSection() {
  const { hero } = SITE_CONFIG;

  return (
    <section
      id="home"
      className="relative bg-[#041242] text-white overflow-hidden"
    >
      {/* Full-bleed background photography with measured royal navy contrast scrim */}
      <div className="absolute inset-0">
        <SafeImage
          src={hero.image}
          alt={hero.imageAlt}
          className="w-full h-full object-cover object-center"
          fallbackTitle="Azubross Computers Engineering Team"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#041242]/88 via-[#061A5C]/78 to-[#041242]/95"
        />
      </div>

      {/* Centered Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-14 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24 flex flex-col items-center text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="animate-hero-enter font-display font-bold tracking-tight text-white text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.1]">
            {hero.headline}
            <span className="text-[#EF4444]">.</span>
          </h1>

          <p className="animate-hero-delay-1 mt-6 text-base sm:text-lg md:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
            {hero.subheadline}
          </p>

          <div className="animate-hero-delay-2 mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#D61C1C] hover:bg-[#B91C1C] active:bg-[#991B1B] text-white text-sm sm:text-base font-semibold transition-all shadow-lg shadow-blue-950/50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
            >
              <span>{hero.secondaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-lg border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm sm:text-base font-semibold transition-all whitespace-nowrap shrink-0 backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {hero.primaryCta}
            </Link>
          </div>
        </div>

        {/* 3 Service Highlights Band */}
        <div className="animate-hero-delay-3 w-full max-w-5xl mx-auto mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 text-left">
          {hero.highlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.icon] || Zap;
            return (
              <div
                key={item.id}
                className="group rounded-xl bg-[#061A5C]/85 backdrop-blur-md border border-blue-300/20 hover:border-red-400/50 px-5 py-5 transition-all duration-200 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-lg bg-[#D61C1C]/20 border border-red-400/35 flex items-center justify-center shrink-0 group-hover:bg-[#D61C1C]/30 transition-colors">
                  <Icon className="w-5 h-5 text-red-400" strokeWidth={1.85} />
                </div>
                <div>
                  <h2 className="font-display text-base font-semibold text-white tracking-tight">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm text-blue-100/85 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
