import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (text: string, field: 'email' | 'phone' | 'draft') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  const buildDraftBody = () => {
    const lines = [
      name ? `From: ${name}` : '',
      senderEmail ? `Email: ${senderEmail}` : '',
      '',
      message,
    ].filter((line, idx) => line !== '' || idx === 2);
    return lines.join('\n').trim();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const finalSubject =
      subject.trim() ||
      (lang === 'fr'
        ? `Contact — ${name || 'Nouveau message'}`
        : `Inquiry — ${name || 'New message'}`);
    const body = buildDraftBody();
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      finalSubject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="border-t border-zinc-200/80 py-20 sm:py-24 lg:py-28 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading & Direct Contact Details */}
          <div className="lg:col-span-5">
            <SectionHeader
              title={UI_COPY.contact.title[lang]}
              subtitle={UI_COPY.contact.subtitle[lang]}
            />

            <dl className="mt-10 divide-y divide-zinc-200/90 border-t border-zinc-200/90 dark:divide-white/[0.08] dark:border-white/[0.08]">
              {/* Email */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">
                    {UI_COPY.contact.emailLabel[lang]}
                  </dt>
                  <dd className="mt-0.5 truncate text-sm font-medium text-zinc-950 dark:text-zinc-100">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="transition-colors hover:text-emerald-700 dark:hover:text-[#1ee0a8]"
                    >
                      {PROFILE.email}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.1] dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      {UI_COPY.contact.copied[lang]}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      {UI_COPY.contact.copy[lang]}
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">
                    {UI_COPY.contact.phoneLabel[lang]}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-zinc-950 dark:text-zinc-100">
                    <a
                      href={`tel:${PROFILE.phoneHref}`}
                      className="transition-colors hover:text-emerald-700 dark:hover:text-[#1ee0a8]"
                    >
                      {PROFILE.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneHref, 'phone')}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.1] dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      {UI_COPY.contact.copied[lang]}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      {UI_COPY.contact.copy[lang]}
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">
                    {UI_COPY.contact.linkedinLabel[lang]}
                  </dt>
                  <dd className="mt-0.5 truncate text-sm font-medium text-zinc-950 dark:text-zinc-100">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-emerald-700 dark:hover:text-[#1ee0a8]"
                    >
                      linkedin.com/in/achrafaouad7
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  </dd>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">GitHub</dt>
                  <dd className="mt-0.5 truncate text-sm font-medium text-zinc-950 dark:text-zinc-100">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-emerald-700 dark:hover:text-[#1ee0a8]"
                    >
                      github.com/achrafaouad
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  </dd>
                </div>
              </div>

              {/* Location */}
              <div className="py-4">
                <dt className="text-xs text-zinc-500 dark:text-zinc-400">
                  {UI_COPY.contact.locationLabel[lang]}
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-zinc-950 dark:text-zinc-100">
                  {PROFILE.location[lang]}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Clean Message Form */}
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleSubmit}
            className="rounded-xl border border-zinc-200/90 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-white/[0.08] dark:bg-[#121414]"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  {UI_COPY.contact.formName[lang]}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={UI_COPY.contact.formNamePlaceholder[lang]}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-[#0a0b0b] dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-[#1ee0a8]/60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  {UI_COPY.contact.formEmail[lang]}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder={UI_COPY.contact.formEmailPlaceholder[lang]}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-[#0a0b0b] dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-[#1ee0a8]/60"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                {UI_COPY.contact.formSubject[lang]}
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={UI_COPY.contact.formSubjectPlaceholder[lang]}
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 transition-colors focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-[#0b0c0e] dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-white/30"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                {UI_COPY.contact.formMessage[lang]}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={UI_COPY.contact.formMessagePlaceholder[lang]}
                className="mt-1.5 w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-[#0a0b0b] dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-[#1ee0a8]/60"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="inline-flex h-10 items-center rounded-lg border border-emerald-600/80 bg-emerald-600 px-5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 dark:border-[#1ee0a8] dark:bg-[#1ee0a8] dark:text-[#0a0b0b] dark:hover:bg-[#19c996]"
              >
                {UI_COPY.contact.sendButton[lang]}
              </motion.button>

              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    `To: ${PROFILE.email}\nSubject: ${subject || 'Inquiry'}\n\n${buildDraftBody()}`,
                    'draft',
                  )
                }
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-zinc-200 px-4 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.1] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
              >
                {copiedField === 'draft' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    {UI_COPY.contact.draftCopied[lang]}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {UI_COPY.contact.copyDraftButton[lang]}
                  </>
                )}
              </button>
            </div>

            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-500">
              {UI_COPY.contact.formNote[lang]}
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
