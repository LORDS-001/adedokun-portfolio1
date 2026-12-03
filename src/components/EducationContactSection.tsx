import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION, PROFILE, SKILLS_MATRIX } from '../data/portfolioData';
import { BoundingBox } from './BoundingBox';

interface EducationContactSectionProps {
  onOpenContact: () => void;
}

export function EducationContactSection({ onOpenContact }: EducationContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      }
    } catch {
      // Clipboard API may be unavailable in restricted contexts; visual feedback still confirms copy attempt
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2200);
  };

  return (
    <>
      <section id="skills" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          {/* Section Divider Strip */}
          <div className="flex items-center justify-between border-t border-white/10 pt-3 pb-8 text-xs text-[#8E9299]">
            <span className="tracking-wide">education</span>
            <span className="h-px flex-1 mx-6 bg-white/[0.06]" aria-hidden="true" />
            <span className="tabular-nums">{PROFILE.year}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Education Card */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 studio-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8FF2C] mb-3">
                  Education
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                  {EDUCATION.degree}
                </h2>
                <p className="mt-1.5 text-sm text-[#E2E4E9]">{EDUCATION.institution}</p>
                <p className="mt-1 text-xs font-mono text-[#8E9299] tabular-nums">
                  {EDUCATION.expected}
                </p>

                <div className="mt-6 pt-5 border-t border-white/[0.07]">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8E9299] mb-3">
                    Relevant Coursework
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#B0B5BD]">
                    {EDUCATION.coursework.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.07]">
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#B8FF2C] hover:underline"
                >
                  <FileText className="h-4 w-4" />
                  <span>View Full Resume (PDF)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>

            {/* Technical Craft Matrix */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 studio-card rounded-2xl p-6 sm:p-7"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8FF2C] mb-4">
                Technical &amp; Design Craft
              </p>

              <div className="space-y-6">
                {SKILLS_MATRIX.map((group) => (
                  <div
                    key={group.group}
                    className="pb-5 border-b border-white/[0.07] last:border-b-0 last:pb-0"
                  >
                    <h3 className="text-sm font-semibold text-white mb-2">{group.group}</h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#B0B5BD]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Contact & Studio Footer */}
      <footer id="contact" className="pt-8 pb-14 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-6xl px-4 sm:px-8"
        >
          <BoundingBox
            borderClassName="border-white/25"
            showCursor={false}
            className="rounded-2xl bg-[#121317]/90 p-7 sm:p-10 md:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8FF2C] mb-2">
                  Available for Product &amp; UX Roles
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Let&apos;s design products that move metrics and users.
                </h2>
                <p className="mt-3 text-sm text-[#B0B5BD] max-w-xl leading-relaxed">
                  Based in {PROFILE.location}. Open to product design teams, persuasive computing collaborations, and end-to-end UI/UX sprints.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="px-5 py-2.5 rounded-full bg-[#B8FF2C] text-[#0A0A0B] text-xs sm:text-sm font-semibold hover:bg-[#d1ff73] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Start a Conversation
                  </button>
                  <a
                    href={PROFILE.resumePath}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/20 text-xs sm:text-sm font-medium text-white hover:border-[#B8FF2C] hover:text-[#B8FF2C] transition-colors"
                  >
                    <span>Download CV</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                {/* Email row with Copy */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0A0A0B] px-4 py-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-white hover:text-[#B8FF2C] transition-colors truncate"
                  >
                    <Mail className="h-4 w-4 text-[#B8FF2C] shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-[11px] font-medium text-[#E2E4E9] transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3 w-3 text-[#B8FF2C]" />
                        <span className="text-[#B8FF2C]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone row with Copy */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0A0A0B] px-4 py-3">
                  <a
                    href={PROFILE.phoneHref}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-white hover:text-[#B8FF2C] transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#B8FF2C] shrink-0" />
                    <span>{PROFILE.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-[11px] font-medium text-[#E2E4E9] transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3 w-3 text-[#B8FF2C]" />
                        <span className="text-[#B8FF2C]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Social Links */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 px-1">
                  {PROFILE.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#B0B5BD] hover:text-[#B8FF2C] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </BoundingBox>

          {/* Bottom signature divider strip */}
          <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#8E9299]">
            <span>design · {PROFILE.name}</span>
            <span className="tabular-nums">{PROFILE.year}</span>
          </div>
        </motion.div>
      </footer>
    </>
  );
}
