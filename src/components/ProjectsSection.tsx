import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CAPABILITIES,
  PROFILE,
  PROJECTS,
  type CapabilityId,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolio';

interface ProjectsSectionProps {
  category: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  activeCapability: CapabilityId | null;
  onSelectProject: (project: ProjectItem) => void;
  onResetFilters: () => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Product & UI/UX', 'Hackathons', 'Web3'];

export function ProjectsSection({
  category,
  onCategoryChange,
  activeCapability,
  onSelectProject,
  onResetFilters,
}: ProjectsSectionProps) {
  const filtered = filterProjects(PROJECTS, category, activeCapability);
  const activeCapLabel = CAPABILITIES.find((c) => c.id === activeCapability)?.label;

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Section Divider Strip */}
        <div className="flex items-center justify-between border-t border-white/10 pt-3 pb-8 text-xs text-[#8E9299]">
          <span className="tracking-wide">works</span>
          <span className="h-px flex-1 mx-6 bg-white/[0.06]" aria-hidden="true" />
          <span className="tabular-nums">{PROFILE.year}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8FF2C] mb-2">
              Selected Projects &amp; Hackathons
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Shipped interfaces &amp; rapid builds
            </h2>
            {activeCapLabel && (
              <p className="mt-2 text-xs text-[#B0B5BD]">
                Filtered by capability:{' '}
                <span className="text-[#B8FF2C] font-medium">{activeCapLabel}</span>{' '}
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="ml-2 underline hover:text-white cursor-pointer"
                >
                  Reset
                </button>
              </p>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by type"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#141518] border border-white/[0.08] self-start"
          >
            {CATEGORIES.map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(tab)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8FF2C] ${
                    active ? 'text-[#0A0A0B] font-semibold' : 'text-[#8E9299] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#B8FF2C]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {filtered.length === 0 ? (
          <div className="studio-card rounded-2xl p-8 text-center">
            <p className="text-sm text-[#B0B5BD]">
              No projects match the active filter combination.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 px-4 py-2 text-xs font-semibold rounded-full bg-[#B8FF2C] text-[#0A0A0B] hover:bg-[#d1ff73] transition-colors cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, index) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(index * 0.06, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className={`group relative studio-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#B8FF2C]/55 ${
                    index === 0 && filtered.length % 2 === 1 ? 'md:col-span-2' : ''
                  }`}
                >
                  {/* Hover bounding-box corner handles */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-1 -left-1 h-2 w-2 bg-[#B8FF2C] scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-1 -right-1 h-2 w-2 bg-[#B8FF2C] scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 bg-[#B8FF2C] scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 -right-1 h-2 w-2 bg-[#B8FF2C] scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200"
                  />

                  <div>
                    {/* Quiet 1-line unboxed metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8E9299] mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[#B8FF2C] font-medium">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.date}</span>
                      </div>
                      {project.badge && (
                        <span className="font-mono text-[11px] font-medium text-white">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#B8FF2C] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#8E9299] mt-0.5">{project.subtitle}</p>

                    <p className="mt-4 text-sm text-[#B0B5BD] leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Mini studio schematic preview with clean hairline dividers (no nested cards) */}
                    <div className="mt-5 rounded-xl border border-dashed border-white/15 bg-[#0A0A0B]/60 p-4 transition-colors group-hover:border-[#B8FF2C]/35">
                      <div className="flex items-center justify-between text-[11px] text-[#8E9299] mb-3">
                        <span>{project.wireframePreview.canvasLabel}</span>
                        <span className="font-mono text-[#B8FF2C]">
                          {project.wireframePreview.flows.length} stages
                        </span>
                      </div>
                      <div className="grid grid-cols-3 divide-x divide-white/10 pt-1">
                        {project.wireframePreview.metrics.map((m, mIdx) => (
                          <div
                            key={m.label}
                            className={mIdx === 0 ? 'pr-3' : mIdx === 1 ? 'px-3' : 'pl-3'}
                          >
                            <div className="font-display text-sm sm:text-base font-bold text-white tabular-nums whitespace-nowrap truncate">
                              {m.value}
                            </div>
                            <div className="text-[11px] text-[#8E9299] truncate">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
                    <div className="text-xs text-[#8E9299]">
                      {project.tools.join(' · ')}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect ${project.title} case study`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.07] hover:bg-[#B8FF2C] text-white hover:text-[#0A0A0B] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8FF2C]"
                    >
                      <span>Inspect Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
