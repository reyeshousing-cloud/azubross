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
      {/* Full-bleed background photography with measured obsidian-navy contrast scrim */}
      <div className="absolute inset-0">
        <SafeImage
          src={hero.image}
          alt={hero.imageAlt}
          className="w-full h-full object-cover object-center opacity-50"
          fallbackTitle="Azubross Computers Engineering Team"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#050B1E]/90 via-[#050B1E]/65 to-[#050B1E]"
        />
      </div>

      {/* Main Editorial Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-0 md:pt-28 lg:pt-32">
        <div className="max-w-4xl mx-auto text-center">
          <p className="animate-hero-enter text-xs font-medium tracking-[0.2em] text-slate-300 uppercase mb-5">
            Ikeja, Lagos · 24-Hour Service Desk
          </p>

          <h1 className="animate-hero-enter font-display font-semibold tracking-[-0.03em] text-white text-[clamp(2.4rem,5vw,4.35rem)] leading-[1.06]">
            {hero.headline}
            <span className="text-[#EF4444]">.</span>
          </h1>

          <p className="animate-hero-delay-1 mt-6 text-base sm:text-lg md:text-[19px] text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {hero.subheadline}
          </p>

          <div className="animate-hero-delay-2 mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
            >
              <span>{hero.secondaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-3.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/12 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{hero.primaryCta}</span>
              <ArrowUpRight className="w-4 h-4 text-slate-300" />
            </Link>
          </div>
        </div>

        {/* 2026 Architectural Hairline Strip replacing 2010 floating boxes */}
        <div className="animate-hero-delay-3 mt-16 md:mt-24 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15">
          {hero.highlights.map((item, idx) => (
            <div key={item.id} className="py-7 md:px-7 first:md:pl-0 last:md:pr-0 text-left">
              <div className="flex items-center gap-2.5 text-xs font-mono text-red-400 mb-2 tabular-nums">
                <span>0{idx + 1}</span>
                <span aria-hidden="true" className="text-white/25">/</span>
                <span className="text-slate-400 uppercase tracking-wider">Verified</span>
              </div>
              <h2 className="font-display text-base font-semibold text-white tracking-tight">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-300/90 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
