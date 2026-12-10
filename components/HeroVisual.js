'use client';

import { motion } from 'framer-motion';
import { Code2, Globe, Sparkles } from 'lucide-react';

function FloatingCard({ children, className, delay = 0, yRange = 10, duration = 4.8 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <motion.div
        animate={{ y: [-yRange / 2, yRange / 2, -yRange / 2] }}
        transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function HeroVisual() {
  return (
    <div className="relative w-full h-[390px] sm:h-[470px] lg:h-[530px] flex items-center justify-center">
      {/* Soft sky glow halo behind the character */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full bg-[#7FD9FF]/25 blur-3xl z-0"
        aria-hidden="true"
      />

      {/* Subtle decorative motion lines & kinetic accents */}
      <svg
        viewBox="0 0 560 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-10 opacity-65"
      >
        <motion.path
          d="M28 360L178 232"
          stroke="url(#noxas-motion-1)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.25 }}
        />
        <motion.path
          d="M58 405L220 268"
          stroke="url(#noxas-motion-1)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="7 9"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 0.95, delay: 0.4 }}
        />
        <motion.path
          d="M368 92L510 32"
          stroke="url(#noxas-motion-2)"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        />
        <motion.path
          d="M402 128L528 74"
          stroke="url(#noxas-motion-2)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="5 7"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 0.85, delay: 0.55 }}
        />
        <defs>
          <linearGradient id="noxas-motion-1" x1="28" y1="360" x2="220" y2="232" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" stopOpacity="0" />
            <stop offset="0.55" stopColor="#BAE8FF" stopOpacity="0.85" />
            <stop offset="1" stopColor="white" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="noxas-motion-2" x1="368" y1="92" x2="528" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" stopOpacity="0.05" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.85" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle floating luminous dots */}
      <motion.span
        aria-hidden="true"
        animate={{ y: [-5, 5, -5], opacity: [0.55, 0.95, 0.55] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[26%] left-[12%] w-2.5 h-2.5 rounded-full bg-white/80 shadow-[0_0_12px_rgba(255,255,255,0.9)] z-10"
      />
      <motion.span
        aria-hidden="true"
        animate={{ y: [5, -5, 5], opacity: [0.45, 0.9, 0.45] }}
        transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-[28%] left-[7%] w-2 h-2 rounded-full bg-[#9EE2FF] shadow-[0_0_10px_rgba(158,226,255,0.9)] z-10"
      />
      <motion.span
        aria-hidden="true"
        animate={{ y: [-4, 6, -4], opacity: [0.5, 0.95, 0.5] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[44%] right-[5%] w-2 h-2 rounded-full bg-white/85 shadow-[0_0_10px_rgba(255,255,255,0.9)] z-10"
      />

      {/* Main Focal Character Visual */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 22 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 w-[94%] sm:w-[90%] lg:w-full h-full flex items-center justify-center"
      >
        <img
          src="/images/hero-businessman.webp"
          width={1000}
          height={1000}
          fetchPriority="high"
          decoding="async"
          alt="Confident young businessman in a navy-blue suit and white sneakers leaping dynamically through a cloudy blue sky while holding a laptop"
          className="w-full h-full object-contain sm:object-cover object-center rounded-3xl drop-shadow-[0_26px_52px_rgba(4,42,107,0.45)]"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 76% 80% at 50% 49%, black 58%, transparent 96%)',
            maskImage:
              'radial-gradient(ellipse 76% 80% at 50% 49%, black 58%, transparent 96%)',
          }}
        />
      </motion.div>

      {/* Floating UI 1: Dark Code Editor Window */}
      <FloatingCard
        delay={0.38}
        yRange={11}
        duration={5}
        className="z-30 absolute top-2 left-0 sm:top-6 sm:-left-2 lg:-left-5"
      >
        <div className="w-44 sm:w-56 rounded-xl bg-[#0A162E]/92 backdrop-blur-md border border-white/20 p-3 shadow-[0_20px_44px_rgba(3,22,60,0.55)]">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
              <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
              <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
            </div>
            <span className="font-mono text-[10px] text-white/65">noxas.tsx</span>
          </div>
          <pre className="font-mono text-[10px] sm:text-[11px] leading-relaxed text-white/90 overflow-hidden">
            <code>
              <span className="text-[#5CC8FF]">export const</span>{' '}
              <span className="text-[#FDE68A]">launch</span> = () =&gt; {'{\n'}
              {'  '}speed: <span className="text-[#86EFAC]">&apos;99/100&apos;</span>,{'\n'}
              {'  '}scale: <span className="text-[#93C5FD]">true</span>
              {'\n}'}
            </code>
          </pre>
        </div>
      </FloatingCard>

      {/* Floating UI 2: Website Preview Card */}
      <FloatingCard
        delay={0.54}
        yRange={10}
        duration={4.4}
        className="z-30 absolute bottom-2 right-0 sm:bottom-6 sm:-right-1 lg:-right-4"
      >
        <div className="w-40 sm:w-52 rounded-xl bg-white/95 backdrop-blur-md border border-white p-2.5 sm:p-3 shadow-[0_20px_44px_rgba(3,26,70,0.38)] text-[#082254]">
          <div className="flex items-center justify-between mb-2">
            <div className="inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#087BFF]" aria-hidden="true" />
              <span className="font-hero-sans text-[10px] sm:text-[11px] font-bold tracking-tight">
                noxas.dev
              </span>
            </div>
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#E6F4FF] text-[#087BFF] font-hero-sans text-[9px] font-semibold">
              <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
              99
            </span>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-[#087BFF] to-[#25B8FF] p-2.5 text-white">
            <div className="w-14 h-1.5 rounded-full bg-white/80 mb-1.5" />
            <div className="w-24 h-2 rounded-full bg-white mb-2" />
            <div className="flex gap-1.5">
              <span className="h-3 w-10 rounded bg-white/90" />
              <span className="h-3 w-8 rounded bg-white/30" />
            </div>
          </div>
        </div>
      </FloatingCard>

      {/* Floating UI 3: Coding Icon (</>) */}
      <FloatingCard
        delay={0.68}
        yRange={13}
        duration={3.9}
        className="z-30 absolute top-5 right-1 sm:top-10 sm:right-3"
      >
        <div className="inline-flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-[#07265E]/88 backdrop-blur-md border border-white/30 text-[#67D4FF] shadow-[0_14px_32px_rgba(3,26,70,0.45)]">
          <Code2 className="w-5 h-5 sm:w-7 sm:h-7" aria-hidden="true" />
        </div>
      </FloatingCard>
    </div>
  );
}
