'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MotionConfig, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { footerConfig } from '@/data/footer';
import NoxasLogo from '@/components/NoxasLogo';

function WhatsAppIcon({ className = 'w-4 h-4', ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

const socialIcons = {
  instagram: Instagram,
  linkedin: Linkedin,
  whatsapp: WhatsAppIcon,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState({ status: 'idle', message: '' });

  const hasConfiguredSocials = footerConfig.socialLinks.some((s) => Boolean(s.url));

  const handleNewsletterSubmit = async (event) => {
    event.preventDefault();
    const trimmed = newsletterEmail.trim();

    if (!trimmed || !EMAIL_PATTERN.test(trimmed)) {
      setNewsletterStatus({
        status: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    if (!footerConfig.newsletter.endpointUrl) {
      setNewsletterStatus({
        status: 'error',
        message:
          'Newsletter placeholder only — connect a newsletter provider in `data/footer.js` (`endpointUrl`) to enable subscriptions.',
      });
      return;
    }

    try {
      const response = await fetch(footerConfig.newsletter.endpointUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });

      if (!response.ok) {
        throw new Error('Subscription failed');
      }

      setNewsletterEmail('');
      setNewsletterStatus({
        status: 'success',
        message: 'Subscribed successfully.',
      });
    } catch {
      setNewsletterStatus({
        status: 'error',
        message: 'Unable to subscribe right now. Please try again later.',
      });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <footer className="relative w-full bg-[#03122E] text-white pt-20 pb-10 overflow-hidden font-hero-sans border-t border-white/10">
        {/* Subtle Electric-Blue & Sky-Blue Ambient Glows */}
        <div
          className="pointer-events-none absolute -top-32 left-[-8%] w-[520px] h-[520px] rounded-full bg-[#087BFF]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-12 right-[-10%] w-[560px] h-[560px] rounded-full bg-[#25B8FF]/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          {/* Top Editorial Grid: Brand Area + 3 Navigation Columns */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10"
          >
            {/* Left Main Brand Area */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <Link
                href="/#home"
                aria-label="Noxas — Code. Create. Grow."
                className="inline-flex items-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25B8FF] rounded-xl"
              >
                <NoxasLogo variant="onDark" size="lg" />
              </Link>

              <p className="mt-5 font-hero-sans text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-md">
                {footerConfig.brand.description}
              </p>

              <Link
                href={footerConfig.brand.cta.href}
                className="group mt-6 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#087BFF] to-[#25B8FF] text-white font-hero-sans text-sm font-bold tracking-wide shadow-lg shadow-[#087BFF]/30 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#03122E]"
              >
                <span>{footerConfig.brand.cta.label}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              {/* Social Media Area */}
              <div className="mt-9 pt-7 border-t border-white/10 w-full max-w-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-hero-sans text-xs font-bold tracking-[0.2em] uppercase text-[#9EE2FF]">
                    FOLLOW NOXAS
                  </span>
                  {!hasConfiguredSocials && (
                    <span className="font-hero-sans text-[10px] text-white/50">
                      Configure URLs in data/footer.js
                    </span>
                  )}
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                  {footerConfig.socialLinks.map((social) => {
                    const Icon = socialIcons[social.id];
                    if (!Icon) return null;

                    if (!social.url) {
                      return (
                        <button
                          key={social.id}
                          type="button"
                          disabled
                          aria-disabled="true"
                          title={`${social.label} URL not configured yet`}
                          aria-label={`${social.label} (coming soon)`}
                          className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.04] border border-white/15 text-white/45 hover:border-[#25B8FF]/45 hover:text-[#9EE2FF]/75 transition-colors duration-200 cursor-not-allowed"
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </button>
                      );
                    }

                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.ariaLabel || `Follow Noxas on ${social.label}`}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.08] border border-white/20 text-white hover:bg-[#087BFF] hover:border-[#25B8FF] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25B8FF]"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Three Navigation Columns + Compact Newsletter Area */}
            <div className="lg:col-span-7 flex flex-col gap-10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {/* Column 1: EXPLORE */}
                <nav aria-label="Footer exploration links" className="flex flex-col gap-3">
                  <span className="font-hero-sans text-xs font-bold tracking-[0.2em] uppercase text-[#9EE2FF]">
                    EXPLORE
                  </span>
                  <ul className="mt-1 space-y-2.5">
                    {footerConfig.exploreLinks.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="inline-flex items-center gap-1.5 font-hero-sans text-sm text-white/80 hover:text-white hover:translate-x-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25B8FF] rounded-sm"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Column 2: OUR SERVICES */}
                <nav aria-label="Footer service links" className="flex flex-col gap-3">
                  <span className="font-hero-sans text-xs font-bold tracking-[0.2em] uppercase text-[#9EE2FF]">
                    OUR SERVICES
                  </span>
                  <ul className="mt-1 space-y-2.5">
                    {footerConfig.serviceLinks.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="inline-flex items-center gap-1.5 font-hero-sans text-sm text-white/80 hover:text-white hover:translate-x-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25B8FF] rounded-sm"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Column 3: GET IN TOUCH (Editable Placeholders) */}
                <div className="flex flex-col gap-3">
                  <span className="font-hero-sans text-xs font-bold tracking-[0.2em] uppercase text-[#9EE2FF]">
                    GET IN TOUCH
                  </span>

                  <div className="mt-1 space-y-3.5 text-sm">
                    <div className="flex items-start gap-2.5">
                      <Mail className="w-4 h-4 text-[#25B8FF] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">
                          Email
                        </div>
                        <div className="text-white/90 font-medium break-all">
                          {footerConfig.contactInfo.email}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#25B8FF] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">
                          Location
                        </div>
                        <div className="text-white/90 font-medium">
                          {footerConfig.contactInfo.location}
                        </div>
                      </div>
                    </div>

                    <div className="pt-1 flex items-center gap-2 text-xs text-[#9EE2FF]">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{footerConfig.contactInfo.availability}</span>
                    </div>

                    <p className="text-[10px] text-white/45">
                      {footerConfig.contactInfo.placeholderNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Compact Newsletter Area (Clearly Marked Frontend Placeholder) */}
              <div className="rounded-2xl bg-white/[0.05] border border-white/15 p-5 sm:p-6 backdrop-blur-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="max-w-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-hero-display uppercase text-xl tracking-wide text-white">
                        {footerConfig.newsletter.heading}
                      </h3>
                      {!footerConfig.newsletter.endpointUrl && (
                        <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[9px] font-bold tracking-[0.14em] uppercase text-[#9EE2FF]">
                          Preview · Not Connected
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-hero-sans text-xs sm:text-[13px] text-white/75">
                      {footerConfig.newsletter.description}
                    </p>
                  </div>

                  <form
                    onSubmit={handleNewsletterSubmit}
                    noValidate
                    className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto md:min-w-[320px]"
                  >
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      Email address for updates
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterStatus.status !== 'idle') {
                          setNewsletterStatus({ status: 'idle', message: '' });
                        }
                      }}
                      placeholder="you@example.com"
                      className="flex-1 rounded-full bg-[#071D48] border border-white/20 px-4 py-2.5 font-hero-sans text-xs sm:text-sm text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-[#25B8FF] focus:border-[#25B8FF]"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-full bg-white text-[#04235A] font-hero-sans text-xs sm:text-sm font-bold hover:bg-[#EAF6FF] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25B8FF]"
                    >
                      Subscribe
                    </button>
                  </form>
                </div>

                {newsletterStatus.status !== 'idle' && (
                  <div
                    role={newsletterStatus.status === 'error' ? 'alert' : 'status'}
                    className={`mt-3 flex items-start gap-2 text-xs ${
                      newsletterStatus.status === 'success' ? 'text-emerald-300' : 'text-amber-200'
                    }`}
                  >
                    {newsletterStatus.status === 'success' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{newsletterStatus.message}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Large Oversized Brand Wordmark & Closing Statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-16 sm:mt-20 pt-12 border-t border-white/10 text-center flex flex-col items-center"
          >
            {/* Subtle radial sky-blue aura behind closing display statement */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] max-w-full h-44 rounded-full bg-[#087BFF]/20 blur-3xl"
              aria-hidden="true"
            />

            {/* Subtle oversized Noxas wordmark accent */}
            <span
              aria-hidden="true"
              className="font-hero-display uppercase text-[56px] sm:text-[92px] lg:text-[132px] leading-none tracking-[0.06em] text-white/[0.06] select-none"
            >
              {footerConfig.brand.name}
            </span>

            <p className="relative z-10 -mt-5 sm:-mt-8 lg:-mt-12 font-hero-display uppercase text-[46px] leading-[0.92] sm:text-[78px] lg:text-[108px] xl:text-[124px] tracking-[0.02em] text-white">
              {footerConfig.brand.closingStatementPrefix}{' '}
              <span className="bg-gradient-to-r from-[#087BFF] via-[#25B8FF] to-[#9EE2FF] bg-clip-text text-transparent">
                {footerConfig.brand.closingStatementHighlight}
              </span>
            </p>
          </motion.div>

          {/* Bottom Copyright Bar */}
          <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
            <p className="font-hero-sans tracking-[0.08em] uppercase text-center sm:text-left">
              {footerConfig.brand.copyright}
            </p>

            <div className="flex items-center gap-6">
              {footerConfig.legalLinks.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="font-hero-sans hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25B8FF] rounded-sm"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span
                    key={item.label}
                    title={`${item.label} page not added yet`}
                    className="font-hero-sans text-white/50 cursor-default"
                  >
                    {item.label}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
