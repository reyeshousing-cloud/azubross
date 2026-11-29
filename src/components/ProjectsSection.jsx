import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const CATEGORIES = ['All', 'Computer & IT', 'Printing & Passport', 'NIN & BVN'];

function ServiceHubBlueprintVisual() {
  return (
    <div className="w-full h-full bg-[#041242] text-blue-100 p-6 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between text-xs font-mono text-blue-300">
        <span>SHOP A400 · MAMMY MARKET</span>
        <span className="text-red-400 tabular-nums">24-HOUR SERVICE DESK</span>
      </div>

      <svg
        viewBox="0 0 360 190"
        className="w-full h-auto my-2"
        aria-hidden="true"
      >
        <defs>
          <pattern id="hubGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(147,197,253,0.08)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="360" height="190" fill="url(#hubGrid)" rx="6" />

        <path
          d="M90 44 L180 78 M270 44 L180 78 M180 98 L180 124 M180 124 L75 148 M180 124 L180 148 M180 124 L285 148"
          stroke="#EF4444"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          fill="none"
          opacity="0.9"
        />

        <rect x="34" y="16" width="112" height="28" rx="5" fill="#061A5C" stroke="#3B82F6" strokeOpacity="0.45" />
        <text x="90" y="34" textAnchor="middle" fill="#EFF6FF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">NIMC NIN DESK</text>

        <rect x="214" y="16" width="112" height="28" rx="5" fill="#061A5C" stroke="#3B82F6" strokeOpacity="0.45" />
        <text x="270" y="34" textAnchor="middle" fill="#EFF6FF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">BVN BIOMETRICS</text>

        <rect x="105" y="70" width="150" height="30" rx="5" fill="#0D2C92" stroke="#EF4444" strokeWidth="1.4" />
        <text x="180" y="89" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">AZUBROSS SERVICE HUB</text>

        <rect x="20" y="148" width="110" height="28" rx="5" fill="#061A5C" stroke="#3B82F6" strokeOpacity="0.45" />
        <text x="75" y="166" textAnchor="middle" fill="#BFDBFE" fontSize="9" fontFamily="JetBrains Mono, monospace">VISA · MC · VERVE</text>

        <rect x="138" y="148" width="84" height="28" rx="5" fill="#061A5C" stroke="#3B82F6" strokeOpacity="0.45" />
        <text x="180" y="166" textAnchor="middle" fill="#BFDBFE" fontSize="9" fontFamily="JetBrains Mono, monospace">2-MIN PHOTO</text>

        <rect x="230" y="148" width="110" height="28" rx="5" fill="#061A5C" stroke="#3B82F6" strokeOpacity="0.45" />
        <text x="285" y="166" textAnchor="middle" fill="#BFDBFE" fontSize="9" fontFamily="JetBrains Mono, monospace">DAILY SAVINGS</text>
      </svg>

      <div className="flex items-center justify-between text-xs text-blue-300">
        <span>TA Lagbaja Cantonment, Ikeja</span>
        <span className="font-mono tabular-nums text-white">Home Service (T&amp;C Apply)</span>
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
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D61C1C] mb-3">
              OUR WORK
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#061A5C]">
              Service Showcase Across Every Division
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              From laptop repairs and genuine spare parts to licensed NIN/BVN enrollment, commercial printing, and 24-hour POS services.
            </p>
          </Reveal>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2F7FF] border border-blue-100 rounded-lg self-start lg:self-auto"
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
                      ? 'bg-[#061A5C] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#061A5C]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 70}>
              <article className="interactive-card group h-full rounded-xl bg-white border border-blue-100 hover:border-blue-400/70 overflow-hidden flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2F7FF] border-b border-blue-100">
                  {project.visualType === 'service-blueprint' ? (
                    <ServiceHubBlueprintVisual />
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
                      <span className="text-[#D61C1C] font-semibold">{project.scope}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-[#061A5C] tracking-tight">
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
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#061A5C] hover:text-[#D61C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61C1C] rounded"
                    >
                      <span>View Brief</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D61C1C]" />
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
