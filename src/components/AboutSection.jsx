import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const { about } = SITE_CONFIG;

  const scrollToWhyUs = () => {
    const el = document.getElementById('why-choose-us');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="bg-white py-20 md:py-28 border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Content */}
          <Reveal className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D61C1C] mb-3">
              {about.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#061A5C] leading-[1.15]">
              {about.heading}
            </h2>
            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {about.description}
            </p>
            <p className="mt-4 text-base text-slate-500 leading-relaxed max-w-xl">
              {about.secondaryNote}
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D61C1C] shrink-0" />
                <span>24-Hour service desk</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D61C1C] shrink-0" />
                <span>Licensed NIMC &amp; BVN agent</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D61C1C] shrink-0" />
                <span>Genuine spare parts &amp; printing</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D61C1C] shrink-0" />
                <span>Home service available (T&amp;C apply)</span>
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={scrollToWhyUs}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#061A5C] hover:bg-[#0A2580] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61C1C]"
              >
                <span>{about.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 text-red-400" />
              </button>
            </div>
          </Reveal>

          {/* Right Supporting Image */}
          <Reveal delay={120} className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] sm:min-h-[420px] rounded-xl overflow-hidden border border-blue-200/80 bg-[#F2F7FF]">
              <SafeImage
                src={about.image}
                alt={about.imageAlt}
                className="w-full h-full object-cover object-center"
                fallbackTitle="Azubross Computers Ikeja Workshop"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
