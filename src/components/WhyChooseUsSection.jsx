import { Check } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';
import { AnimatedCounter } from './AnimatedCounter';
import { SafeImage } from './SafeImage';

export function WhyChooseUsSection() {
  const { whyChooseUs } = SITE_CONFIG;

  return (
    <section id="why-choose-us" className="bg-white py-20 md:py-28 border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Split Image */}
          <Reveal className="lg:col-span-5 order-2 lg:order-1">
            <div className="h-full min-h-[340px] sm:min-h-[460px] rounded-xl overflow-hidden border border-blue-200/80 bg-[#F2F7FF]">
              <SafeImage
                src={whyChooseUs.image}
                alt={whyChooseUs.imageAlt}
                className="w-full h-full object-cover object-center"
                fallbackTitle="Enterprise IT Operations & Infrastructure"
              />
            </div>
          </Reveal>

          {/* Right Selling Points */}
          <Reveal delay={100} className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D61C1C] mb-3">
              WHY CHOOSE US
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#061A5C]">
              {whyChooseUs.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {whyChooseUs.subtext}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {whyChooseUs.points.map((point) => (
                <div key={point.title} className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-md bg-red-50 border border-red-200 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#D61C1C]" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#061A5C]">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {point.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Full-Width Counter Strip Below Split */}
        <Reveal delay={160} className="mt-14 pt-12 border-t border-blue-100">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {whyChooseUs.metrics.map((metric) => (
              <div
                key={metric.id}
                className="flex flex-col items-start sm:items-center sm:text-center px-4 py-2"
              >
                <div className="font-display text-4xl sm:text-5xl font-bold text-[#061A5C] tracking-tight tabular-nums">
                  <AnimatedCounter target={metric.target} suffix={metric.suffix} />
                </div>
                <p className="mt-2 text-sm font-medium text-slate-600">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
