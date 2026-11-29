import { Link } from 'react-router-dom';
import {
  Laptop,
  Cpu,
  ShieldCheck,
  Printer,
  Camera,
  CreditCard,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

const SERVICE_ICONS = {
  laptop: Laptop,
  cpu: Cpu,
  shield: ShieldCheck,
  printer: Printer,
  camera: Camera,
  creditCard: CreditCard,
};

export function ServicesSection({ onSelectService }) {
  const [
    computerService,
    sparePartsTraining,
    ninBvn,
    printingPress,
    expressPassport,
    posFinance,
  ] = SITE_CONFIG.services;

  return (
    <section id="services" className="bg-[#F8FAFC] py-20 md:py-28 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C81E1E] mb-3">
              OUR SERVICES
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#050B1E]">
              Computer, NIN/BVN, Printing &amp; Financial Solutions
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Six core service divisions at Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja—operating 24 hours daily.
          </p>
        </Reveal>

        {/* 2026 Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 01 Marquee Dark Obsidian Card (col-span-7) */}
          <Reveal className="lg:col-span-7">
            <article className="interactive-card h-full rounded-xl bg-[#050B1E] bg-architectural-grid text-white border border-slate-800 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs text-red-400 tabular-nums">
                    01 · {computerService.turnaround}
                  </span>
                  <Laptop className="w-5 h-5 text-slate-400" strokeWidth={1.65} />
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {computerService.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  {computerService.overview}
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
                  {computerService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-red-400 shrink-0 mt-0.5" strokeWidth={2.2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to={computerService.path}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-red-400 transition-colors"
                >
                  <span>Explore Computer &amp; IT</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => onSelectService(computerService)}
                  className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  Service Brief
                </button>
              </div>
            </article>
          </Reveal>

          {/* 02 Marquee White Card (col-span-5) */}
          <Reveal delay={60} className="lg:col-span-5">
            <article className="interactive-card h-full rounded-xl bg-white border border-slate-200 hover:border-slate-300 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs text-[#C81E1E] tabular-nums">
                    02 · {ninBvn.turnaround}
                  </span>
                  <ShieldCheck className="w-5 h-5 text-slate-400" strokeWidth={1.65} />
                </div>

                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#050B1E]">
                  {ninBvn.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {ninBvn.overview}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 border-t border-slate-100 pt-5">
                  {ninBvn.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" strokeWidth={2.2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                <Link
                  to={ninBvn.path}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#050B1E] hover:text-[#C81E1E] transition-colors"
                >
                  <span>Open NIN &amp; BVN</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => onSelectService(ninBvn)}
                  className="text-sm font-medium text-slate-500 hover:text-[#050B1E] transition-colors cursor-pointer"
                >
                  Details
                </button>
              </div>
            </article>
          </Reveal>

          {/* Row 2: 3 Balanced Bento Cards */}
          {[printingPress, expressPassport, sparePartsTraining].map((service, idx) => {
            const Icon = SERVICE_ICONS[service.icon] || Printer;
            const num = `0${idx + 3}`;
            return (
              <Reveal key={service.id} delay={(idx + 2) * 50} className="lg:col-span-4">
                <article className="interactive-card h-full rounded-xl bg-white border border-slate-200 hover:border-slate-300 p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {num} · {service.turnaround}
                      </span>
                      <Icon className="w-5 h-5 text-[#0A1B4D]" strokeWidth={1.65} />
                    </div>

                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#050B1E]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <Link
                      to={service.path}
                      className="text-xs font-semibold text-slate-700 hover:text-[#050B1E] transition-colors"
                    >
                      View Division
                    </Link>

                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#C81E1E] hover:text-[#A81818] transition-colors cursor-pointer"
                    >
                      <span>Learn More</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* Row 3: Full-Width Architectural Strip for POS & Daily Contribution */}
          <Reveal delay={200} className="lg:col-span-12">
            <article className="interactive-card rounded-xl bg-white border border-slate-200 hover:border-slate-300 p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 text-xs font-mono text-slate-500 mb-2 tabular-nums">
                  <span className="text-[#C81E1E]">06</span>
                  <span aria-hidden="true">/</span>
                  <span>{posFinance.turnaround}</span>
                  <span aria-hidden="true">·</span>
                  <span>Visa · Mastercard · Verve</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#050B1E]">
                  {posFinance.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {posFinance.shortDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to={posFinance.path}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#050B1E] hover:bg-[#0A1B4D] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Explore POS &amp; Finance</span>
                  <ArrowUpRight className="w-4 h-4 text-red-400" />
                </Link>
                <button
                  type="button"
                  onClick={() => onSelectService(posFinance)}
                  className="px-4 py-2.5 rounded-lg border border-slate-200 hover:border-slate-300 text-sm font-semibold text-slate-700 hover:text-[#050B1E] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Learn More
                </button>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
