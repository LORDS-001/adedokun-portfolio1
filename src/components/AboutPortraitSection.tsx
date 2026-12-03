import { ArrowDownLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CAPABILITIES,
  PROFILE,
  SOFTWARES,
  type CapabilityId,
} from '../data/portfolioData';
import { BoundingBox } from './BoundingBox';

interface AboutPortraitSectionProps {
  activeCapability: CapabilityId | null;
  onSelectCapability: (id: CapabilityId | null) => void;
}

function ToolBadgeIcon({ code, accent }: { code: string; accent: string }) {
  if (code === 'Fg') {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" fill="#F24E1E" />
        <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" fill="#FF7262" />
        <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" fill="#A259FF" />
        <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" />
        <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
      </svg>
    );
  }
  if (code === 'Fr') {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path d="M6 3h12v6h-6L6 3Z" fill="#FFFFFF" />
        <path d="M6 9h6l6 6H6V9Z" fill="#B0B5BD" />
        <path d="M6 15h6v6l-6-6Z" fill="#B8FF2C" />
      </svg>
    );
  }
  return (
    <span
      className="font-display text-sm font-bold tracking-tight"
      style={{ color: accent }}
      aria-hidden="true"
    >
      {code}
    </span>
  );
}

export function AboutPortraitSection({
  activeCapability,
  onSelectCapability,
}: AboutPortraitSectionProps) {
  const selectedCapObj = CAPABILITIES.find((c) => c.id === activeCapability);

  return (
    <section id="about" className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Sub-header strip matching reference: "design" on left, "2026" on right */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="flex items-center justify-between border-t border-white/10 pt-3 pb-6 text-xs text-[#8E9299]"
        >
          <span className="tracking-wide">design</span>
          <span className="h-px flex-1 mx-6 bg-white/[0.06]" aria-hidden="true" />
          <span className="tabular-nums">{PROFILE.year}</span>
        </motion.div>

        {/* Creator wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-wrap items-baseline justify-between gap-4"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {PROFILE.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#8E9299]">
            Behavioral Research · Persuasive Computing · Product UI/UX
          </p>
        </motion.div>

        {/* Main 2-column split: Left cards (About + 1-5 Capabilities) | Right Portrait + Softwares */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {/* ABOUT ME Card */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="studio-card rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8FF2C]">
                  About Me
                </h3>
                <span className="text-xs text-[#8E9299]">Lagos, NG · Remote</span>
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#E2E4E9]">
                Product designer blending{' '}
                <span className="font-semibold text-[#B8FF2C]">
                  behavioral research (persuasive computing and HCI)
                </span>{' '}
                with hands-on UI/UX design for web and mobile.{' '}
                <span className="font-semibold text-white">100+ Figma screens shipped</span>{' '}
                across mobile and web, with reusable design systems built across multiple products.
              </p>

              <ul className="mt-5 space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#B0B5BD]">
                {PROFILE.aboutHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#B8FF2C]"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.article>

            {/* NUMBERED CAPABILITIES Card (1-5) */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="studio-card rounded-2xl p-6 sm:p-7 flex-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8FF2C]">
                    Core Capabilities
                  </h3>
                  {activeCapability !== null ? (
                    <button
                      type="button"
                      onClick={() => onSelectCapability(null)}
                      className="text-xs font-medium text-[#B8FF2C] hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8FF2C] rounded"
                    >
                      Clear filter
                    </button>
                  ) : (
                    <span className="text-xs text-[#8E9299]">Select to filter work</span>
                  )}
                </div>

                {/* Single-line capability pills paired with oversized numerals 1–5 */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-5">
                  {CAPABILITIES.map((cap) => {
                    const isSelected = activeCapability === cap.id;
                    return (
                      <motion.button
                        key={cap.id}
                        type="button"
                        aria-pressed={isSelected}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        onClick={() => onSelectCapability(isSelected ? null : cap.id)}
                        className="group relative flex items-end text-left py-1 pr-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8FF2C] rounded-lg"
                      >
                        <span
                          className={`font-display text-5xl sm:text-[3.5rem] font-extrabold leading-[0.82] tabular-nums transition-colors ${
                            isSelected
                              ? 'text-[#B8FF2C]'
                              : 'text-white group-hover:text-white/90'
                          }`}
                        >
                          {cap.id}
                        </span>
                        <span
                          className={`-ml-2 mb-0.5 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold leading-none whitespace-nowrap shrink-0 transition-all ${
                            isSelected
                              ? 'bg-white text-[#0A0A0B] shadow-[0_0_16px_rgba(184,255,44,0.35)]'
                              : 'bg-[#B8FF2C] text-[#0A0A0B] group-hover:bg-[#d1ff73]'
                          }`}
                        >
                          {cap.label}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.07] min-h-[44px] flex items-center justify-between gap-4">
                <AnimatePresence mode="wait">
                  {selectedCapObj ? (
                    <motion.p
                      key={selectedCapObj.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="text-xs text-[#E2E4E9]"
                    >
                      <span className="font-semibold text-[#B8FF2C]">
                        0{selectedCapObj.id}. {selectedCapObj.label}:
                      </span>{' '}
                      {selectedCapObj.shortDesc}
                    </motion.p>
                  ) : (
                    <motion.p
                      key="default-cap-hint"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="text-xs text-[#8E9299]"
                    >
                      Click any capability numeral (1–5) to highlight matching roles &amp; case studies below.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          </div>

          {/* Right Column: Dramatic High-Contrast B&W Portrait in Lime Bounding Box + SOFTWARES */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center pt-10 lg:pt-6"
          >
            <div className="relative w-full max-w-[460px] mx-auto">
              {/* Angled "SOFTWARES" handwritten label floating cleanly above the right edge */}
              <motion.div
                initial={{ opacity: 0, rotate: -18, y: -6 }}
                whileInView={{ opacity: 1, rotate: -12, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="hidden sm:flex flex-col items-end absolute -top-8 right-2 z-30 pointer-events-none"
              >
                <span className="font-hand text-3xl font-bold tracking-wider text-[#B8FF2C] select-none">
                  SOFTWARES
                </span>
              </motion.div>

              {/* Lime Bounding Box framing the Monochrome Portrait */}
              <BoundingBox
                borderClassName="border-[#B8FF2C]/85"
                dashed={false}
                handleColor="lime"
                animateHandles={true}
                className="relative mx-auto w-[86%] sm:w-[82%] aspect-[4/5] bg-[#0A0A0B]"
              >
                {/* Studio portrait container with dramatic spotlight isolation */}
                <div className="relative h-full w-full overflow-hidden bg-[#0A0A0B]">
                  <img
                    src={PROFILE.portraitPath}
                    alt="Monochrome studio portrait of Daniel Adedokun, Product Designer"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[42%_30%] grayscale contrast-[1.48] brightness-[1.06] scale-[1.18] transition-transform duration-700 hover:scale-[1.22]"
                  />
                  {/* Tighter studio spotlight mask isolating subject from office background */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_54%_62%_at_44%_56%,transparent_26%,rgba(10,10,11,0.72)_58%,rgba(10,10,11,0.98)_86%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-[#0A0A0B]/75"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/70 via-transparent to-[#0A0A0B]/85"
                  />
                </div>

                {/* Vertical Software Badges Dock on Right Edge */}
                <div
                  aria-label="Design and prototyping software stack"
                  className="absolute top-12 -right-5 sm:-right-8 z-20 flex flex-col gap-2.5"
                >
                  {SOFTWARES.map((tool, idx) => (
                    <motion.div
                      key={tool.id}
                      title={`${tool.name} — ${tool.category}`}
                      initial={{ opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.18 + idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{ x: -4, scale: 1.06 }}
                      className="group relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-white/15 bg-[#121317]/95 shadow-lg backdrop-blur-md transition-colors hover:border-[#B8FF2C]/70"
                    >
                      <ToolBadgeIcon code={tool.shortCode} accent={tool.accentColor} />
                      <span className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-md border border-white/10 bg-[#121317] px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                        {tool.name}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Curved Lime Arrow with draw-in animation */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 48"
                  className="pointer-events-none absolute -right-4 bottom-24 z-20 hidden sm:block h-12 w-14 text-[#B8FF2C]"
                  fill="none"
                >
                  <motion.path
                    d="M52 6C50 26 32 38 10 38"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.path
                    d="M16 32L9 38L16 44"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.25, delay: 0.95 }}
                  />
                </svg>

                {/* Subtle bottom-left portrait caption */}
                <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5 bg-[#0A0A0B]/85 border border-white/10 px-2.5 py-1 rounded text-[11px] text-[#B0B5BD]">
                  <ArrowDownLeft className="h-3 w-3 text-[#B8FF2C]" />
                  <span>Daniel Adedokun · Studio Portrait</span>
                </div>
              </BoundingBox>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
