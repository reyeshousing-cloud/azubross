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
            AZUBROSS FINANCIAL SERVICES
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
            24-Hour POS &amp; Daily Contribution Desk
          </h1>
          <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
            {posFinance.subtitle}
          </p>

          <div className="mt-6 flex items-center gap-3 text-sm font-medium text-blue-200">
            <span>Cards Accepted:</span>
            <span className="text-white font-semibold">
              {posFinance.cardsSupported.join(' · ')}
            </span>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => requestService('POS & Daily Contribution Services')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D61C1C] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Inquire About Daily Contribution</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Offerings Grid */}
      <section className="bg-[#F2F7FF] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-7">
          {posFinance.offerings.map((item, index) => {
            const Icon = OFFERING_ICONS[index] || CreditCard;
            return (
              <article
                key={item.title}
                className="bg-white rounded-xl border border-blue-100 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-[#061A5C] text-red-400 flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5" strokeWidth={1.85} />
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#061A5C]">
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
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D61C1C] hover:text-[#B91C1C] transition-colors cursor-pointer"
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
