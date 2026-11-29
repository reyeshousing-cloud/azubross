import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function CtaBanner() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Azubross Computers Ltd, I would like to place a printing order, book Home Service Printing in Mainland Lagos, or schedule NIN/BVN enrollment.'
  )}`;

  return (
    <section className="bg-[#050B1E] bg-architectural-grid text-white py-16 md:py-20 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-red-400 tracking-wider uppercase mb-2">
              24-Hour Print &amp; ID Desk · Mainland, Lagos Delivery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white">
              Need Printing or Licensed NIN/BVN Services?
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
              Order <strong className="font-bold text-white">Home Service Printing</strong>—we print
              and deliver to your doorsteps within Mainland, Lagos, or visit Shop A400, Ikeja for
              2-minute passports and NIN/BVN enrollment.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/12 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="w-4 h-4 text-red-400" />
              <span>Chat With Us on WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
