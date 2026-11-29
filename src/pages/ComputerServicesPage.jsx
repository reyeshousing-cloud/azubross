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
      {/* Subpage Header */}
      <section className="bg-[#061A5C] text-white py-14 md:py-20 border-b border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-blue-200 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 text-red-400" />
            <span>Back to Home</span>
          </Link>

          <p className="text-xs font-semibold tracking-[0.16em] text-red-400 mb-3">
            COMPUTER &amp; IT DIVISION
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Computer Services, Genuine Spare Parts &amp; Training
          </h1>
          <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
            {computerServices.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => requestService('Computer Service & Maintenance')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D61C1C] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Book Computer Service</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => requestService('Computer Spare Parts & Training')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Inquire About Spare Parts</span>
            </button>
          </div>
        </div>
      </section>

      {/* Core Offerings Grid */}
      <section className="bg-[#F2F7FF] py-16 md:py-24 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {computerServices.cards.map((card, index) => {
              const Icon = CARD_ICONS[index] || Laptop;
              return (
                <article
                  key={card.title}
                  className="bg-white rounded-xl border border-blue-100 p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-[#061A5C] text-red-400 flex items-center justify-center mb-6">
                      <Icon className="w-5 h-5" strokeWidth={1.85} />
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#061A5C]">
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
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D61C1C] hover:text-[#B91C1C] transition-colors cursor-pointer"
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

      {/* Workshop & Spare Parts Split */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-blue-100 bg-[#F2F7FF]">
              <SafeImage
                src="/src/assets/images/project_workstation_upgrade_1795917368969.jpg"
                alt="Azubross computer hardware upgrades and spare parts workshop"
                className="w-full h-full object-cover"
                fallbackTitle="Azubross Hardware & Spare Parts"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D61C1C]">
              SHOP A400 · MAMMY MARKET, IKEJA
            </p>
            <h2 className="font-display text-3xl font-bold text-[#061A5C]">
              Dependable Repairs, Training &amp; Spare Parts Supply
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Whether you need a replacement laptop screen, SSD upgrade, practical computer training, or fast online portal registration, our Ikeja technical team delivers transparent pricing and 24-hour service availability.
            </p>
            <ul className="space-y-3 text-sm text-slate-700 pt-2">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D61C1C] shrink-0" />
                <span>Sales and suppliers of computer spare parts, chargers, batteries &amp; drives</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D61C1C] shrink-0" />
                <span>Hands-on computer training for students, job seekers, and corporate teams</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D61C1C] shrink-0" />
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
