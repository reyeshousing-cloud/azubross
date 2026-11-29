import { Link, useNavigate } from 'react-router-dom';
import { Camera, Printer, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { CtaBanner } from '../components/CtaBanner';

export function PrintingPage() {
  const navigate = useNavigate();
  const { printing } = SITE_CONFIG.divisions;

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
            Azubross Printing Press
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white max-w-3xl">
            Commercial Printing &amp; 2-Minute Express Passport Studio
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {printing.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => requestService('Commercial Printing Press')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Order Printing Job</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => requestService('2-Minute Express Passport Photos')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/12 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Book Express Passport</span>
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* 2-Minute Passport Pricing Card */}
          <article className="lg:col-span-5 bg-[#050B1E] bg-architectural-grid text-white rounded-xl border border-slate-800 p-7 sm:p-9">
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-xs text-red-400">EXPRESS STUDIO</span>
              <Camera className="w-5 h-5 text-slate-400" strokeWidth={1.65} />
            </div>
            <h2 className="font-display text-2xl font-semibold text-white">
              2-Minute Passport Photographs
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Studio-lit, clean-background passport photographs printed and cut cleanly while you wait.
            </p>

            <div className="mt-7 border-t border-white/15 divide-y divide-white/15">
              {printing.passportPricing.map((tier) => (
                <div
                  key={tier.copies}
                  className="py-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-display text-lg font-semibold text-white">{tier.copies}</p>
                    <p className="text-xs text-slate-400">{tier.note}</p>
                  </div>
                  <span className="font-display text-2xl font-semibold text-red-400 tabular-nums">
                    {tier.price}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => requestService('2-Minute Express Passport Photos')}
              className="mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Schedule Passport Shoot</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </article>

          {/* Complete Printing Catalog */}
          <article className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-7 sm:p-9">
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-xs text-[#C81E1E]">PRINT CATALOG</span>
              <Printer className="w-5 h-5 text-[#0A1B4D]" strokeWidth={1.65} />
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#050B1E]">
              Full Printing, Branding &amp; Finishing Catalog
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Order from our Ikeja shop or send your artwork remotely and receive crisp prints from your comfort zone.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {printing.catalog.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#050B1E]"
                >
                  <Check className="w-4 h-4 text-[#C81E1E] shrink-0" strokeWidth={2.4} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
