import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  const { hero } = SITE_CONFIG;

  return (
    <section
      id="home"
      className="relative bg-[#050B1E] text-white overflow-hidden"
    >
      {/* Full-bleed atmospheric background on tablet/desktop (kept subtle so headline stays crisp) */}
      <div className="hidden md:block absolute inset-0 overflow-hidden">
        <SafeImage
          src={hero.image}
          alt={hero.imageAlt}
          className="w-full h-full object-cover object-center opacity-25 blur-[2px] scale-[1.03]"
          fallbackTitle="Azubross Printing & Identity Studio"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#050B1E]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#050B1E]/95 via-[#050B1E]/75 to-[#050B1E]"
        />
      </div>

      {/* Subtle architectural grid backdrop on mobile */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-0 bg-architectural-grid opacity-70 pointer-events-none"
      />

      {/* Main Editorial Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-0 md:pt-28 lg:pt-32">
        <div className="max-w-3xl mx-auto text-center">
          <p className="animate-hero-enter text-[11px] sm:text-xs font-medium tracking-[0.18em] text-slate-300 uppercase mb-4 sm:mb-5">
            Ikeja, Lagos · 24-Hour Print &amp; Identity Desk
          </p>

          <h1 className="animate-hero-enter font-display font-semibold tracking-[-0.025em] text-white text-[1.9rem] sm:text-5xl lg:text-[3.85rem] leading-[1.12]">
            {hero.headline}
            <span className="text-[#EF4444]">.</span>
          </h1>

          <p className="animate-hero-delay-1 mt-5 sm:mt-6 text-sm sm:text-lg md:text-[18.5px] text-slate-300 leading-relaxed max-w-2xl mx-auto">
            From commercial printing and 2-minute passport photos to licensed NIN &amp; BVN enrollment—plus{' '}
            <strong className="font-bold text-white">Home Service Printing</strong> delivered to your doorsteps within Mainland, Lagos.
          </p>

          {/* Compact side-by-side CTAs on mobile so they never block the hero */}
          <div className="animate-hero-delay-2 mt-6 sm:mt-9 flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-[13px] sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-lg border border-white/25 bg-white/5 hover:bg-white/12 text-white text-[13px] sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-300" />
            </Link>
          </div>
        </div>

        {/* Unobstructed Mobile Hero Photography Frame */}
        <div className="md:hidden mt-7 rounded-xl overflow-hidden border border-white/15 aspect-[16/9] bg-slate-900">
          <SafeImage
            src={hero.image}
            alt={hero.imageAlt}
            className="w-full h-full object-cover object-center"
            fallbackTitle="Azubross Printing & Identity Studio"
          />
        </div>

        {/* Architectural Hairline Strip */}
        <div className="animate-hero-delay-3 mt-7 md:mt-24 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15">
          {hero.highlights.map((item, idx) => (
            <div key={item.id} className="py-5 sm:py-7 md:px-7 first:md:pl-0 last:md:pr-0 text-left">
              <div className="flex items-center gap-2.5 text-xs font-mono text-red-400 mb-1.5 sm:mb-2 tabular-nums">
                <span>0{idx + 1}</span>
                <span aria-hidden="true" className="text-white/25">/</span>
                <span className="text-slate-400 uppercase tracking-wider">Verified</span>
              </div>
              <h2 className="font-display text-base font-semibold text-white tracking-tight">
                {item.isBoldTitle ? (
                  <strong className="font-bold text-white">{item.title}</strong>
                ) : (
                  item.title
                )}
              </h2>
              <p className="mt-1 sm:mt-1.5 text-sm text-slate-300/90 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
