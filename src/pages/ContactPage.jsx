import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ContactSection } from '../components/ContactSection';

export function ContactPage() {
  const location = useLocation();
  const preselectedService = location.state?.preselectedService || '';

  return (
    <div className="bg-white">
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
            24-HOUR SERVICE DESK · IKEJA, LAGOS
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Contact Azubross Computers Ltd
          </h1>
          <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
            Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja, Lagos. Reach us for computer services, spare parts, licensed NIN &amp; BVN enrollment, printing, passport photos, or POS support.
          </p>
        </div>
      </section>

      <ContactSection preselectedService={preselectedService} />
    </div>
  );
}
