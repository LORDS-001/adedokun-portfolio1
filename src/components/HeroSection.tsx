import { ArrowDownLeft, ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { BoundingBox } from './BoundingBox';

function FingerprintEmblem() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex items-center justify-center align-baseline mx-[0.02em] h-[0.68em] w-[0.68em] rounded-full bg-white text-[#0A0A0B] shadow-[0_0_32px_rgba(255,255,255,0.65)] translate-y-[0.04em]"
    >
      {/* Subtle biometric pulse ring */}
      <motion.span
        animate={{ scale: [1, 1.24, 1], opacity: [0.45, 0, 0.45] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 rounded-full border border-white/70"
      />
      <svg viewBox="0 0 64 64" className="relative h-[74%] w-[74%]" fill="none">
        <path
          d="M32 10C20.5 10 12 18.5 12 30C12 36 13.5 41.5 16.5 46"
          stroke="#0A0A0B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M48 44C50.5 39.8 52 35 52 30C52 18.5 43.5 10 32 10"
          stroke="#0A0A0B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M17.5 29.5C17.5 21.5 24 15.5 32 15.5C40 15.5 46.5 21.5 46.5 29.5C46.5 36.5 44 42.5 40 48.5"
          stroke="#0A0A0B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M23 30C23 24.8 27 21 32 21C37 21 41 24.8 41 30C41 37.5 37.5 45.5 32.5 52"
          stroke="#0A0A0B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M28.5 30.5C28.5 28.2 30 26.5 32 26.5C34 26.5 35.5 28.2 35.5 30.5C35.5 38 32 46 26.5 52"
          stroke="#0A0A0B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M22.5 36C22.5 41.5 20.5 46 18 49.5"
          stroke="#0A0A0B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M32 32C31.5 38.5 29 45 24 51"
          stroke="#0A0A0B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

interface HeroSectionProps {
  onExplore: () => void;
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  return (
    <section id="top" className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 overflow-hidden">
      {/* Breathing top ambient studio spotlight */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.65, 1, 0.65], scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-24 w-72 rounded-full bg-white/25 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Minimalist corner window dots */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between mb-10 sm:mb-14"
        >
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full border border-white/30" />
            <span className="h-3 w-3 rounded-full bg-white" />
          </div>
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-white" />
            <span className="h-3 w-3 rounded-full border border-white/30" />
          </div>
        </motion.div>

        {/* Center Bounding Box Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl px-2 sm:px-0"
        >
          <BoundingBox
            borderClassName="border-white/30"
            showCursor={true}
            animateHandles={true}
            className="group px-5 py-10 sm:px-14 sm:py-14 md:px-16 md:py-16 bg-[#0D0E10]/55 transition-colors duration-300 hover:border-[#B8FF2C]/65"
          >
            <div className="relative mx-auto max-w-3xl">
              {/* Role descriptor above display lockup */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-base font-medium tracking-tight text-white mb-3 sm:mb-4 pl-0.5"
              >
                <span className="font-semibold text-white">Product Designer</span>{' '}
                <span className="text-[#8E9299] font-normal">|</span>{' '}
                <span className="italic font-light text-[#B0B5BD]">UI/UX Designer</span>
              </motion.p>

              {/* Sculpturally Designed Display Wordmark: Adedokun Daniel */}
              <h1
                aria-label="Adedokun Daniel"
                className="relative font-display font-extrabold tracking-[-0.035em] select-none"
              >
                {/* Line 1: Aded[o]kun with frosted dark studio bar & glowing biometric fingerprint 'o' */}
                <motion.span
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[clamp(2.55rem,9.2vw,6.15rem)] leading-[0.94] text-white whitespace-nowrap"
                >
                  <span className="relative inline-block">
                    Aded
                    {/* Frosted dark glass capsule bar across lower third of "Aded" */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-[0.06em] -left-[0.06em] h-[0.33em] w-[2.38em] rounded-full bg-gradient-to-b from-[#08080A]/92 via-[#0F1013]/88 to-[#1A1C22]/70 border border-white/[0.08] shadow-[inset_0_2px_6px_rgba(0,0,0,0.9),0_8px_20px_rgba(0,0,0,0.75)] backdrop-blur-[1px] transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                  <FingerprintEmblem />
                  <span>kun</span>
                </motion.span>

                {/* Line 2: Daniel with metallic studio gradient, acid-lime 'i' anchor dot, & inline 2026 badge */}
                <motion.span
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-1 sm:mt-2 flex flex-wrap items-center justify-between gap-4"
                >
                  <span className="relative inline-flex items-baseline text-[clamp(2.55rem,9.2vw,6.15rem)] leading-[0.94] whitespace-nowrap">
                    <span className="bg-gradient-to-b from-white via-[#F1F3F6] to-[#8C919B] bg-clip-text text-transparent">
                      Dan
                    </span>
                    {/* Custom designed 'i' with glowing acid-lime square anchor tittle */}
                    <span className="relative inline-block bg-gradient-to-b from-white via-[#F1F3F6] to-[#8C919B] bg-clip-text text-transparent">
                      ı
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.25, 1] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute left-1/2 -translate-x-1/2 top-[0.09em] h-[0.14em] w-[0.14em] bg-[#B8FF2C] shadow-[0_0_14px_rgba(184,255,44,0.85)]"
                      />
                    </span>
                    <span className="bg-gradient-to-b from-white via-[#F1F3F6] to-[#8C919B] bg-clip-text text-transparent">
                      el
                    </span>
                  </span>

                  {/* Studio arrow + 2026 pill aligned cleanly beside Daniel */}
                  <span className="inline-flex items-center gap-2.5 self-end pb-1 sm:pb-2">
                    <button
                      type="button"
                      onClick={onExplore}
                      aria-label="Scroll to portfolio overview"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/80 hover:border-[#B8FF2C] hover:text-[#B8FF2C] hover:scale-105 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8FF2C]"
                    >
                      <ArrowDownLeft className="h-4 w-4" />
                    </button>
                    <a
                      href="#about"
                      className="inline-flex items-center rounded-full border border-white/25 px-5 py-1.5 text-xs sm:text-sm italic font-medium text-white/90 hover:border-[#B8FF2C] hover:text-[#B8FF2C] transition-colors tabular-nums"
                    >
                      {PROFILE.year}
                    </a>
                  </span>
                </motion.span>
              </h1>
            </div>
          </BoundingBox>
        </motion.div>

        {/* Animated scroll/explore prompt below bounding box */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12 flex flex-col items-center gap-3 text-center"
        >
          <motion.button
            type="button"
            onClick={onExplore}
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="group inline-flex items-center gap-2.5 px-4 py-2 text-sm sm:text-base font-medium text-[#B0B5BD] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8FF2C] rounded-full"
          >
            <ArrowDownRight className="h-4 w-4 text-[#8E9299] group-hover:text-[#B8FF2C] transition-colors" />
            <span>Click the cover &amp; scroll down</span>
            <ArrowDownLeft className="h-4 w-4 text-[#8E9299] group-hover:text-[#B8FF2C] transition-colors" />
          </motion.button>
          <p className="text-xs text-[#8E9299] tracking-wide">
            {PROFILE.location}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
