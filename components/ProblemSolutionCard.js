'use client';

import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Layers,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

function TransformationVisual({ variant }) {
  if (variant === 'outdated') {
    return (
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5 sm:gap-3">
        {/* Before: Outdated Browser */}
        <div className="rounded-xl bg-[#E4E1D6] border border-[#CCC7B8] p-2.5 shadow-inner">
          <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-[#CCC7B8]">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
            </div>
            <span className="font-mono text-[8px] text-slate-500">old-v1.html</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-6 rounded-sm bg-slate-300/90 border border-dashed border-slate-400 flex items-center justify-center text-[8px] font-mono text-slate-500">
              Broken Layout
            </div>
            <div className="h-1.5 w-4/5 bg-slate-400/60" />
            <div className="h-1.5 w-3/5 bg-slate-400/50" />
            <span className="inline-block px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-700 text-[7px] font-bold">
              Slow · 4.8s
            </span>
          </div>
        </div>

        {/* Transition Arrow */}
        <motion.div
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#087BFF]/10 text-[#087BFF] shrink-0"
          aria-hidden="true"
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </motion.div>

        {/* After: Modern Noxas Interface */}
        <div className="rounded-xl bg-white border border-[#087BFF]/25 p-2.5 shadow-md">
          <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F56]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFBD2E]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#27C93F]" />
            </div>
            <span className="font-mono text-[8px] text-[#087BFF] font-semibold">modern.dev</span>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-[#087BFF] to-[#25B8FF] p-2 text-white">
            <div className="h-1.5 w-10 rounded-full bg-white/80 mb-1" />
            <div className="h-2 w-16 rounded-full bg-white mb-2" />
            <div className="flex items-center justify-between">
              <span className="px-1.5 py-0.5 rounded-full bg-white text-[#087BFF] text-[7px] font-bold">
                99/100
              </span>
              <Sparkles className="w-2.5 h-2.5 text-white/90" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'visibility') {
    return (
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5 sm:gap-3">
        {/* Before: Invisible in Search */}
        <div className="rounded-xl bg-[#E9E6DC] border border-[#D4CEBE] p-2.5">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/70 border border-slate-300 text-[8px] text-slate-400">
            <Search className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
            <span className="truncate">your business...</span>
          </div>
          <div className="mt-2 space-y-1.5 opacity-60">
            <div className="h-2 w-3/4 rounded bg-slate-300" />
            <div className="h-1.5 w-full rounded bg-slate-300/80" />
            <div className="h-2 w-2/3 rounded bg-slate-300" />
          </div>
          <span className="mt-2 inline-block px-1.5 py-0.5 rounded bg-slate-300/80 text-slate-600 text-[7px] font-bold">
            Page 4 · Hidden
          </span>
        </div>

        {/* Transition Arrow */}
        <motion.div
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#087BFF]/10 text-[#087BFF] shrink-0"
          aria-hidden="true"
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </motion.div>

        {/* After: Top Ranked Business Site */}
        <div className="rounded-xl bg-white border border-[#087BFF]/25 p-2.5 shadow-md">
          <div className="flex items-center justify-between gap-1 px-2 py-1 rounded-md bg-[#EEF6FF] border border-[#087BFF]/25 text-[8px] font-semibold text-[#087BFF]">
            <span className="inline-flex items-center gap-1 truncate">
              <Search className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
              #1 Top Result
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
          </div>
          <div className="mt-2 rounded-lg bg-[#09234D] p-2 text-white">
            <div className="text-[8px] font-bold text-[#9EE2FF]">SEO +310% Reach</div>
            <div className="mt-1 h-1.5 w-4/5 rounded-full bg-white/80" />
            <div className="mt-1 h-1.5 w-3/5 rounded-full bg-white/40" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'ux') {
    return (
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5 sm:gap-3">
        {/* Before: Confusing UX */}
        <div className="rounded-xl bg-[#E9E6DC] border border-[#D4CEBE] p-2.5">
          <div className="relative h-[68px] rounded-lg bg-white/60 border border-dashed border-slate-400 p-2 overflow-hidden">
            <div className="w-10 h-3 rounded bg-slate-300 rotate-[-6deg]" />
            <div className="w-12 h-3 rounded bg-rose-200 border border-rose-300 ml-auto -mt-1 rotate-[5deg]" />
            <div className="mt-2 flex gap-1">
              <span className="h-2.5 w-8 rounded bg-slate-300" />
              <span className="h-2.5 w-6 rounded bg-slate-300" />
            </div>
            <span className="mt-1.5 inline-block px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-700 text-[7px] font-bold">
              High Bounce
            </span>
          </div>
        </div>

        {/* Transition Arrow */}
        <motion.div
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#087BFF]/10 text-[#087BFF] shrink-0"
          aria-hidden="true"
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </motion.div>

        {/* After: Clean Conversion Flow */}
        <div className="rounded-xl bg-white border border-[#087BFF]/25 p-2.5 shadow-md">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-bold text-[#09234D]">Clear Funnel</span>
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[7px] font-bold">
                +64% Leads
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              <div className="h-5 rounded bg-[#EAF4FF] border border-[#BFE0FF]" />
              <div className="h-5 rounded bg-[#EAF4FF] border border-[#BFE0FF]" />
              <div className="h-5 rounded bg-[#087BFF]" />
            </div>
            <div className="h-2 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#087BFF] to-[#25B8FF]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // variant === 'growth'
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5 sm:gap-3">
      {/* Before: Capped Static Site */}
      <div className="rounded-xl bg-[#E9E6DC] border border-[#D4CEBE] p-2.5">
        <div className="h-[68px] flex flex-col justify-between">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3 h-3 text-slate-500" aria-hidden="true" />
            <span className="text-[8px] font-bold text-slate-600">1-Page Static</span>
          </div>
          <div className="h-5 rounded bg-white/70 border border-slate-300 flex items-center px-2 text-[7px] text-slate-500">
            No API / Scale
          </div>
          <span className="inline-block w-fit px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-800 text-[7px] font-bold">
            Growth Capped
          </span>
        </div>
      </div>

      {/* Transition Arrow */}
      <motion.div
        animate={{ x: [0, 4, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#087BFF]/10 text-[#087BFF] shrink-0"
        aria-hidden="true"
      >
        <ArrowRight className="w-3.5 h-3.5" />
      </motion.div>

      {/* After: Scalable Web App Dashboard */}
      <div className="rounded-xl bg-[#091A3A] border border-[#25B8FF]/35 p-2.5 text-white shadow-md">
        <div className="flex items-center justify-between mb-1.5">
          <span className="inline-flex items-center gap-1 text-[8px] font-bold text-[#9EE2FF]">
            <TrendingUp className="w-2.5 h-2.5" aria-hidden="true" />
            Custom Web App
          </span>
          <span className="px-1.5 py-0.5 rounded bg-[#087BFF] text-[7px] font-bold">Scale</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 mb-1.5">
          <div className="rounded bg-white/10 px-1.5 py-1 text-[7px] text-white/90">API v2</div>
          <div className="rounded bg-white/10 px-1.5 py-1 text-[7px] text-[#86EFAC]">99.99%</div>
        </div>
        <div className="h-2.5 w-full rounded bg-white/10 overflow-hidden flex items-end gap-0.5 px-1 py-0.5">
          <span className="w-1/4 h-1 rounded-sm bg-[#25B8FF]" />
          <span className="w-1/4 h-1.5 rounded-sm bg-[#25B8FF]" />
          <span className="w-1/4 h-2 rounded-sm bg-[#67D4FF]" />
          <span className="w-1/4 h-full rounded-sm bg-white" />
        </div>
      </div>
    </div>
  );
}

export default function ProblemSolutionCard({
  number,
  title,
  problem,
  solution,
  variant,
  delay = 0,
  className = '',
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={`group rounded-3xl bg-[#F7F4EA] text-[#09234D] p-6 sm:p-8 border border-white/70 shadow-[0_26px_60px_-16px_rgba(3,23,64,0.42)] hover:shadow-[0_34px_72px_-16px_rgba(3,23,64,0.52)] transition-shadow duration-300 flex flex-col justify-between gap-6 ${className}`}
    >
      <div>
        {/* Card Header: Large Condensed Number + Title */}
        <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#E2DAC4]">
          <div className="flex items-baseline gap-3">
            <span className="font-hero-display text-3xl sm:text-4xl text-[#087BFF] leading-none tabular-nums">
              {number}
            </span>
            <h3 className="font-hero-sans text-lg sm:text-xl font-bold text-[#09234D] tracking-tight">
              {title}
            </h3>
          </div>
          <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-[#087BFF]/40 group-hover:bg-[#087BFF] transition-colors" />
        </div>

        {/* Before -> After Transformation Visual */}
        <div className="mt-5 rounded-2xl bg-[#EFEAD9]/80 border border-[#E2DAC4] p-3 sm:p-4">
          <TransformationVisual variant={variant} />
        </div>

        {/* Problem vs Noxas Solution */}
        <div className="mt-5 grid grid-cols-1 gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-rose-500/10 text-rose-600 shrink-0">
              <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-hero-sans text-[11px] font-bold uppercase tracking-[0.14em] text-rose-700">
                The Problem
              </div>
              <p className="mt-1 font-hero-sans text-sm leading-relaxed text-[#475873]">
                {problem}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white/85 border border-[#087BFF]/20 p-4 flex items-start gap-3 shadow-sm">
            <span className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#087BFF] text-white shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-hero-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#087BFF]">
                The Noxas Solution
              </div>
              <p className="mt-1 font-hero-sans text-sm font-medium leading-relaxed text-[#09234D]">
                {solution}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
