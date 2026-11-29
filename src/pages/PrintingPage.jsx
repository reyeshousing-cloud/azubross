import { Link, useNavigate } from 'react-router-dom';
import { Printer, Truck, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';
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
            Azubross Printing Press · 24-Hour Service
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white max-w-3xl">
            Commercial Printing Press &amp; Document Finishing
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {printing.subtitle}. With <strong className="font-bold text-white">Home Service Printing</strong>, we print and deliver to your doorsteps within Mainland, Lagos.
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
            <Link
              to="/home-service-printing"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/12 text-white text-sm font-semibold transition-colors"
            >
              <span><strong className="font-bold">Home Service Printing</strong></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Print Showcase Image & Home Service Printing Callout */}
          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src="/src/assets/images/project_commercial_prints_1795964037956.jpg"
                alt="Wedding cards, calendars, spiral binding, receipt books, and flex banner print proofs"
                className="w-full h-full object-cover"
                fallbackTitle="Azubross Commercial Printing"
              />
            </div>

            <div className="rounded-xl bg-[#050B1E] text-white border border-slate-800 p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-red-400">
                <Truck className="w-5 h-5" />
                <span className="font-display text-base font-bold text-white">
                  <strong>Home Service Printing</strong>
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Send your print files from home or office—we print and deliver right to your doorsteps within Mainland, Lagos.
              </p>
              <button
                type="button"
                onClick={() => requestService('Home Service Printing (Mainland Lagos Delivery)')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 hover:text-red-300 transition-colors cursor-pointer"
              >
                <span>Order With Mainland Delivery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Complete Printing Catalog */}
          <article className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-7 sm:p-9">
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-xs text-[#C81E1E]">FULL PRINT CATALOG</span>
              <Printer className="w-5 h-5 text-[#0A1B4D]" strokeWidth={1.65} />
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#050B1E]">
              Everything We Print &amp; Finish
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Walk into Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja, or schedule <strong className="font-bold text-[#050B1E]">Home Service Printing</strong> for doorstep delivery across Mainland, Lagos.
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
