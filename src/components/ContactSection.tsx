import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Moon,
  Sun,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ThemeMode } from '../hooks/useTheme';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  prefillSubject: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onDownloadCv: () => void;
  onNotify: (message: string) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Minimalist stone-toned combined Contact + Footer layout matching the reference:
 * - Right side: bold "Would love to hear from you ↓." with hairline underline inputs & "Submit ↗"
 * - Left side: Quick Links, Extras (Download CV, Digital Solution, Theme), & direct contact shortcuts
 * - Bottom bar: Social row on left, copyright + circular up-arrow button on right
 */
export const ContactSection: React.FC<ContactSectionProps> = ({
  prefillSubject,
  theme,
  onToggleTheme,
  onDownloadCv,
  onNotify,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setForm((prev) => ({
        ...prev,
        subject: prefillSubject,
        message:
          prev.message ||
          `Hello ${PROFILE.name}, I would like to connect regarding "${prefillSubject}".`,
      }));
      setSubmittedData(null);
    }
  }, [prefillSubject]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedData({ ...form });
    onNotify('Message ready. Send it directly via WhatsApp or Email below.');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify('Email copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(PROFILE.email);
    }
  };

  const buildWhatsappUrl = (data?: FormState) => {
    const text = data
      ? `Hello ${PROFILE.name},\n\nName: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject || 'Inquiry'}\n\n${data.message}`
      : `Hello ${PROFILE.name}, I visited your portfolio and would like to connect.`;
    return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoUrl = (data?: FormState) => {
    const subject = data
      ? `${data.subject || 'Portfolio Inquiry'} — ${data.name}`
      : 'Portfolio Inquiry';
    const body = data
      ? `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
      : `Hello ${PROFILE.name},\n\n`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="bg-[#E6E4DF] dark:bg-[#111110] text-[#0E0E0E] dark:text-[#F4F3EF] pt-20 md:pt-28 pb-8 transition-colors duration-200"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-end">
          {/* Left Side: Quick Links, Extras & Direct Contact Info */}
          <Reveal className="lg:col-span-5 order-2 lg:order-1 space-y-12">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="w-10 h-10 border border-black/20 dark:border-white/20 flex items-center justify-center font-serif text-lg tracking-[0.08em]">
                  {PROFILE.shortMark}
                </span>
                <div>
                  <p className="font-serif text-2xl leading-none">{PROFILE.name}</p>
                  <p className="text-[12px] text-[#555550] dark:text-[#9E9D97] mt-1">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              {/* Direct contact shortcuts */}
              <div className="pt-2 space-y-2 text-[13.5px]">
                <div className="flex items-center gap-2">
                  <a
                    href={buildMailtoUrl()}
                    className="hover:opacity-65 transition-opacity underline underline-offset-4 decoration-black/25 dark:decoration-white/25"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p>
                  <a
                    href={`tel:+${PROFILE.whatsappNumber}`}
                    className="font-mono tabular-nums hover:opacity-65 transition-opacity underline underline-offset-4 decoration-black/25 dark:decoration-white/25"
                  >
                    {PROFILE.whatsappDisplay}
                  </a>
                  <span className="mx-2 opacity-40">—</span>
                  <a
                    href={buildWhatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:opacity-65 transition-opacity underline underline-offset-4 decoration-black/25 dark:decoration-white/25"
                  >
                    WhatsApp
                  </a>
                </p>
                <p className="pt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a
                    href={PROFILE.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-medium hover:opacity-65 transition-opacity underline underline-offset-4 decoration-black/25 dark:decoration-white/25"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                  <span className="mx-1 opacity-40">—</span>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-medium hover:opacity-65 transition-opacity underline underline-offset-4 decoration-black/25 dark:decoration-white/25"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </p>
              </div>
            </div>

            {/* Quick Links matching reference horizontal dash layout */}
            <div>
              <p className="text-[11px] font-mono tracking-[0.1em] text-[#555550] dark:text-[#9E9D97] mb-3">
                QUICK LINKS
              </p>
              <div className="flex flex-wrap items-center gap-y-2 gap-x-2.5 text-[12.5px] font-medium tracking-[0.04em]">
                {[
                  { label: 'HOME', href: '#home' },
                  { label: 'ABOUT', href: '#about' },
                  { label: 'SKILLS', href: '#skills' },
                  { label: 'WORK', href: '#work' },
                  { label: 'SERVICES', href: '#services' },
                  { label: 'GALLERY', href: '#gallery' },
                ].map((link, idx, arr) => (
                  <React.Fragment key={link.label}>
                    <a
                      href={link.href}
                      className="underline underline-offset-4 decoration-black/35 dark:decoration-white/35 hover:opacity-60 transition-opacity"
                    >
                      {link.label}
                    </a>
                    {idx < arr.length - 1 && (
                      <span aria-hidden="true" className="opacity-35">
                        —
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Extras matching reference */}
            <div>
              <p className="text-[11px] font-mono tracking-[0.1em] text-[#555550] dark:text-[#9E9D97] mb-3">
                EXTRAS
              </p>
              <div className="flex flex-wrap items-center gap-y-2 gap-x-2.5 text-[12.5px] font-medium tracking-[0.04em]">
                <button
                  type="button"
                  onClick={onDownloadCv}
                  className="underline underline-offset-4 decoration-black/35 dark:decoration-white/35 hover:opacity-60 transition-opacity cursor-pointer"
                >
                  RESUME / CV
                </button>
                <span aria-hidden="true" className="opacity-35">
                  —
                </span>
                <a
                  href={PROFILE.digitalSolutionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-black/35 dark:decoration-white/35 hover:opacity-60 transition-opacity"
                >
                  DIGITAL SOLUTION (AI)
                </a>
                <span aria-hidden="true" className="opacity-35">
                  —
                </span>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="inline-flex items-center gap-1 underline underline-offset-4 decoration-black/35 dark:decoration-white/35 hover:opacity-60 transition-opacity cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-3 h-3" /> LIGHT MODE
                    </>
                  ) : (
                    <>
                      <Moon className="w-3 h-3" /> DARK MODE
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right Side: Bold Heading + Minimalist Underline Contact Form */}
          <Reveal delayMs={70} className="lg:col-span-7 order-1 lg:order-2">
            <h2 className="text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] tracking-[-0.025em] font-semibold font-sans text-[#0E0E0E] dark:text-[#F4F3EF]">
              Would love to hear from you{' '}
              <ArrowDown className="inline-block w-7 h-7 sm:w-9 sm:h-9 align-baseline -mb-1" strokeWidth={2.2} />
              .
            </h2>

            {submittedData ? (
              <div className="mt-10 pt-8 border-t border-black/15 dark:border-white/15 space-y-6">
                <p className="text-xl font-medium">
                  Thank you, {submittedData.name}. Your message is ready to send.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildWhatsappUrl(submittedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#0E0E0E] text-[#F4F3EF] dark:bg-[#F4F3EF] dark:text-[#0E0E0E] text-[13px] font-medium hover:opacity-85 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={buildMailtoUrl(submittedData)}
                    className="inline-flex items-center gap-2 px-6 py-3 border border-black/25 dark:border-white/25 text-[13px] font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setForm({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-4 py-3 text-[13px] underline underline-offset-4 cursor-pointer opacity-75 hover:opacity-100"
                  >
                    New Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      aria-label="Name"
                      placeholder="Name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      className="w-full py-2.5 bg-transparent border-b border-black/25 dark:border-white/25 focus:border-[#0E0E0E] dark:focus:border-[#FFFFFF] text-[15px] placeholder:text-[#66665F] dark:placeholder:text-[#8E8D87] focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#991B1B] dark:text-[#FCA5A5]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      aria-label="Email"
                      placeholder="Email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      className="w-full py-2.5 bg-transparent border-b border-black/25 dark:border-white/25 focus:border-[#0E0E0E] dark:focus:border-[#FFFFFF] text-[15px] placeholder:text-[#66665F] dark:placeholder:text-[#8E8D87] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#991B1B] dark:text-[#FCA5A5]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <input
                    id="contact-subject"
                    type="text"
                    aria-label="Subject"
                    placeholder="Subject"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    className="w-full py-2.5 bg-transparent border-b border-black/25 dark:border-white/25 focus:border-[#0E0E0E] dark:focus:border-[#FFFFFF] text-[15px] placeholder:text-[#66665F] dark:placeholder:text-[#8E8D87] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <textarea
                    id="contact-message"
                    rows={5}
                    aria-label="Message"
                    placeholder="Message"
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    className="w-full py-2.5 bg-transparent border-b border-black/25 dark:border-white/25 focus:border-[#0E0E0E] dark:focus:border-[#FFFFFF] text-[15px] placeholder:text-[#66665F] dark:placeholder:text-[#8E8D87] focus:outline-none transition-colors resize-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-[12px] text-[#991B1B] dark:text-[#FCA5A5]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3 text-[clamp(1.65rem,2.6vw,2.1rem)] font-semibold tracking-[-0.02em] text-[#0E0E0E]/65 dark:text-[#F4F3EF]/75 hover:text-[#0E0E0E] dark:hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    <span>Submit</span>
                    <ArrowUpRight
                      className="w-6 h-6 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      strokeWidth={2}
                    />
                  </button>

                  <span className="hidden sm:inline text-[12px] text-[#5F5F59] dark:text-[#96958F]">
                    Replies via Email or WhatsApp
                  </span>
                </div>
              </form>
            )}
          </Reveal>
        </div>

        {/* Minimalist Bottom Footer Bar matching reference */}
        <footer className="mt-16 md:mt-20 pt-6 border-t border-black/15 dark:border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] font-medium tracking-[0.06em]">
            {[
              { label: 'FACEBOOK', href: PROFILE.socials.facebook },
              { label: 'LINKEDIN', href: PROFILE.socials.linkedin },
              { label: 'INSTAGRAM', href: PROFILE.socials.instagram },
              { label: 'GITHUB', href: PROFILE.socials.github },
              { label: 'WHATSAPP', href: buildWhatsappUrl() },
              { label: 'EMAIL', href: buildMailtoUrl() },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="hover:opacity-60 transition-opacity"
              >
                {social.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 text-[12px] text-[#4A4A45] dark:text-[#A6A59F]">
            <span>© 2026 {PROFILE.name}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="w-9 h-9 rounded-full bg-[#0E0E0E] text-[#F4F3EF] dark:bg-[#F4F3EF] dark:text-[#0E0E0E] inline-flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" strokeWidth={1.8} />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
};
