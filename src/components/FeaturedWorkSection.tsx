import { useState } from 'react';
import { Expand, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import {
  FEATURED_GALLERY,
  PROFILE,
  type FeaturedWorkItem,
} from '../data/portfolioData';

interface FeaturedWorkSectionProps {
  onOpenLightbox: (item: FeaturedWorkItem) => void;
}

function FeaturedMediaCard({
  item,
  index,
  onOpenLightbox,
}: {
  item: FeaturedWorkItem;
  index: number;
  onOpenLightbox: (item: FeaturedWorkItem) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.48,
        delay: Math.min(index * 0.08, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`${item.spanClass} group relative studio-card rounded-2xl overflow-hidden transition-colors hover:border-[#B8FF2C]/60`}
    >
      {/* Lime bounding-box corner handles on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-20 h-2.5 w-2.5 bg-[#B8FF2C] scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 z-20 h-2.5 w-2.5 bg-[#B8FF2C] scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-20 h-2.5 w-2.5 bg-[#B8FF2C] scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-20 h-2.5 w-2.5 bg-[#B8FF2C] scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200"
      />

      <button
        type="button"
        onClick={() => onOpenLightbox(item)}
        aria-label={`View full preview of ${item.title}`}
        className="flex h-full w-full flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8FF2C]"
      >
        {/* Unobstructed Showcase Image Container with aligned row heights */}
        <div className="relative aspect-[4/3] md:aspect-auto md:h-[310px] lg:h-[340px] w-full overflow-hidden bg-[#121317]">
          {imgError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#181A1F] to-[#0A0A0B] p-6 text-center">
              <Layers className="h-8 w-8 text-[#B8FF2C]" aria-hidden="true" />
              <span className="font-display text-lg font-bold text-white">{item.title}</span>
              <span className="text-xs text-[#8E9299]">{item.discipline}</span>
            </div>
          ) : (
            <img
              src={item.imagePath}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          )}

          {/* Subtle bottom edge blend */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121317] to-transparent"
          />

          {/* Top-right expand affordance */}
          <span
            aria-hidden="true"
            className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0A0A0B]/75 text-white backdrop-blur-md transition-all group-hover:border-[#B8FF2C] group-hover:bg-[#B8FF2C] group-hover:text-[#0A0A0B]"
          >
            <Expand className="h-4 w-4" />
          </span>
        </div>

        {/* Clean editorial caption footer */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 bg-[#121317]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8E9299] mb-1.5">
              <span className="font-medium text-[#B8FF2C]">{item.discipline}</span>
              <span className="text-white font-mono">{item.outcome}</span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-[#B8FF2C] transition-colors">
              {item.title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#B0B5BD] leading-relaxed">
              {item.caption}
            </p>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export function FeaturedWorkSection({ onOpenLightbox }: FeaturedWorkSectionProps) {
  return (
    <section id="featured" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Section Divider Strip */}
        <div className="flex items-center justify-between border-t border-white/10 pt-3 pb-8 text-xs text-[#8E9299]">
          <span className="tracking-wide">featured</span>
          <span className="h-px flex-1 mx-6 bg-white/[0.06]" aria-hidden="true" />
          <span className="tabular-nums">{PROFILE.year}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8FF2C] mb-2">
              Featured Work Showcase
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Visual craft across web, mobile &amp; Web3
            </h2>
          </div>
          <p className="text-xs text-[#8E9299] shrink-0">
            Select any preview to inspect full-screen
          </p>
        </motion.div>

        {/* Bento Visual Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {FEATURED_GALLERY.map((item, idx) => (
            <FeaturedMediaCard
              key={item.id}
              item={item}
              index={idx}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
