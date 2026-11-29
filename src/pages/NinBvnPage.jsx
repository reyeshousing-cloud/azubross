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
            LICENSED NIMC &amp; BVN AGENT
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Licensed NIN &amp; BVN Enrollment Centre
          </h1>
          <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
            {ninBvn.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => requestService('Licensed NIN & BVN Enrollment')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D61C1C] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Book NIN / BVN Enrollment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors tabular-nums"
            >
              <span>Call {SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* NIN & BVN Cards */}
      <section className="bg-[#F2F7FF] py-16 md:py-24 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* NIMC NIN Card */}
          <article className="bg-white rounded-xl border border-blue-100 p-7 sm:p-9">
            <div className="w-12 h-12 rounded-lg bg-[#061A5C] text-red-400 flex items-center justify-center mb-6">
              <ShieldCheck className="w-5 h-5" strokeWidth={1.85} />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#061A5C]">
              NIMC National Identification Number (NIN)
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Licensed NIMC enrollment and official record modification at Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja.
            </p>

            <ul className="mt-6 space-y-3">
              {ninBvn.ninServices.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-800">
                  <span className="w-5 h-5 rounded bg-red-50 border border-red-200 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#D61C1C]" strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* BVN Card */}
          <article className="bg-white rounded-xl border border-blue-100 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-[#061A5C] text-red-400 flex items-center justify-center mb-6">
                <Fingerprint className="w-5 h-5" strokeWidth={1.85} />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#061A5C]">
                Bank Verification Number (BVN) Services
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Accurate biometric capture and BVN enrollment support so your banking and identity profiles stay seamlessly synchronized.
              </p>

              <ul className="mt-6 space-y-3">
                {ninBvn.bvnServices.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-800">
                    <span className="w-5 h-5 rounded bg-red-50 border border-red-200 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-[#D61C1C]" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-lg bg-[#F2F7FF] border border-blue-100 p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#D61C1C] text-white flex items-center justify-center shrink-0">
                <Home className="w-5 h-5" strokeWidth={1.85} />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#061A5C]">
                  Home Service Available (T&amp;C Apply)
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  Need biometric NIN enrollment at home or at your corporate office? Contact our Ikeja desk to schedule a mobile officer visit.
                </p>
                <button
                  type="button"
                  onClick={() => requestService('Home Service Request (T&C Apply)')}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D61C1C] hover:text-[#B91C1C] transition-colors cursor-pointer"
                >
                  <span>Request Home Service</span>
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
