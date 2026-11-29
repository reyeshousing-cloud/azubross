import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const CATEGORIES = ['All', 'Printing Press', 'Passport & ID', 'Home Service Printing', 'NIN & BVN'];

function IdentityBlueprintVisual() {
  return (
    <div className="w-full h-full bg-[#050B1E] bg-architectural-grid text-slate-200 p-6 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <span>SHOP A400 · MAMMY MARKET</span>
        <span className="text-red-400 tabular-nums">LICENSED AGENT</span>
      </div>

      <svg
        viewBox="0 0 360 190"
        className="w-full h-auto my-2"
        aria-hidden="true"
      >
        <path
          d="M90 44 L180 78 M270 44 L180 78 M180 98 L180 124 M180 124 L75 148 M180 124 L180 148 M180 124 L285 148"
          stroke="#EF4444"
          strokeWidth="1.4"
          strokeDasharray="3 3"
          fill="none"
          opacity="0.85"
        />

        <rect x="34" y="16" width="112" height="28" rx="6" fill="#0A1B4D" stroke="#334155" />
        <text x="90" y="34" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">NIMC NIN DESK</text>

        <rect x="214" y="16" width="112" height="28" rx="6" fill="#0A1B4D" stroke="#334155" />
        <text x="270" y="34" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">BVN BIOMETRICS</text>

        <rect x="105" y="70" width="150" height="30" rx="6" fill="#102566" stroke="#EF4444" strokeWidth="1.2" />
        <text x="180" y="89" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">AZUBROSS IDENTITY HUB</text>

        <rect x="20" y="148" width="110" height="28" rx="6" fill="#0A1B4D" stroke="#334155" />
        <text x="75" y="166" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono, monospace">NAME &amp; DOB FIX</text>

        <rect x="138" y="148" width="84" height="28" rx="6" fill="#0A1B4D" stroke="#334155" />
        <text x="180" y="166" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono, monospace">PHONE &amp; SEX</text>

        <rect x="230" y="148" width="110" height="28" rx="6" fill="#0A1B4D" stroke="#334155" />
        <text x="285" y="166" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono, monospace">HOME SERVICE</text>
      </svg>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>TA Lagbaja Cantonment, Ikeja</span>
        <span className="font-mono tabular-nums text-slate-200">Home Service (T&amp;C Apply)</span>
      </div>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? SITE_CONFIG.projects
      : SITE_CONFIG.projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C81E1E] mb-3">
              OUR WORK
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#050B1E]">
              Printing &amp; Identity Showcase Across Mainland Lagos
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              From commercial printing, 2-minute passport photos, and licensed NIN/BVN enrollment to{' '}
              <strong className="font-bold text-[#050B1E]">Home Service Printing</strong> delivered
              straight to your doorsteps within Mainland, Lagos.
            </p>
          </Reveal>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#050B1E] shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-[#050B1E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 60}>
              <article className="interactive-card group h-full rounded-xl bg-white border border-slate-200 hover:border-slate-300 overflow-hidden flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200/80">
                  {project.visualType === 'identity-blueprint' ? (
                    <IdentityBlueprintVisual />
                  ) : (
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      fallbackTitle={project.title}
                    />
                  )}
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="text-[#C81E1E] font-semibold">{project.scope}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-[#050B1E] tracking-tight">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-500 truncate">
                      {project.outcome}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#050B1E] hover:text-[#C81E1E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E] rounded"
                    >
                      <span>View Brief</span>
                      <ArrowUpRight className="w-4 h-4 text-[#C81E1E]" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
