import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { FeaturedWorkItem } from '../data/portfolioData';

interface LightboxModalProps {
  item: FeaturedWorkItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInspectCaseStudy?: (projectId: string) => void;
}

export function LightboxModal({
  item,
  onClose,
  onPrev,
  onNext,
  onInspectCaseStudy,
}: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#121317] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top close & navigation bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="text-xs text-[#8E9299] truncate">
                <span className="text-[#B8FF2C] font-medium">{item.client}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{item.discipline}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span className="tabular-nums">{item.year}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous featured work"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#B0B5BD] hover:border-[#B8FF2C] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next featured work"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#B0B5BD] hover:border-[#B8FF2C] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close image lightbox"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white hover:border-[#B8FF2C] hover:bg-[#B8FF2C] hover:text-[#0A0A0B] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* High-Resolution Image Frame */}
            <div className="bg-[#0A0A0B] flex items-center justify-center max-h-[64vh] overflow-hidden">
              <img
                src={item.imagePath}
                alt={item.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[64vh] object-contain"
              />
            </div>

            {/* Footer Credits & Case Study Jump */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 p-5 sm:px-6">
              <div>
                <h3 id="lightbox-title" className="font-display text-lg sm:text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#B0B5BD]">{item.caption}</p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {item.projectId && onInspectCaseStudy && (
                  <button
                    type="button"
                    onClick={() => onInspectCaseStudy(item.projectId!)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B8FF2C] text-[#0A0A0B] text-xs font-semibold hover:bg-[#d1ff73] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Open Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
