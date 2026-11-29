import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#F8FAFC] py-20 md:py-28 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C81E1E] mb-3">
              HOW IT WORKS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#050B1E]">
              A Clear, Disciplined Process from Call to Resolution
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Four simple steps for your printing order,{' '}
            <strong className="font-bold text-[#050B1E]">Home Service Printing</strong> delivery in
            Mainland, Lagos, express passport shoot, or NIN/BVN update.
          </p>
        </Reveal>

        {/* Architectural 4-Column Connected Grid */}
        <Reveal delay={80} className="mt-12 rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {SITE_CONFIG.processSteps.map((step) => (
              <div
                key={step.number}
                className="p-7 sm:p-8 flex flex-col justify-between hover:bg-slate-50/70 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-semibold text-[#C81E1E] tabular-nums">
                      STEP {step.number}
                    </span>
                    <span className="w-6 h-px bg-slate-300" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#050B1E]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
