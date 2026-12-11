'use client';

import { MotionConfig, motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import ProblemSolutionCard from '@/components/ProblemSolutionCard';

const challenges = [
  {
    number: '01',
    title: 'Outdated Website',
    problem:
      "Your website looks old, feels slow, and doesn't represent your business anymore.",
    solution:
      'We redesign your digital presence with modern UI/UX, responsive layouts, and professional branding.',
    variant: 'outdated',
  },
  {
    number: '02',
    title: 'No Online Visibility',
    problem: 'Customers cannot easily find your business or understand what you offer.',
    solution:
      'We create SEO-friendly, performance-focused websites that make your business easier to discover.',
    variant: 'visibility',
  },
  {
    number: '03',
    title: 'Poor User Experience',
    problem: 'Visitors struggle to navigate your website and leave without taking action.',
    solution:
      'We build intuitive interfaces, clear navigation, and conversion-focused user journeys.',
    variant: 'ux',
  },
  {
    number: '04',
    title: 'Limited Business Growth',
    problem: 'Your current website cannot support your growing business needs.',
    solution:
      'We develop scalable websites and custom web applications designed around your business requirements.',
    variant: 'growth',
  },
];

export default function RealProblemsSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="work"
        aria-labelledby="work-heading"
        className="relative w-full bg-gradient-to-b from-[#087BFF] via-[#0C8BF7] to-[#159FEF] py-20 sm:py-24 lg:py-28 overflow-hidden font-hero-sans text-white"
      >
        {/* Subtle luminous sky backdrop accents */}
        <div
          className="pointer-events-none absolute -top-28 right-[-8%] w-[560px] h-[560px] rounded-full bg-[#6CD7FF]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-12 left-[-10%] w-[520px] h-[520px] rounded-full bg-[#044BB8]/35 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto flex flex-col items-center"
          >
            <span className="font-hero-sans text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#D8F3FF]">
              — THE NOXAS APPROACH —
            </span>

            <h2
              id="work-heading"
              className="mt-4 font-hero-display uppercase text-[48px] leading-[0.94] sm:text-[66px] lg:text-[80px] tracking-[0.02em] text-white drop-shadow-[0_6px_24px_rgba(4,42,107,0.28)]"
            >
              REAL PROBLEMS.
              <br />
              <span className="text-[#9EE2FF]">REAL SOLUTIONS.</span>
            </h2>

            <p className="mt-5 font-hero-sans text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
              Your website should work as hard as you do. We turn digital challenges into
              powerful online experiences that move your business forward.
            </p>
          </motion.div>

          {/* Asymmetric 2x2 Editorial Composition */}
          <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9 xl:gap-10 items-start">
            {challenges.map((item, index) => {
              const isRightColumn = index % 2 === 1;
              return (
                <ProblemSolutionCard
                  key={item.number}
                  number={item.number}
                  title={item.title}
                  problem={item.problem}
                  solution={item.solution}
                  variant={item.variant}
                  delay={0.08 * index}
                  className={isRightColumn ? 'md:mt-10 lg:mt-12' : ''}
                />
              );
            })}
          </div>

          {/* Central Brand Message & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-20 sm:mt-24 pt-12 border-t border-white/20 text-center max-w-3xl mx-auto flex flex-col items-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 font-hero-sans text-xs font-bold tracking-[0.22em] uppercase text-[#E0F5FF]">
              <Zap className="w-3.5 h-3.5 text-[#9EE2FF]" aria-hidden="true" />
              CODE. CREATE. GROW.
            </span>

            <h3 className="mt-6 font-hero-display uppercase text-[38px] leading-[0.96] sm:text-[54px] lg:text-[64px] tracking-[0.02em] text-white">
              WE DON&apos;T JUST BUILD WEBSITES.
              <br />
              <span className="text-[#9EE2FF]">WE BUILD WHAT&apos;S NEXT.</span>
            </h3>

            <p className="mt-4 font-hero-sans text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
              From your first website to your next big digital product, Noxas is your
              partner in building what&apos;s possible.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#053D94] font-hero-sans text-sm sm:text-base font-bold tracking-wide shadow-2xl shadow-[#03255E]/35 hover:bg-[#EAF6FF] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>LET&apos;S SOLVE YOUR CHALLENGE</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <p className="font-hero-sans text-xs sm:text-sm text-white/80">
                Have a project in mind? Let&apos;s talk about it.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
