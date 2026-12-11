'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Play, Sparkles, X } from 'lucide-react';
import HeroNavbar from '@/components/HeroNavbar';
import HeroVisual from '@/components/HeroVisual';
import HeroStatsBar from '@/components/HeroStatsBar';
import { whatsappUrl } from '@/data/contact';

function CloudySkyBackdrop() {
  return (
    <div
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Electric blue (#087BFF) to sky blue (#25B8FF) atmospheric gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0660E6] via-[#087BFF] to-[#25B8FF]" />

      {/* Sunlit upper-right sky radiance */}
      <div className="absolute -top-28 right-[4%] w-[680px] h-[520px] rounded-full bg-[#6CD7FF]/35 blur-3xl" />

      {/* Layered fluffy white clouds across the right and horizon sky */}
      <div className="absolute -top-12 right-[-6%] w-[580px] h-[340px] rounded-full bg-white/30 blur-3xl" />
      <div className="absolute top-[12%] right-[10%] w-[420px] h-[250px] rounded-full bg-white/40 blur-2xl" />
      <div className="absolute top-[34%] right-[-4%] w-[540px] h-[300px] rounded-full bg-[#E8F7FF]/45 blur-3xl" />
      <div className="absolute bottom-[4%] right-[8%] w-[520px] h-[230px] rounded-full bg-white/45 blur-3xl" />
      <div className="absolute bottom-[-6%] left-[38%] w-[460px] h-[220px] rounded-full bg-white/30 blur-3xl" />
      <div className="absolute top-[22%] left-[40%] w-[320px] h-[170px] rounded-full bg-white/15 blur-3xl" />

      {/* Crisp SVG cloud bank accents along the lower right */}
      <svg
        viewBox="0 0 1200 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-0 inset-x-0 w-full h-auto opacity-30"
      >
        <path
          d="M0 320V255C75 235 145 245 215 268C285 210 385 205 460 250C545 182 675 185 755 245C835 162 975 152 1065 215C1125 185 1170 192 1200 212V320H0Z"
          fill="url(#noxas-cloud-fade)"
        />
        <defs>
          <linearGradient id="noxas-cloud-fade" x1="600" y1="160" x2="600" y2="320" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#8FD6FF" stopOpacity="0.08" />
          </linearGradient>
        </defs>
      </svg>

      {/* Left-side sky contrast gradient for strong headline legibility */}
      <div className="absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#0661DE]/80 via-[#087BFF]/45 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#054CB0]/60 to-transparent" />
    </div>
  );
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const demoHighlights = [
  'Sub-second Next.js & edge-cached page loads',
  'Custom conversion-focused UI systems & motion',
  'Full-stack architecture built to scale seamlessly',
];

function DemoModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#031942]/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="noxas-demo-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[#072255] border border-white/20 text-white p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 font-hero-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9EE2FF]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Agency Showreel
                </span>
                <h2
                  id="noxas-demo-title"
                  className="mt-3 font-hero-display text-3xl sm:text-4xl uppercase tracking-wide text-white"
                >
                  How Noxas Builds High-Velocity Web Products
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close demo preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 rounded-xl bg-gradient-to-br from-[#087BFF] to-[#25B8FF] p-5 sm:p-6 border border-white/25 shadow-inner">
              <div className="flex items-center justify-between text-xs font-hero-sans font-semibold text-white/90 pb-3 border-b border-white/20">
                <span>LIVE ARCHITECTURE PREVIEW</span>
                <span className="px-2 py-0.5 rounded-full bg-white/20">99 Lighthouse</span>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg bg-[#052766]/55 p-3.5 border border-white/15">
                  <div className="text-[11px] uppercase tracking-wider text-[#AEE7FF] font-semibold">
                    01 · Strategy
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">UX &amp; Wireframes</div>
                </div>
                <div className="rounded-lg bg-[#052766]/55 p-3.5 border border-white/15">
                  <div className="text-[11px] uppercase tracking-wider text-[#AEE7FF] font-semibold">
                    02 · Engineering
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">React &amp; Next.js</div>
                </div>
                <div className="rounded-lg bg-[#052766]/55 p-3.5 border border-white/15">
                  <div className="text-[11px] uppercase tracking-wider text-[#AEE7FF] font-semibold">
                    03 · Launch
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">Global Edge Scale</div>
                </div>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5">
              {demoHighlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5 font-hero-sans text-sm text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#67D4FF] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <a
                href="#portfolio"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-white/35 text-white font-hero-sans text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Explore Case Studies
              </a>
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#053D94] font-hero-sans text-sm font-semibold hover:bg-[#EAF6FF] transition-colors"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function HeroBand() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div id="home" className="relative overflow-hidden bg-[#087BFF] text-white font-hero-sans">
        <CloudySkyBackdrop />

        <HeroNavbar />

        <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-24 sm:pt-28 lg:pt-32 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
            {/* Left Column (50%) */}
            <div className="flex flex-col items-start">
              <motion.span
                {...fadeUp(0.05)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 font-hero-sans text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#E0F5FF]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#9EE2FF]" aria-hidden="true" />
                Web Development &amp; Website Design Agency
              </motion.span>

              <motion.h1
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 font-hero-display uppercase text-[48px] leading-[0.95] sm:text-[66px] lg:text-[70px] xl:text-[84px] lg:leading-[0.94] tracking-[0.02em] text-white drop-shadow-[0_6px_24px_rgba(4,42,107,0.28)]"
              >
                BUILD YOUR{' '}
                <span className="text-[#9EE2FF] sm:whitespace-nowrap">DREAM WEBSITE</span>{' '}
                WITH NOXAS
              </motion.h1>

              <motion.p
                {...fadeUp(0.16)}
                className="mt-4 font-hero-sans text-lg sm:text-xl font-semibold text-white tracking-tight"
              >
                Modern. Fast. Scalable.
              </motion.p>

              <motion.p
                {...fadeUp(0.22)}
                className="mt-2.5 font-hero-sans text-sm sm:text-base text-white/90 max-w-md leading-relaxed"
              >
                A creative web development agency in India building modern, responsive websites
                and custom web applications that help businesses grow online.
              </motion.p>

              <motion.div
                {...fadeUp(0.36)}
                className="mt-7 flex flex-wrap items-center gap-4"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get Started on WhatsApp"
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#053D94] font-hero-sans text-sm sm:text-base font-semibold shadow-xl shadow-[#03255E]/30 hover:bg-[#EAF6FF] hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Get Started</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-transparent border border-white/55 text-white font-hero-sans text-sm sm:text-base font-semibold hover:bg-white/15 hover:border-white transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20">
                    <Play className="w-3 h-3 fill-white text-white ml-0.5" aria-hidden="true" />
                  </span>
                  <span>Watch Demo</span>
                </button>
              </motion.div>
            </div>

            {/* Right Column (50%) */}
            <HeroVisual />
          </div>

          {/* Bottom Statistics Bar */}
          <HeroStatsBar />
        </section>

        <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      </div>
    </MotionConfig>
  );
}
