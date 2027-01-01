'use client';

import { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { footerConfig } from '@/data/footer';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Editorial Newsletter subscription section.
 * Uses the configured `footerConfig.newsletter.endpointUrl` integration point
 * in `data/footer.js` rather than faking a successful subscription.
 */
export default function BlogNewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const endpointUrl = footerConfig?.newsletter?.endpointUrl;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !EMAIL_PATTERN.test(trimmed)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    if (!endpointUrl) {
      setStatus({
        type: 'error',
        message:
          'Newsletter endpoint is not connected yet. Configure `footerConfig.newsletter.endpointUrl` in `data/footer.js` (for example `/api/newsletter` or your email provider webhook) to activate live subscriptions.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(endpointUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmed,
          source: 'noxas-technology-journal',
        }),
      });

      if (!response.ok) {
        throw new Error('Subscription request failed');
      }

      setEmail('');
      setStatus({
        type: 'success',
        message: 'You are subscribed to the NOXAS Technology Journal.',
      });
    } catch {
      setStatus({
        type: 'error',
        message: 'Unable to complete subscription right now. Please try again shortly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="blog-newsletter-heading"
      className="w-full bg-[#DCEEFF] border-y border-[#BBD9FA] py-16 sm:py-20 font-inter"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="rounded-xl bg-white border border-[#C6DDF7] p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_-24px_rgba(16,28,56,0.18)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#176BFF]">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>WEEKLY BRIEFING</span>
              {!endpointUrl && (
                <span className="ml-1 px-2 py-0.5 rounded bg-[#DCEEFF] text-[#101C38] text-[10px] tracking-[0.12em]">
                  Integration Ready
                </span>
              )}
            </div>

            <h2
              id="blog-newsletter-heading"
              className="mt-3 font-bebas uppercase text-4xl sm:text-5xl lg:text-[54px] leading-[0.95] tracking-[0.02em] text-[#101C38]"
            >
              STAY AHEAD OF WHAT&apos;S NEXT.
            </h2>

            <p className="mt-3 font-inter text-sm sm:text-base text-[#465773] leading-relaxed max-w-xl">
              Get the latest AI breakthroughs, technology insights, and digital trends
              delivered to your inbox.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="journal-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="journal-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status.type !== 'idle') {
                    setStatus({ type: 'idle', message: '' });
                  }
                }}
                placeholder="Enter your work email"
                className="flex-1 rounded-lg bg-[#F7F3E9] border border-[#D8D0BC] px-4 py-3.5 font-inter text-sm text-[#101C38] placeholder:text-[#5B6B84] focus:outline-none focus:ring-2 focus:ring-[#176BFF] focus:border-[#176BFF] focus:bg-white transition-colors"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#176BFF] text-white font-inter text-sm font-bold hover:bg-[#101C38] disabled:opacity-60 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
              >
                <span>{submitting ? 'Subscribing...' : 'Subscribe'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {status.type !== 'idle' && (
              <div
                role={status.type === 'error' ? 'alert' : 'status'}
                className={`mt-3 flex items-start gap-2 rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${
                  status.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-amber-50 text-amber-900 border border-amber-200'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" aria-hidden="true" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <p className="mt-3 flex items-center gap-1.5 font-inter text-xs text-[#4C5C75]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#176BFF] shrink-0" aria-hidden="true" />
              <span>Zero spam. Curated signal only. Unsubscribe with one click anytime.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
