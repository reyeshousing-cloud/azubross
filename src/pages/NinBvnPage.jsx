import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Fingerprint, Home, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { CtaBanner } from '../components/CtaBanner';

export function NinBvnPage() {
  const navigate = useNavigate();
  const { ninBvn } = SITE_CONFIG.divisions;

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
            Licensed NIMC &amp; BVN Agent
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white max-w-3xl">
            Licensed NIN &amp; BVN Enrollment Centre
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {ninBvn.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => requestService('Licensed NIN & BVN Enrollment')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Book NIN / BVN Enrollment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/12 text-white text-sm font-semibold transition-colors tabular-nums"
            >
              <span>Call {SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-7">
          <article className="bg-white rounded-xl border border-slate-200 p-7 sm:p-9">
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-xs text-[#C81E1E]">01 · NIMC</span>
              <ShieldCheck className="w-5 h-5 text-[#0A1B4D]" strokeWidth={1.65} />
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#050B1E]">
              National Identification Number (NIN)
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Licensed NIMC enrollment and official record modification at Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja.
            </p>

            <ul className="mt-6 border-t border-slate-100 pt-5 space-y-3">
              {ninBvn.ninServices.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-800">
                  <Check className="w-4 h-4 text-[#C81E1E] shrink-0 mt-1" strokeWidth={2.4} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="bg-white rounded-xl border border-slate-200 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#C81E1E]">02 · BANKING ID</span>
                <Fingerprint className="w-5 h-5 text-[#0A1B4D]" strokeWidth={1.65} />
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#050B1E]">
                Bank Verification Number (BVN) Services
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Accurate biometric capture and BVN enrollment support so your banking and identity profiles stay seamlessly synchronized.
              </p>

              <ul className="mt-6 border-t border-slate-100 pt-5 space-y-3">
                {ninBvn.bvnServices.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-800">
                    <Check className="w-4 h-4 text-[#C81E1E] shrink-0 mt-1" strokeWidth={2.4} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-lg bg-[#F8FAFC] border border-slate-200 p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg border border-slate-200 bg-white text-[#C81E1E] flex items-center justify-center shrink-0">
                <Home className="w-5 h-5" strokeWidth={1.85} />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#050B1E]">
                  Home Service Enrollment Available (T&amp;C Apply)
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  Need biometric NIN enrollment at home or at your corporate office within Lagos? Contact our Ikeja desk to schedule an enrollment officer.
                </p>
                <button
                  type="button"
                  onClick={() => requestService('Home Service NIN Enrollment (T&C Apply)')}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E1E] hover:text-[#A81818] transition-colors cursor-pointer"
                >
                  <span>Request Home Service NIN</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
