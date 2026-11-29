import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';
import { AnimatedCounter } from './AnimatedCounter';
import { SafeImage } from './SafeImage';

export function WhyChooseUsSection() {
  const { whyChooseUs } = SITE_CONFIG;

  return (
    <section id="why-choose-us" className="bg-white py-20 md:py-28 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Split Image */}
          <Reveal className="lg:col-span-5 order-2 lg:order-1">
            <div className="h-full min-h-[340px] sm:min-h-[460px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src={whyChooseUs.image}
                alt={whyChooseUs.imageAlt}
                className="w-full h-full object-cover object-center"
                fallbackTitle="Azubross Licensed NIMC & BVN Desk"
              />
            </div>
          </Reveal>

          {/* Right Architectural Selling Points */}
          <Reveal delay={80} className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C81E1E] mb-3">
              WHY CHOOSE US
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#050B1E]">
              {whyChooseUs.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {whyChooseUs.subtext}
            </p>

            <div className="mt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 border-b border-slate-200">
              {whyChooseUs.points.map((point, index) => (
                <div
                  key={point.title}
                  className="py-5 sm:pr-6 sm:border-b sm:border-slate-200 [&:nth-last-child(-n+2)]:sm:border-b-0 flex items-start gap-3.5"
                >
                  <span className="font-mono text-xs font-semibold text-[#C81E1E] tabular-nums mt-0.5 shrink-0">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#050B1E]">
                      {point.isBoldTitle ? (
                        <strong className="font-bold text-[#050B1E]">{point.title}</strong>
                      ) : (
                        point.title
                      )}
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

        {/* Full-Width Architectural KPI Strip */}
        <Reveal delay={140} className="mt-16 border border-slate-200 rounded-xl bg-[#F8FAFC] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {whyChooseUs.metrics.map((metric) => (
            <div
              key={metric.id}
              className="p-7 sm:p-8 flex flex-col items-start sm:items-center sm:text-center"
            >
              <div className="font-display text-4xl sm:text-5xl font-semibold text-[#050B1E] tracking-tight tabular-nums">
                <AnimatedCounter target={metric.target} suffix={metric.suffix} />
              </div>
              <p className="mt-2 text-sm font-medium text-slate-600">
                {metric.label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
