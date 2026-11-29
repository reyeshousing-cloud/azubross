import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ContactSection } from '../components/ContactSection';

export function ContactPage() {
  const location = useLocation();
  const preselectedService = location.state?.preselectedService || '';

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
            24-Hour Service Desk · Ikeja, Mainland Lagos
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white max-w-3xl">
            Contact Azubross Computers Ltd
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Head Office: Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja · Branch Office: No 22B Ibadiaran Street, Onigbongbo, Ikeja, Lagos. Reach us for commercial printing, <strong className="font-bold text-white">Home Service Printing</strong> (we print and deliver to your doorsteps within Mainland, Lagos), 2-minute passport photos, or licensed NIN &amp; BVN services.
          </p>
        </div>
      </section>

      <ContactSection preselectedService={preselectedService} />
    </div>
  );
}
