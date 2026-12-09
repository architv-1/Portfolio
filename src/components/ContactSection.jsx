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
  X,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection({ onNavigate }) {
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [statusText, setStatusText] = useState('');

  const footerRef = useRef(null);
  const domeRef = useRef(null);
  const headlineRef = useRef(null);
  const sayHiRef = useRef(null);
  const dialogRef = useRef(null);
  const triggerBtnRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  useEffect(() => {
    const footerEl = footerRef.current;
    const domeEl = domeRef.current;
    const headlineEl = headlineRef.current;
    const sayHiEl = sayHiRef.current;
    if (!footerEl || !domeEl || !headlineEl || !sayHiEl) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerEl,
          start: 'top 69%',
          end: 'bottom bottom',
          scrub: 0.9,
        },
      });

      // Dome glow rises and expands smoothly from bottom
      tl.fromTo(
        domeEl,
        { scale: 0.86, yPercent: 12, opacity: 0.1 },
        { scale: 1.06, yPercent: 0, opacity: 1, ease: 'none', duration: 1 },
        0
      )
        // Centered headline rises in
        .fromTo(
          headlineEl,
          { y: 36, opacity: 0.35 },
          { y: 0, opacity: 1, ease: 'none', duration: 0.85 },
          0.05
        )
        // "Say hi!" glass card rises with a subtle tilt below "something"
        .fromTo(
          sayHiEl,
          { y: 36, scale: 0.92, rotate: -4, opacity: 0 },
          {
            y: 0,
            scale: 1,
            rotate: -10,
            opacity: 1,
            ease: 'none',
            duration: 0.85,
          },
          2.18
        );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modalOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      triggerBtnRef.current?.focus();
    }
  }, [modalOpen]);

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
      nextErrors.message =
        'Please enter a short message (at least 10 characters).';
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
      className="dark-surface relative bg-[var(--color-cream)] text-[#FFFFFF] pt-8 sm:pt-12 pb-5 sm:pb-6 px-5 sm:px-8 lg:px-14 overflow-hidden"
    >
      {/* Curved warm orange -> burnt brown -> deep black dome backdrop */}
      <div
        ref={domeRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-[26%] -bottom-16 top-0 will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse 84% 94% at 50% 98%, #0E0E0E 10%, #24160E 25%, #4A2D18 40%, #724523 54%, #92592D 66%, #C4712B 79%, #E98A33 88%, rgba(255, 250, 245, 0) 97%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center pt-20 sm:pt-24">
        {/* Centered hiartem-style oversized headline */}
        <div ref={headlineRef} className="will-change-transform">
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#FFFAF5]/85 mb-5">
            07 / Contact
          </p>
          <h2
            id="contact-heading"
            className="font-display text-5xl sm:text-7xl lg:text-[6.2rem] font-bold tracking-[-0.04em] leading-[0.95] text-[#FFFFFF]"
          >
            Let&apos;s build
            <br />
            together
          </h2>
        </div>

        {/* Interactive glassmorphic "Say hi!" button — tilts slightly on hover */}
        <div ref={sayHiRef} className="mt-10 sm:mt-12 will-change-transform">
          <button
            ref={triggerBtnRef}
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center justify-center rounded-2xl border-0 bg-[#0E0E0E]/60 backdrop-blur-xl px-8 py-4 sm:px-10 sm:py-5 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#FFFFFF] shadow-[0_24px_60px_rgba(14,14,14,0.45)] transition-all duration-300 ease-out hover:-rotate-6 hover:scale-105 hover:bg-[#0E0E0E]/75"
          >
            Say hi!
          </button>
        </div>

        {/* Essential contact details & social links */}
        <div className="mt-12 sm:mt-14 w-full max-w-2xl space-y-6">
          <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#FFFAF5]/75">
            {PERSONAL_INFO.statusLine}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#FFFFFF] hover:text-[#E98A33] transition-colors"
            >
              <Mail size={16} className="text-[#E98A33]" aria-hidden="true" />
              <span>{PERSONAL_INFO.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FFFAF5]/25 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FFFAF5] hover:border-[#E98A33] hover:text-[#E98A33] transition-colors"
            >
              {copied ? (
                <>
                  <Check size={12} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={12} aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <span className="hidden sm:inline text-[#FFFAF5]/30" aria-hidden="true">
              ·
            </span>

            <a
              href={PERSONAL_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-mono text-[#FFFAF5]/85 hover:text-[#E98A33] transition-colors"
            >
              <Phone size={15} className="text-[#E98A33]" aria-hidden="true" />
              <span>{PERSONAL_INFO.phone}</span>
            </a>
          </div>

          {/* Large Social Logos + Resume PDF + Back to Top */}
          <div className="pt-15 flex flex-wrap items-center justify-center gap-4">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (@architv-1)"
              title="GitHub (@architv-1)"
              className="w-12 h-12 rounded-full border border-[#FFFAF5]/25 bg-[#FFFAF5]/[0.06] text-[#FFFAF5] hover:border-[#E98A33] hover:bg-[#E98A33] hover:text-[#ffffff] transition-colors inline-flex items-center justify-center"
            >
              <Github size={22} aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
              className="w-12 h-12 rounded-full border border-[#FFFAF5]/25 bg-[#FFFAF5]/[0.06] text-[#FFFAF5] hover:border-[#E98A33] hover:bg-[#E98A33] hover:text-[#ffffff] transition-colors inline-flex items-center justify-center"
            >
              <Linkedin size={22} aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.resumePdfUrl}
              download={PERSONAL_INFO.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full bg-[#E98A33] text-[#ffffff] px-5 py-3 text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#FFFAF5] hover:text-[#000000] transition-colors"
            >
              <FileDown size={15} aria-hidden="true" />
              <span>Resume PDF</span>
            </a>
            
          </div>

          <div
            role="status"
            aria-live="polite"
            className={`font-mono text-xs text-[#E98A33] ${!modalOpen && statusText ? '!mt-3' : '!mt-0'}`}
          >
            {!modalOpen ? statusText : ''}
          </div>
        </div>
      </div>

      {/* Accessible Contact Modal opened by "Say hi!" */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          setModalOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setModalOpen(false);
        }}
        aria-labelledby="modal-contact-title"
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-[#0E0E0E] text-[#FFFAF5] p-6 sm:p-8 border border-[#FFFAF5]/20 backdrop:bg-[#0E0E0E]/75 shadow-2xl"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#FFFAF5]/15">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E98A33]">
              Get In Touch
            </p>
            <h3
              id="modal-contact-title"
              className="font-display text-2xl font-bold text-[#FFFFFF] mt-1"
            >
              Say hi to Archit
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            aria-label="Close contact dialog"
            className="w-10 h-10 rounded-full bg-[#FFFAF5]/10 text-[#FFFFFF] hover:bg-[#E98A33] hover:text-[#0E0E0E] transition-colors inline-flex items-center justify-center"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFFAF5]/85 mb-1.5"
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
              placeholder="Enter Your Name"
              className="w-full rounded-lg bg-[#FFFAF5]/[0.05] border border-[#FFFAF5]/20 px-4 py-3 text-base text-[#FFFFFF] placeholder:text-[#FFFAF5]/40 focus:border-[#E98A33] transition-colors"
            />
            {errors.name ? (
              <p id="contact-name-error" className="mt-1 text-xs text-[#E98A33]">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFFAF5]/85 mb-1.5"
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
              className="w-full rounded-lg bg-[#FFFAF5]/[0.05] border border-[#FFFAF5]/20 px-4 py-3 text-base text-[#FFFFFF] placeholder:text-[#FFFAF5]/40 focus:border-[#E98A33] transition-colors"
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                className="mt-1 text-xs text-[#E98A33]"
              >
                {errors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFFAF5]/85 mb-1.5"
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
              placeholder="Tell me about the role or project..."
              className="w-full rounded-lg bg-[#FFFAF5]/[0.05] border border-[#FFFAF5]/20 px-4 py-3 text-base text-[#FFFFFF] placeholder:text-[#FFFAF5]/40 focus:border-[#E98A33] transition-colors resize-y"
            />
            {errors.message ? (
              <p
                id="contact-message-error"
                className="mt-1 text-xs text-[#E98A33]"
              >
                {errors.message}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            className="group w-full inline-flex items-center justify-between rounded-full bg-[#FFFAF5] text-[#0E0E0E] pl-6 pr-2 py-2 text-sm font-semibold hover:bg-[#FFFFFF] transition-colors"
          >
            <span>Compose Email</span>
            <span className="w-8 h-8 rounded-full bg-[#E98A33] text-[#ffffff] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight size={15} aria-hidden="true" />
            </span>
          </button>

          <div
            role="status"
            aria-live="polite"
            className="min-h-[1.25rem] font-mono text-xs text-[#E98A33]"
          >
            {modalOpen ? statusText : ''}
          </div>
        </form>
      </dialog>
    </footer>
  );
}
