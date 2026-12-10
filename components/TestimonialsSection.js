'use client';

import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Quote,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { sampleTestimonials } from '@/data/testimonials';

const trustPillars = [
  {
    icon: Code2,
    label: 'Quality-Driven Development',
  },
  {
    icon: Sparkles,
    label: 'User-Focused Design',
  },
  {
    icon: ShieldCheck,
    label: 'Long-Term Support',
  },
];

export default function TestimonialsSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="relative w-full bg-[#F7F4EA] py-20 sm:py-24 lg:py-28 overflow-hidden font-hero-sans"
      >
        {/* Subtle editorial warm-blue atmospheric accents */}
        <div
          className="pointer-events-none absolute -top-20 right-[-8%] w-[460px] h-[460px] rounded-full bg-[#087BFF]/[0.05] blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-16 left-[-8%] w-[420px] h-[420px] rounded-full bg-[#25B8FF]/[0.06] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative text-center max-w-3xl mx-auto flex flex-col items-center"
          >
            {/* Decorative quotation mark badge near heading */}
            <div
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#087BFF]/12 to-[#25B8FF]/18 border border-[#087BFF]/20 text-[#087BFF] mb-4"
              aria-hidden="true"
            >
              <Quote className="w-5 h-5" />
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#087BFF]/10 border border-[#087BFF]/20">
              <span className="font-hero-sans text-xs font-bold tracking-[0.2em] uppercase text-[#087BFF]">
                CLIENT STORIES
              </span>
            </div>

            <p className="mt-4 font-hero-sans text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#09234D]/75">
              WHAT OUR CLIENTS SAY
            </p>

            <h2
              id="testimonials-heading"
              className="mt-3 font-hero-display uppercase text-[44px] leading-[0.95] sm:text-[60px] lg:text-[72px] tracking-[0.02em] text-[#09234D]"
            >
              DON&apos;T JUST TAKE{' '}
              <span className="bg-gradient-to-r from-[#0662E8] via-[#087BFF] to-[#1FA4FA] bg-clip-text text-transparent">
                OUR WORD
              </span>{' '}
              FOR IT.
            </h2>

            <p className="mt-4 font-hero-sans text-sm sm:text-base text-[#465773] max-w-2xl leading-relaxed">
              Great digital experiences create lasting impressions. Discover what businesses
              value about working with Noxas, from the first conversation to the final
              launch.
            </p>

            <div className="mt-6 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#087BFF]/40" aria-hidden="true" />
              <span className="font-hero-sans text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#087BFF]">
                REAL EXPERIENCES. MEANINGFUL DIGITAL RESULTS.
              </span>
              <span className="h-px w-8 bg-[#087BFF]/40" aria-hidden="true" />
            </div>
          </motion.div>

          {/* Asymmetrical 3-Card Testimonials Grid */}
          <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.24fr_1fr_1fr] gap-6 lg:gap-7 items-stretch">
            {sampleTestimonials.map((item, index) => {
              const isLightBlue = item.surface === 'light-blue';
              const tabletSpan = item.featured ? 'md:col-span-2 lg:col-span-1' : '';
              const editorialOffset = index === 1 ? 'lg:mt-5' : '';

              return (
                <motion.figure
                  key={item.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.58,
                    delay: 0.09 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative ${tabletSpan} ${editorialOffset} rounded-3xl ${
                    isLightBlue
                      ? 'bg-[#EEF6FF] border-[#CBE1FA]'
                      : 'bg-white border-[#E5DFCD]'
                  } border ${
                    item.featured ? 'p-7 sm:p-8 lg:p-9' : 'p-6 sm:p-7'
                  } shadow-[0_16px_38px_-14px_rgba(9,35,77,0.1)] hover:-translate-y-1.5 hover:border-[#087BFF]/40 hover:shadow-[0_28px_56px_-14px_rgba(8,123,255,0.2)] transition-all duration-300 flex flex-col justify-between overflow-hidden`}
                >
                  {/* Oversized decorative opening quotation mark */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-5 right-6 text-[#087BFF]/10 group-hover:text-[#087BFF]/20 group-hover:-translate-y-1 group-hover:scale-105 transition-all duration-300"
                  >
                    <Quote className="w-16 h-16 sm:w-20 sm:h-20" strokeWidth={1.5} />
                  </div>

                  <div className="relative z-10">
                    {/* Visible Sample Label & Category */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#087BFF]/10 border border-[#087BFF]/20 font-hero-sans text-[10px] font-bold tracking-[0.14em] uppercase text-[#087BFF]">
                        {item.sampleLabel}
                      </span>

                      <span className="font-hero-sans text-[10px] font-bold tracking-[0.14em] uppercase text-[#09234D]/60">
                        {item.id} · {item.category}
                      </span>
                    </div>

                    {/* Decorative Quote Mark Accent */}
                    <div
                      aria-hidden="true"
                      className="mt-5 font-hero-display text-4xl leading-none text-[#087BFF] select-none transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      &ldquo;
                    </div>

                    <blockquote
                      className={`mt-1 font-hero-sans ${
                        item.featured
                          ? 'text-base sm:text-[17px] leading-relaxed'
                          : 'text-sm sm:text-[15px] leading-relaxed'
                      } text-[#1A2D4D]`}
                    >
                      {item.quote}
                    </blockquote>

                    {/* Key Experience Highlight */}
                    <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#087BFF]/[0.08] border border-[#087BFF]/15">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#087BFF]" aria-hidden="true" />
                      <span className="font-hero-sans text-xs font-semibold text-[#09234D]">
                        {item.highlight}
                      </span>
                    </div>
                  </div>

                  {/* Client Footer */}
                  <figcaption className="relative z-10 mt-7 pt-5 border-t border-[#E4DEC9]/80 flex items-center gap-3.5">
                    <div
                      aria-hidden="true"
                      className={`inline-flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br ${item.avatarGradient} text-white font-hero-sans text-sm font-bold tracking-wide shadow-md shrink-0`}
                    >
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="font-hero-sans text-sm sm:text-[15px] font-bold text-[#09234D] truncate">
                        {item.clientName}
                      </div>
                      <div className="font-hero-sans text-xs text-[#4C5E78] truncate">
                        {item.role} · {item.business}
                      </div>
                    </div>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>

          {/* Slim Horizontal Trust Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 sm:mt-16 rounded-2xl bg-white/85 border border-[#E4DEC9] px-6 py-7 sm:px-8 sm:py-8 shadow-[0_12px_30px_-14px_rgba(9,35,77,0.08)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 lg:gap-10 items-center">
              <div>
                <h3 className="font-hero-display uppercase text-2xl sm:text-3xl tracking-wide text-[#09234D]">
                  BUILT AROUND YOUR BUSINESS.{' '}
                  <span className="text-[#087BFF]">DESIGNED FOR WHAT&apos;S NEXT.</span>
                </h3>
                <p className="mt-2 font-hero-sans text-sm text-[#465773] leading-relaxed max-w-xl">
                  From business websites to custom web applications, we focus on creating
                  digital solutions that are reliable, intuitive, and ready to grow.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3">
                {trustPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F4EA] border border-[#E5DFCD]"
                    >
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#087BFF]/10 text-[#087BFF] shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className="font-hero-sans text-xs font-semibold text-[#09234D] leading-snug">
                        {pillar.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Bottom Electric-Blue Gradient CTA Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 sm:mt-14 rounded-3xl bg-gradient-to-br from-[#0662E8] via-[#087BFF] to-[#25B8FF] text-white px-6 py-12 sm:px-12 sm:py-14 text-center shadow-[0_28px_64px_-16px_rgba(8,123,255,0.42)] relative overflow-hidden"
          >
            <div
              className="pointer-events-none absolute -top-20 right-[-6%] w-72 h-72 rounded-full bg-white/15 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-[-6%] w-72 h-72 rounded-full bg-[#042E75]/35 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
              <h3 className="font-hero-display uppercase text-[38px] leading-[0.95] sm:text-[52px] lg:text-[58px] tracking-[0.02em] text-white">
                YOUR SUCCESS STORY STARTS HERE.
              </h3>

              <p className="mt-3.5 font-hero-sans text-sm sm:text-base text-white/90 max-w-lg leading-relaxed">
                Have a project in mind? Let&apos;s build a digital experience worth talking
                about.
              </p>

              <a
                href="#contact"
                className="group mt-7 inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#053D94] font-hero-sans text-sm sm:text-base font-bold tracking-wide shadow-xl shadow-[#03255E]/30 hover:bg-[#EAF6FF] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#087BFF]"
              >
                <span>LET&apos;S BUILD TOGETHER</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
