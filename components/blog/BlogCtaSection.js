import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { whatsappUrl } from '@/data/contact';

/**
 * Conversion-focused CTA banner promoting NOXAS Web Development & Digital Solutions.
 */
export default function BlogCtaSection() {
  return (
    <section
      aria-labelledby="blog-cta-heading"
      className="relative overflow-hidden rounded-3xl p-8 sm:p-10 lg:p-12 text-white shadow-[0_24px_56px_-18px_rgba(23,107,255,0.45)]"
      style={{
        background: 'linear-gradient(110deg, #176BFF 0%, #65C5FF 100%)',
      }}
    >
      <div
        className="pointer-events-none absolute -top-24 right-[-10%] w-80 h-80 rounded-full bg-white/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 font-inter text-[11px] font-bold uppercase tracking-[0.18em] text-[#DCEEFF]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            CODE. CREATE. GROW.
          </span>

          <h2
            id="blog-cta-heading"
            className="mt-4 font-bebas uppercase text-4xl sm:text-5xl leading-[0.96] tracking-[0.02em] text-white"
          >
            READY TO BUILD A WEBSITE THAT CONVERTS?
          </h2>

          <p className="mt-3 font-inter text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
            Partner with NOXAS for custom Next.js websites, UI/UX design, and SEO-engineered
            digital solutions tailored to grow your business.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <Link
            href="/#contact"
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#101C38] font-inter text-sm sm:text-base font-bold shadow-xl shadow-[#101C38]/20 hover:bg-[#DCEEFF] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Start Your Project</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#101C38]/25 border border-white/40 text-white font-inter text-sm sm:text-base font-semibold hover:bg-[#101C38]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
