import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Check, ArrowRight, ExternalLink } from 'lucide-react';

export function ServiceModal({ service, onClose, onRequestServiceQuote }) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050B1E]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#050B1E] text-white flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-red-400">{service.turnaround}</p>
            <h3 id="service-modal-title" className="mt-1 font-display text-xl font-semibold">
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-6">
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {service.overview}
          </p>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Included Scope
            </h4>
            <ul className="space-y-2.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" strokeWidth={2.4} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {service.path ? (
              <Link
                to={service.path}
                onClick={onClose}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-[#050B1E] hover:bg-slate-50 transition-colors"
              >
                <span>Open Full Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <span />
            )}

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onRequestServiceQuote(service.title)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
