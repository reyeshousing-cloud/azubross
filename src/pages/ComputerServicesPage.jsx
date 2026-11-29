import { Link, useNavigate } from 'react-router-dom';
import {
  Laptop,
  Cpu,
  GraduationCap,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { CtaBanner } from '../components/CtaBanner';

const CARD_ICONS = [Laptop, Cpu, GraduationCap, BookOpen];

export function ComputerServicesPage() {
  const navigate = useNavigate();
  const { computerServices } = SITE_CONFIG.divisions;

  const requestService = (serviceName) => {
    navigate('/contact', { state: { preselectedService: serviceName } });
  };

  return (
    <div className="bg-white">
      <section className="bg-[#050B1E] bg-architectural-grid text-white py-14 md:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 text-red-400" />
            <span>Back to Home</span>
          </Link>

          <p className="font-mono text-xs text-red-400 tracking-wider uppercase mb-3">
            Computer &amp; IT Division
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white max-w-3xl">
            Computer Services, Genuine Spare Parts &amp; Training
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {computerServices.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => requestService('Computer Service & Maintenance')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Book Computer Service</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => requestService('Computer Spare Parts & Training')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/12 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Inquire About Spare Parts</span>
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 md:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {computerServices.cards.map((card, index) => {
              const Icon = CARD_ICONS[index] || Laptop;
              return (
                <article
                  key={card.title}
                  className="bg-white rounded-xl border border-slate-200 p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs text-[#C81E1E] tabular-nums">
                        0{index + 1}
                      </span>
                      <Icon className="w-5 h-5 text-[#0A1B4D]" strokeWidth={1.65} />
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#050B1E]">
                      {card.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => requestService('Computer Service & Maintenance')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E1E] hover:text-[#A81818] transition-colors cursor-pointer"
                    >
                      <span>Request This Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src="/src/assets/images/project_workstation_upgrade_1795917368969.jpg"
                alt="Azubross computer hardware upgrades and spare parts workshop"
                className="w-full h-full object-cover"
                fallbackTitle="Azubross Hardware & Spare Parts"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C81E1E]">
              SHOP A400 · MAMMY MARKET, IKEJA
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#050B1E]">
              Dependable Repairs, Training &amp; Spare Parts Supply
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Whether you need a replacement laptop screen, SSD upgrade, practical computer training, or fast online portal registration, our Ikeja technical team delivers transparent pricing and 24-hour service availability.
            </p>
            <ul className="space-y-3 text-sm text-slate-700 pt-2">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C81E1E] shrink-0" />
                <span>Sales and suppliers of computer spare parts, chargers, batteries &amp; drives</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C81E1E] shrink-0" />
                <span>Hands-on computer training for students, job seekers, and corporate teams</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C81E1E] shrink-0" />
                <span>Online registration, typesetting, and book shop stationery in one place</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
