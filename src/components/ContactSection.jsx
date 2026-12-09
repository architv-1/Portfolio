import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection({ onNavigate }) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [statusText, setStatusText] = useState('');

  const footerRef = useRef(null);
  const wordmarkWrapRef = useRef(null);
  const wordmarkRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  useEffect(() => {
    const wrapEl = wordmarkWrapRef.current;
    const textEl = wordmarkRef.current;
    if (!wrapEl || !textEl) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textEl,
        {
          scaleY: 0.45,
          scaleX: 0.94,
          opacity: 0.85,
        },
        {
          scaleY: 1.05,
          scaleX: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapEl,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.4,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setStatusText(`Copied ${PERSONAL_INFO.email} to clipboard.`);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatusText(`Email address: ${PERSONAL_INFO.email}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      setStatusText('Please fix the highlighted fields before sending.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setStatusText(
      `Opening your email client to send a message to ${PERSONAL_INFO.email}.`
    );
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      aria-labelledby="contact-heading"
      className="dark-surface bg-[var(--color-black)] text-[#FFFAF5] pt-20 sm:pt-28 pb-0 px-5 sm:px-8 lg:px-14 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pb-16 border-b border-[#FFFAF5]/15">
          {/* Left editorial CTA & direct channels */}
          <div className="lg:col-span-6 reveal-block flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#E98A33] mb-3">
                07 / Contact
              </p>
              <h2
                id="contact-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.03em] leading-[1.04] text-[#FFFFFF]"
              >
                Let&apos;s build something thoughtful.
              </h2>
              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#FFFAF5]/80 max-w-lg">
                Available for Junior MERN Stack, Frontend, and Full Stack
                Developer opportunities. Reach out directly via email, phone, or
                connect on GitHub and LinkedIn.
              </p>
            </div>

            <div className="mt-10 space-y-5">
              {/* Primary email + copy */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-display font-semibold text-[#FFFFFF] hover:text-[#E98A33] transition-colors"
                >
                  <Mail size={19} className="text-[#E98A33]" aria-hidden="true" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FFFAF5]/25 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#FFFAF5] hover:border-[#E98A33] hover:text-[#E98A33] transition-colors min-h-[36px]"
                >
                  {copied ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-base font-mono text-[#FFFAF5]/85 hover:text-[#E98A33] transition-colors"
                >
                  <Phone size={16} className="text-[#E98A33]" aria-hidden="true" />
                  <span>{PERSONAL_INFO.phone}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (@architv-1)"
                  title="GitHub (@architv-1)"
                  className="w-12 h-12 rounded-full border border-[#FFFAF5]/25 bg-[#FFFAF5]/[0.05] text-[#FFFAF5] hover:border-[#E98A33] hover:bg-[#E98A33] hover:text-[#0E0E0E] transition-colors inline-flex items-center justify-center"
                >
                  <Github size={22} aria-hidden="true" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                  className="w-12 h-12 rounded-full border border-[#FFFAF5]/25 bg-[#FFFAF5]/[0.05] text-[#FFFAF5] hover:border-[#E98A33] hover:bg-[#E98A33] hover:text-[#0E0E0E] transition-colors inline-flex items-center justify-center"
                >
                  <Linkedin size={22} aria-hidden="true" />
                </a>
                <a
                  href={PERSONAL_INFO.resumePdfUrl}
                  download={PERSONAL_INFO.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E98A33] text-[#0E0E0E] px-5 py-3 text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#FFFAF5] transition-colors"
                >
                  <FileDown size={15} aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right accessible message composer */}
          <div className="lg:col-span-6 reveal-block">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#FFFAF5]/[0.04] border border-[#FFFAF5]/15 p-6 sm:p-8 space-y-5"
            >
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#E98A33]">
                Send a Quick Note
              </p>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFFAF5]/85 mb-2"
                >
                  Your Name
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Archit or Hiring Manager"
                  className="w-full bg-[#0E0E0E] border border-[#FFFAF5]/25 px-4 py-3 text-base text-[#FFFFFF] placeholder:text-[#FFFAF5]/40 focus:border-[#E98A33] transition-colors"
                />
                {errors.name ? (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 text-xs text-[#E98A33]"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFFAF5]/85 mb-2"
                >
                  Email Address
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  placeholder="you@company.com"
                  className="w-full bg-[#0E0E0E] border border-[#FFFAF5]/25 px-4 py-3 text-base text-[#FFFFFF] placeholder:text-[#FFFAF5]/40 focus:border-[#E98A33] transition-colors"
                />
                {errors.email ? (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 text-xs text-[#E98A33]"
                  >
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFFAF5]/85 mb-2"
                >
                  Message
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: '' }));
                    }
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  placeholder="Tell me about the role or project you have in mind..."
                  className="w-full bg-[#0E0E0E] border border-[#FFFAF5]/25 px-4 py-3 text-base text-[#FFFFFF] placeholder:text-[#FFFAF5]/40 focus:border-[#E98A33] transition-colors resize-y"
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs text-[#E98A33]"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="group inline-flex items-center gap-3 rounded-full bg-[#FFFAF5] text-[#0E0E0E] pl-6 pr-2 py-2 text-sm font-semibold hover:bg-[#FFFFFF] transition-colors"
              >
                <span>Compose Email</span>
                <span className="w-8 h-8 rounded-full bg-[#E98A33] text-[#0E0E0E] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </button>

              {/* Stable polite live region for form & copy announcements */}
              <div
                role="status"
                aria-live="polite"
                className="min-h-[1.25rem] font-mono text-xs text-[#E98A33]"
              >
                {statusText}
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Scroll-Growing ARCHIT Wordmark */}
        <div
          ref={wordmarkWrapRef}
          className="pt-5 pb-1 flex flex-col gap-1"
        >
          <div className="flex justify-end">
            <a
              href="#top"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onNavigate('#top');
              }}
              className="inline-flex items-center gap-2 font-mono text-xs text-[#FFFAF5]/80 hover:text-[#E98A33] transition-colors py-1"
            >
             
             
            </a>
          </div>

          
        </div>
      </div>
    </footer>
  );
}
