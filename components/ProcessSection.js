'use client';

import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight,
  Code,
  Globe,
  Lightbulb,
  Palette,
  Rocket,
  Search,
  Sparkles,
} from 'lucide-react';

const processSteps = [
  {
    number: '01',
    title: 'DISCOVER',
    icon: Search,
    description:
      'We start by understanding your business, goals, audience, and vision. This helps us define the right direction for your project.',
  },
  {
    number: '02',
    title: 'STRATEGIZE',
    icon: Lightbulb,
    description:
      'We plan the structure, features, technology, and user journey to create a clear roadmap for development.',
  },
  {
    number: '03',
    title: 'DESIGN',
    icon: Palette,
    description:
      'We transform your ideas into beautiful, intuitive UI/UX designs that reflect your brand and deliver an engaging experience.',
  },
  {
    number: '04',
    title: 'DEVELOP',
    icon: Code,
    description:
      'Our developers bring the design to life with clean code, responsive layouts, modern technology, and reliable functionality.',
  },
  {
    number: '05',
    title: 'LAUNCH & SUPPORT',
    icon: Rocket,
    description:
      'After testing and final improvements, we launch your website and provide ongoing support to help it grow.',
  },
];

export default function ProcessSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="process"
        aria-labelledby="process-heading"
        className="relative w-full bg-gradient-to-br from-[#0662E8] via-[#087BFF] to-[#25B8FF] py-20 sm:py-24 lg:py-28 overflow-hidden font-hero-sans text-white"
      >
        {/* Atmospheric sky glows */}
        <div
          className="pointer-events-none absolute -top-24 right-[-6%] w-[540px] h-[540px] rounded-full bg-[#7FD9FF]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-[-8%] w-[480px] h-[480px] rounded-full bg-[#0445A8]/35 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-10">
          {/* Header Row with Optional Floating Decorative Browser/Code Window */}
          <div className="relative flex flex-col items-center text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25">
                <Sparkles className="w-3.5 h-3.5 text-[#9EE2FF]" aria-hidden="true" />
                <span className="font-hero-sans text-xs font-bold tracking-[0.2em] uppercase text-[#E0F5FF]">
                  HOW WE WORK
                </span>
              </div>

              <p className="mt-4 font-hero-sans text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#D8F3FF]">
                OUR PROCESS
              </p>

              <h2
                id="process-heading"
                className="mt-3 font-hero-display uppercase text-[44px] leading-[0.95] sm:text-[62px] lg:text-[74px] tracking-[0.02em] text-white drop-shadow-[0_6px_24px_rgba(4,42,107,0.28)]"
              >
                A SIMPLE PROCESS.{' '}
                <span className="text-[#9EE2FF]">POWERFUL RESULTS.</span>
              </h2>

              <p className="mt-4 font-hero-sans text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
                Great websites don&apos;t happen by accident. We follow a clear, collaborative
                process to turn your vision into a digital experience that works for your
                business.
              </p>

              <div className="mt-6 inline-flex items-center gap-3">
                <span className="h-px w-8 bg-white/40" aria-hidden="true" />
                <span className="font-hero-sans text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#D8F3FF]">
                  FROM FIRST IDEA TO FINAL LAUNCH. WE MAKE IT SIMPLE.
                </span>
                <span className="h-px w-8 bg-white/40" aria-hidden="true" />
              </div>
            </motion.div>

            {/* Floating Decorative Browser / Code Illustration (desktop only, subtle) */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden xl:block absolute -right-44 top-6 pointer-events-none"
            >
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-52 rounded-2xl bg-[#0A1733]/90 backdrop-blur-md border border-white/25 p-3 text-left shadow-[0_20px_44px_rgba(3,22,60,0.45)]"
              >
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                    <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[9px] text-[#8AD8FF]">
                    <Globe className="w-2.5 h-2.5" />
                    deploy.ts
                  </span>
                </div>
                <pre className="font-mono text-[10px] leading-relaxed text-white/90">
                  <code>
                    <span className="text-[#5CC8FF]">const</span> stage ={' '}
                    <span className="text-[#86EFAC]">&apos;launch&apos;</span>;{'\n'}
                    status: <span className="text-[#FDE68A]">ready</span>
                  </code>
                </pre>
              </motion.div>
            </motion.div>
          </div>

          {/* Connected 5-Step Timeline (Horizontal on Desktop, Vertical on Mobile/Tablet) */}
          <div className="relative mt-14 sm:mt-16">
            {/* Horizontal Timeline Line (Desktop lg+) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-white/25 via-[#BAE8FF] to-white/25"
            />

            {/* Vertical Timeline Line (Mobile & Tablet < lg) */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute top-6 bottom-6 left-6 w-[2px] -translate-x-1/2 bg-gradient-to-b from-white/25 via-[#BAE8FF] to-white/25"
            />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-4 xl:gap-5 items-stretch">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.article
                    key={step.number}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 * index,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative flex flex-row lg:flex-col items-start lg:items-center gap-5 lg:gap-6 h-full"
                  >
                    {/* Circular Icon Node on Timeline */}
                    <div className="relative z-10 inline-flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white text-[#087BFF] ring-4 ring-white/25 shadow-[0_14px_30px_rgba(3,23,64,0.34)] shrink-0 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="w-5 h-5 lg:w-6 lg:h-6" strokeWidth={2} aria-hidden="true" />
                    </div>

                    {/* Warm Cream Process Card */}
                    <div className="flex-1 w-full h-full rounded-2xl bg-[#F7F4EA] text-[#09234D] p-5 sm:p-6 lg:p-5 xl:p-6 border border-white/75 shadow-[0_22px_50px_-14px_rgba(3,23,64,0.4)] group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_64px_-14px_rgba(3,23,64,0.5)] transition-all duration-300 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2DAC4]">
                          <span className="font-hero-display text-3xl text-[#087BFF] leading-none tabular-nums">
                            {step.number}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-[#087BFF]/40 group-hover:bg-[#087BFF] transition-colors" />
                        </div>

                        <h3 className="mt-4 font-hero-display uppercase text-2xl xl:text-[26px] tracking-wide text-[#09234D]">
                          {step.title}
                        </h3>

                        <p className="mt-2.5 font-hero-sans text-[13px] sm:text-sm leading-relaxed text-[#465773]">
                          {step.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#EFEAD9] flex items-center justify-between">
                        <span className="font-hero-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#087BFF]">
                          Step {step.number}
                        </span>
                        <span
                          className="h-1 w-7 rounded-full bg-[#087BFF]/35 group-hover:w-12 group-hover:bg-[#087BFF] transition-all duration-300"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* Bottom Centered CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 sm:mt-20 pt-12 border-t border-white/20 text-center max-w-2xl mx-auto flex flex-col items-center"
          >
            <h3 className="font-hero-display uppercase text-[38px] leading-[0.96] sm:text-[54px] lg:text-[62px] tracking-[0.02em] text-white">
              YOUR IDEA DESERVES TO{' '}
              <span className="text-[#9EE2FF]">GO LIVE.</span>
            </h3>

            <p className="mt-3.5 font-hero-sans text-sm sm:text-base text-white/90 max-w-md leading-relaxed">
              Have a project in mind? Let&apos;s take the first step together.
            </p>

            <a
              href="#contact"
              className="group mt-7 inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#053D94] font-hero-sans text-sm sm:text-base font-bold tracking-wide shadow-2xl shadow-[#03255E]/35 hover:bg-[#EAF6FF] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>START YOUR PROJECT</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
