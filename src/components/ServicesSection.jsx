import {
  Laptop,
  Cpu,
  ShieldCheck,
  Printer,
  Camera,
  CreditCard,
  ArrowUpRight,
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
  return (
    <section id="services" className="bg-[#F2F7FF] py-20 md:py-28 border-b border-blue-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#D61C1C] mb-3">
            OUR SERVICES
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#061A5C]">
            Computer, NIN/BVN, Printing &amp; Financial Solutions
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Everything we offer at Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja—available 24 hours a day.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE_CONFIG.services.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] || Laptop;
            return (
              <Reveal key={service.id} delay={index * 60}>
                <article className="interactive-card h-full rounded-xl bg-white border border-blue-100 hover:border-blue-400/70 hover:shadow-md hover:shadow-blue-900/5 p-7 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-[#061A5C] text-white flex items-center justify-center mb-6 shadow-sm">
                      <Icon className="w-5 h-5 text-red-400" strokeWidth={1.85} />
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#061A5C] tracking-tight">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-slate-500">
                      {service.turnaround}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D61C1C] hover:text-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61C1C] rounded"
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
