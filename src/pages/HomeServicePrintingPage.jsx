import { Link, useNavigate } from 'react-router-dom';
import { Truck, MapPin, MessageCircle, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { CtaBanner } from '../components/CtaBanner';

export function HomeServicePrintingPage() {
  const navigate = useNavigate();
  const { homeServicePrinting } = SITE_CONFIG.divisions;

  const requestService = () => {
    navigate('/contact', { state: { preselectedService: 'Home Service Printing (Mainland, Lagos Delivery)' } });
  };

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Azubross Computers Ltd, I would like to place a Home Service Printing order for doorstep delivery in Mainland, Lagos.'
  )}`;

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
            Mainland, Lagos Doorstep Delivery
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white max-w-3xl">
            <strong className="font-extrabold">Home Service Printing</strong>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Order from the comfort of your home or office—we print and deliver directly to your doorsteps within Mainland, Lagos.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={requestService}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Request <strong className="font-bold">Home Service Printing</strong></span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/12 text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-red-400" />
              <span>Send Print Files on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3-Step Home Service Printing Process */}
      <section className="bg-[#F8FAFC] py-16 md:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C81E1E] mb-3">
              HOW IT WORKS
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#050B1E]">
              How <strong className="font-bold">Home Service Printing</strong> Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {homeServicePrinting.steps.map((step, index) => (
              <article
                key={step.title}
                className="bg-white rounded-xl border border-slate-200 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-semibold text-[#C81E1E] tabular-nums">
                      0{index + 1}
                    </span>
                    <Truck className="w-5 h-5 text-[#0A1B4D]" strokeWidth={1.65} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#050B1E]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mainland Delivery Coverage Split */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src="/src/assets/images/azubross_mainland_delivery_1795964482580.jpg"
                alt="Azubross sealed commercial print packages ready for doorstep delivery in Mainland, Lagos"
                className="w-full h-full object-cover"
                fallbackTitle="Azubross Mainland Lagos Doorstep Print Delivery"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C81E1E]">
              MAINLAND LAGOS DELIVERY
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#050B1E]">
              We Print &amp; Deliver to Your Doorsteps Within Mainland, Lagos
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              From business flyers, flex banners, and wedding invitations to laminated plastic ID cards, receipt booklets, and calendars, our <strong className="font-bold text-[#050B1E]">Home Service Printing</strong> team brings finished prints straight to your home or office door.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {homeServicePrinting.areas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#050B1E]"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C81E1E] shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex items-center gap-2 text-sm text-slate-600">
              <Check className="w-4 h-4 text-[#C81E1E] shrink-0" />
              <span>All Mainland, Lagos neighbourhoods covered · Terms &amp; conditions apply</span>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
