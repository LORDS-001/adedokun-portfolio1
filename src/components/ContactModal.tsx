import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { validateContactForm, type ContactFormErrors } from '../utils/portfolio';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const SCOPES = [
  'Product & UI/UX Design',
  'Design System Architecture',
  'UX Research & Persuasive Computing',
  'Web3 / Landing Page Sprint',
];

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(SCOPES[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm({ name, email, scope, message });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={handleResetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#121317] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8FF2C]">
              Direct Inquiry
            </p>
            <h3 id="contact-modal-title" className="font-display text-2xl font-bold text-white mt-1">
              Message Daniel Adedokun
            </h3>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close contact form"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#B0B5BD] hover:text-white hover:border-[#B8FF2C] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="rounded-xl border border-[#B8FF2C]/40 bg-[#0A0A0B] p-6 text-center">
            <CheckCircle2 className="h-9 w-9 text-[#B8FF2C] mx-auto mb-3" />
            <h4 className="font-display text-lg font-bold text-white">
              Inquiry prepared for Daniel
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-[#B0B5BD] leading-relaxed">
              Thank you, <span className="text-white font-medium">{name}</span>. Your message regarding{' '}
              <span className="text-[#B8FF2C]">{scope}</span> is ready—you can also send directly via your mail client below.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                  `[Portfolio Inquiry] ${scope} — ${name}`
                )}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`}
                className="px-4 py-2 rounded-full bg-[#B8FF2C] text-[#0A0A0B] text-xs font-semibold hover:bg-[#d1ff73] transition-colors"
              >
                Open in Mail App
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-4 py-2 rounded-full border border-white/15 text-xs font-medium text-white hover:border-white/40 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[#E2E4E9] mb-1.5">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full rounded-xl border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-white placeholder:text-[#666A73] focus:border-[#B8FF2C] focus:outline-none"
              />
              {errors.name && (
                <p role="alert" className="mt-1 text-xs text-rose-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[#E2E4E9] mb-1.5">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                className="w-full rounded-xl border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-white placeholder:text-[#666A73] focus:border-[#B8FF2C] focus:outline-none"
              />
              {errors.email && (
                <p role="alert" className="mt-1 text-xs text-rose-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-scope" className="block text-xs font-medium text-[#E2E4E9] mb-1.5">
                Project or Role Focus
              </label>
              <select
                id="contact-scope"
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-white focus:border-[#B8FF2C] focus:outline-none"
              >
                {SCOPES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-[#E2E4E9] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your product, timeline, or design role..."
                className="w-full rounded-xl border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-white placeholder:text-[#666A73] focus:border-[#B8FF2C] focus:outline-none resize-none"
              />
              {errors.message && (
                <p role="alert" className="mt-1 text-xs text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-4 py-2 rounded-full border border-white/15 text-xs font-medium text-[#B0B5BD] hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#B8FF2C] text-[#0A0A0B] text-xs font-semibold hover:bg-[#d1ff73] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Send Inquiry
              </button>
            </div>
          </form>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
