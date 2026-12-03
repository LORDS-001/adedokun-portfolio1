import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectItem } from '../data/portfolioData';
import { BoundingBox } from './BoundingBox';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-[#121317] p-6 sm:p-8 shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-[#8E9299] mb-1">
              <span className="text-[#B8FF2C] font-medium">{project.category}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="tabular-nums">{project.date}</span>
              {project.badge && (
                <>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span className="text-white font-medium">{project.badge}</span>
                </>
              )}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white"
            >
              {project.title}
            </h3>
            <p className="text-sm text-[#B0B5BD] mt-0.5">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#B0B5BD] hover:text-white hover:border-[#B8FF2C] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8FF2C]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#E2E4E9]">
          {project.summary}
        </p>

        {/* Interactive Wireframe Flow Frame */}
        <BoundingBox
          borderClassName="border-[#B8FF2C]/50"
          className="mt-6 rounded-xl bg-[#0A0A0B] p-4 sm:p-5"
        >
          <div className="flex items-center justify-between text-xs text-[#8E9299] mb-3">
            <span className="font-medium text-white">{project.wireframePreview.canvasLabel}</span>
            <span className="font-mono text-[#B8FF2C]">Flow Architecture</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {project.wireframePreview.flows.map((step, i) => (
              <div
                key={step}
                className="rounded-lg border border-white/10 bg-[#141518] px-3 py-2.5"
              >
                <span className="block font-mono text-[10px] text-[#B8FF2C] tabular-nums">
                  0{i + 1}
                </span>
                <span className="mt-0.5 block text-xs font-medium text-white">
                  {step}
                </span>
              </div>
            ))}
          </div>
        </BoundingBox>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8FF2C] mb-2.5">
              Key Deliverables
            </h4>
            <ul className="space-y-2 text-xs sm:text-[13px] text-[#B0B5BD]">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#B8FF2C]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8FF2C] mb-2.5">
              Outcome &amp; Impact
            </h4>
            <p className="text-xs sm:text-[13px] text-[#E2E4E9] leading-relaxed">
              {project.impact}
            </p>
            <div className="mt-4">
              <h5 className="text-[11px] font-medium text-[#8E9299] mb-1">Stack &amp; Methods</h5>
              <p className="text-xs text-[#B0B5BD]">{project.tools.join(' · ')}</p>
            </div>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B8FF2C] text-[#0A0A0B] text-xs font-semibold hover:bg-[#d1ff73] transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full border border-white/15 text-xs font-medium text-[#B0B5BD] hover:text-white transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
