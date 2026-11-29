import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#F2F7FF] py-20 md:py-28 border-b border-blue-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#D61C1C] mb-3">
            HOW IT WORKS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#061A5C]">
            A Clear, Disciplined Process from Call to Resolution
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            No guesswork or prolonged downtime. Four structured steps get your hardware and office systems back to peak reliability.
          </p>
        </Reveal>

        {/* Horizontal timeline on desktop, vertical timeline on mobile */}
        <div className="mt-14 relative">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-12 right-12 h-px bg-blue-200"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6 relative">
            {SITE_CONFIG.processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 90}>
                <div className="relative pl-14 lg:pl-0 flex flex-col">
                  {/* Mobile vertical connector line */}
                  {index < SITE_CONFIG.processSteps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="lg:hidden absolute left-[19px] top-11 bottom-[-32px] w-px bg-blue-200"
                    />
                  )}

                  {/* Step Node */}
                  <div className="absolute left-0 top-0 lg:static w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-[#061A5C] text-white border border-blue-900 flex items-center justify-center font-mono text-sm font-semibold tabular-nums shrink-0 lg:mb-6 z-10 shadow-sm">
                    <span className="text-red-400">{step.number}</span>
                  </div>

                  <div className="bg-white rounded-xl border border-blue-100 p-6 flex-1">
                    <h3 className="font-display text-lg font-semibold text-[#061A5C]">
                      {step.number} — {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
