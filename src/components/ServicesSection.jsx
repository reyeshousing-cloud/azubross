import { Link } from 'react-router-dom';
import {
  Printer,
  ShieldCheck,
  Truck,
  Camera,
  FileText,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

const SERVICE_ICONS = {
  printer: Printer,
  shield: ShieldCheck,
  truck: Truck,
  camera: Camera,
  fileText: FileText,
};

export function ServicesSection({ onSelectService }) {
  const [
    commercialPrinting,
    ninBvn,
    homeServicePrinting,
    expressPassport,
    documentFinishing,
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
              Printing Press, Express Passports &amp; Licensed NIN/BVN Services
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Walk into Shop A400, Mammy Market, Ikeja or book{' '}
            <strong className="font-bold text-[#050B1E]">Home Service Printing</strong>—we print
            and deliver straight to your doorsteps within Mainland, Lagos.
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
                    01 · {commercialPrinting.turnaround}
                  </span>
                  <Printer className="w-5 h-5 text-slate-400" strokeWidth={1.65} />
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {commercialPrinting.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  {commercialPrinting.overview}
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
                  {commercialPrinting.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-red-400 shrink-0 mt-0.5" strokeWidth={2.2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to={commercialPrinting.path}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-red-400 transition-colors"
                >
                  <span>Explore Printing Press</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => onSelectService(commercialPrinting)}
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
          {[homeServicePrinting, expressPassport, documentFinishing].map((service, idx) => {
            const Icon = SERVICE_ICONS[service.icon] || Printer;
            const num = `0${idx + 3}`;
            return (
              <Reveal key={service.id} delay={(idx + 2) * 50} className="lg:col-span-4">
                <article
                  className={`interactive-card h-full rounded-xl bg-white p-7 flex flex-col justify-between ${
                    service.isBoldTitle
                      ? 'border-2 border-[#050B1E] shadow-sm'
                      : 'border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          service.isBoldTitle ? 'text-[#C81E1E] font-semibold' : 'text-slate-500'
                        }`}
                      >
                        {num} · {service.turnaround}
                      </span>
                      <Icon className="w-5 h-5 text-[#0A1B4D]" strokeWidth={1.65} />
                    </div>

                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#050B1E]">
                      {service.isBoldTitle ? (
                        <strong className="font-bold text-[#050B1E]">{service.title}</strong>
                      ) : (
                        service.title
                      )}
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
                      View Service Page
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
        </div>
      </div>
    </section>
  );
}
