import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, PiggyBank, Receipt, ArrowLeft, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { CtaBanner } from '../components/CtaBanner';

const OFFERING_ICONS = [CreditCard, PiggyBank, Receipt];

export function PosFinancePage() {
  const navigate = useNavigate();
  const { posFinance } = SITE_CONFIG.divisions;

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
            Azubross Financial Services
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white max-w-3xl">
            24-Hour POS &amp; Daily Contribution Desk
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {posFinance.subtitle}
          </p>

          <div className="mt-5 flex items-center gap-3 text-sm font-medium text-slate-300">
            <span>Cards Supported:</span>
            <span className="text-white font-semibold">
              {posFinance.cardsSupported.join(' · ')}
            </span>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => requestService('POS & Daily Contribution Services')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Inquire About Daily Contribution</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {posFinance.offerings.map((item, index) => {
            const Icon = OFFERING_ICONS[index] || CreditCard;
            return (
              <article
                key={item.title}
                className="bg-white rounded-xl border border-slate-200 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-[#C81E1E] tabular-nums">
                      0{index + 1}
                    </span>
                    <Icon className="w-5 h-5 text-[#0A1B4D]" strokeWidth={1.65} />
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#050B1E]">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => requestService('POS & Daily Contribution Services')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E1E] hover:text-[#A81818] transition-colors cursor-pointer"
                  >
                    <span>Speak With Our Desk</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
