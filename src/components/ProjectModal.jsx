import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

export function ProjectModal({ project, onClose, onInquireSimilar }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050B1E]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {project.image && (
          <div className="aspect-[16/9] w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
            <SafeImage
              src={project.image}
              alt={project.imageAlt}
              className="w-full h-full object-cover"
              fallbackTitle={project.title}
            />
          </div>
        )}

        <div className="p-6 sm:p-7 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="text-[#C81E1E] font-semibold">{project.scope}</span>
                <span aria-hidden="true">·</span>
                <span>{project.location}</span>
              </div>
              <h3 id="project-modal-title" className="mt-1.5 font-display text-xl font-semibold text-[#050B1E]">
                {project.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project brief"
              className="w-9 h-9 rounded-lg text-slate-500 hover:text-[#050B1E] hover:bg-slate-100 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {project.summary}
          </p>

          <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Outcome
            </p>
            <p className="mt-1 text-sm font-medium text-[#050B1E]">
              {project.outcome}
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onInquireSimilar(project.scope)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#C81E1E] hover:bg-[#A81818] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Request Similar Setup</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
