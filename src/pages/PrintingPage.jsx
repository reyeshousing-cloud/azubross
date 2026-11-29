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
            AZUBROSS PRINTING PRESS
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Commercial Printing &amp; 2-Minute Express Passport Studio
          </h1>
          <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
            {printing.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => requestService('Commercial Printing Press')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D61C1C] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Order Printing Job</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => requestService('2-Minute Express Passport Photos')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Book Express Passport</span>
            </button>
          </div>
        </div>
      </section>

      {/* Express Passport Pricing + Print Catalog */}
      <section className="bg-[#F2F7FF] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 2-Minute Passport Pricing Card */}
          <article className="lg:col-span-5 bg-[#061A5C] text-white rounded-xl border border-blue-900 p-7 sm:p-9">
            <div className="w-12 h-12 rounded-lg bg-[#D61C1C] text-white flex items-center justify-center mb-6">
              <Camera className="w-5 h-5" strokeWidth={1.85} />
            </div>
            <p className="text-xs font-semibold tracking-[0.14em] text-red-400">
              EXPRESS STUDIO
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              2-Minute Passport Photographs
            </h2>
            <p className="mt-3 text-sm text-blue-100 leading-relaxed">
              Studio-lit, clean-background passport photographs printed and cut cleanly while you wait.
            </p>

            <div className="mt-7 space-y-3">
              {printing.passportPricing.map((tier) => (
                <div
                  key={tier.copies}
                  className="rounded-lg bg-white/10 border border-white/15 px-5 py-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-display text-lg font-bold text-white">{tier.copies}</p>
                    <p className="text-xs text-blue-200">{tier.note}</p>
                  </div>
                  <span className="font-display text-2xl font-bold text-red-400 tabular-nums">
                    {tier.price}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => requestService('2-Minute Express Passport Photos')}
              className="mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#D61C1C] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Schedule Passport Shoot</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </article>

          {/* Complete Printing Catalog */}
          <article className="lg:col-span-7 bg-white rounded-xl border border-blue-100 p-7 sm:p-9">
            <div className="w-12 h-12 rounded-lg bg-[#061A5C] text-red-400 flex items-center justify-center mb-6">
              <Printer className="w-5 h-5" strokeWidth={1.85} />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#061A5C]">
              Full Printing, Branding &amp; Finishing Catalog
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Order from our Ikeja shop or send your artwork remotely and receive crisp prints from your comfort zone.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {printing.catalog.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-blue-100 bg-[#F2F7FF]/60 px-4 py-3 text-sm font-medium text-[#061A5C]"
                >
                  <Check className="w-4 h-4 text-[#D61C1C] shrink-0" strokeWidth={2.5} />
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
