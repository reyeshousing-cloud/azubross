import { Link, useNavigate } from 'react-router-dom';
import { Camera, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { CtaBanner } from '../components/CtaBanner';

export function PassportPage() {
  const navigate = useNavigate();
  const { passport } = SITE_CONFIG.divisions;

  const requestPassport = () => {
    navigate('/contact', { state: { preselectedService: '2-Minute Express Passport Photos (4 or 8 Copies)' } });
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
            2-Minute Express Studio · Shop A400, Ikeja
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white max-w-3xl">
            2-Minute Express Passport Photographs
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {passport.subtitle}
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={requestPassport}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Book Express Passport Photo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <article className="lg:col-span-5 bg-[#050B1E] bg-architectural-grid text-white rounded-xl border border-slate-800 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-red-400">INSTANT PRICING</span>
                <Camera className="w-5 h-5 text-slate-400" strokeWidth={1.65} />
              </div>
              <h2 className="font-display text-2xl font-semibold text-white">
                Transparent Passport Packages
              </h2>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Walk into Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja and collect clean, studio-grade prints in 2 minutes.
              </p>

              <div className="mt-7 border-t border-white/15 divide-y divide-white/15">
                {passport.pricing.map((tier) => (
                  <div key={tier.copies} className="py-4 flex items-center justify-between gap-4">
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
            </div>

            <button
              type="button"
              onClick={requestPassport}
              className="mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Schedule Passport Shoot</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </article>

          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="aspect-[16/10] w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
              <SafeImage
                src="/src/assets/images/project_passport_id_studio_1795964038389.jpg"
                alt="Regulation passport photographs and PVC plastic ID cards"
                className="w-full h-full object-cover"
                fallbackTitle="2-Minute Express Passport Studio"
              />
            </div>

            <div className="p-7 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#050B1E]">
                Studio Quality for Visas, IDs &amp; Registrations
              </h2>
              <ul className="space-y-2.5 pt-2">
                {passport.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" strokeWidth={2.4} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
