import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const HIGHLIGHTS = [
  'Component-level laptop & desktop diagnostics',
  'Genuine spare parts & practical computer training',
  'Licensed NIMC NIN & BVN enrollment & updates',
  '24-hour walk-in & home service availability',
];

export function AboutSection() {
  const { about } = SITE_CONFIG;

  return (
    <section id="about" className="bg-white py-20 md:py-28 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Editorial Column */}
          <Reveal className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C81E1E] mb-3">
              {about.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#050B1E] leading-[1.12]">
              {about.heading}
            </h2>
            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {about.description}
            </p>
            <p className="mt-4 text-base text-slate-500 leading-relaxed max-w-xl">
              {about.secondaryNote}
            </p>

            {/* Clean Architectural Hairline List */}
            <ul className="mt-8 border-t border-slate-200 divide-y divide-slate-200">
              {HIGHLIGHTS.map((point, index) => (
                <li
                  key={point}
                  className="py-3.5 flex items-center gap-4 text-sm font-medium text-slate-800"
                >
                  <span className="font-mono text-xs text-[#C81E1E] tabular-nums">
                    0{index + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#why-choose-us"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#050B1E] hover:bg-[#0A1B4D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E]"
              >
                <span>{about.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 text-red-400" />
              </a>
            </div>
          </Reveal>

          {/* Right Framed Image */}
          <Reveal delay={100} className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[440px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src={about.image}
                alt={about.imageAlt}
                className="w-full h-full object-cover object-center"
                fallbackTitle="Lagos Hardware & Diagnostics Workshop"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
              <span>Shop A400 · Mammy Market · Ikeja</span>
              <span className="font-mono tabular-nums">24-Hour Technical Desk</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
