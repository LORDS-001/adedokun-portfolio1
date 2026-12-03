import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CAPABILITIES,
  EXPERIENCES,
  PROFILE,
  type CapabilityId,
  type ExperienceCategory,
} from '../data/portfolioData';
import { filterExperience } from '../utils/portfolio';

interface ExperienceSectionProps {
  category: ExperienceCategory;
  onCategoryChange: (category: ExperienceCategory) => void;
  activeCapability: CapabilityId | null;
  onResetFilters: () => void;
}

const CATEGORIES: ExperienceCategory[] = ['All', 'Product Design', 'Research', 'Web3'];

export function ExperienceSection({
  category,
  onCategoryChange,
  activeCapability,
  onResetFilters,
}: ExperienceSectionProps) {
  const filtered = filterExperience(EXPERIENCES, category, activeCapability);
  const activeCapLabel = CAPABILITIES.find((c) => c.id === activeCapability)?.label;

  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Section Divider Strip */}
        <div className="flex items-center justify-between border-t border-white/10 pt-3 pb-8 text-xs text-[#8E9299]">
          <span className="tracking-wide">experience</span>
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
              Experience &amp; Research
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Product craft meets behavioral science
            </h2>
            {activeCapLabel && (
              <p className="mt-2 text-xs text-[#B0B5BD]">
                Showing roles matching{' '}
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

          {/* Interactive Filter Controls with sliding pill */}
          <div
            role="tablist"
            aria-label="Filter experience by discipline"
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
                      layoutId="exp-tab-pill"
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
              No experience entries match the current filter combination.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 px-4 py-2 text-xs font-semibold rounded-full bg-[#B8FF2C] text-[#0A0A0B] hover:bg-[#d1ff73] transition-colors cursor-pointer"
            >
              Show All Experience
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.38,
                    delay: Math.min(idx * 0.05, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="studio-card rounded-2xl p-6 sm:p-7 transition-colors hover:border-white/25"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#8E9299] mb-1.5">
                        <span className="font-medium text-[#B8FF2C]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.period}</span>
                        {item.location && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{item.location}</span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        {item.role}{' '}
                        <span className="font-normal text-[#8E9299]">—</span>{' '}
                        <span className="text-[#E2E4E9] font-semibold">{item.organization}</span>
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-mono font-medium text-white bg-white/[0.05] border border-white/10 px-3 py-1.5 rounded-lg tabular-nums">
                        {item.impactMetric}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-[#B0B5BD] leading-relaxed">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B8FF2C]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {item.links && item.links.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-4">
                      {item.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target={link.href.startsWith('http') ? '_blank' : undefined}
                          rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                          className="inline-flex items-center gap-1 text-xs font-medium text-white hover:text-[#B8FF2C] transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
