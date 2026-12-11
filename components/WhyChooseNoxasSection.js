'use client';

import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Cpu,
  Gauge,
  MessagesSquare,
  PenTool,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const advantages = [
  {
    number: '01',
    title: 'Custom-Built Solutions',
    description:
      'Every business is different. We create tailored websites and applications that match your goals and brand identity.',
    icon: Compass,
    gradient: 'from-[#087BFF] to-[#25B8FF]',
    shadow: 'shadow-[0_14px_26px_-6px_rgba(8,123,255,0.42)]',
    accentText: 'text-[#087BFF]',
    spanClass: 'lg:col-span-7',
    pill: 'Tailored Architecture',
    visual: 'custom',
  },
  {
    number: '02',
    title: 'Modern Technology',
    description:
      'We use modern tools and technologies to build reliable, scalable, and future-ready digital products.',
    icon: Cpu,
    gradient: 'from-[#6344F5] to-[#8F7BFF]',
    shadow: 'shadow-[0_14px_26px_-6px_rgba(99,68,245,0.38)]',
    accentText: 'text-[#6344F5]',
    spanClass: 'lg:col-span-5',
    pill: 'Next.js · React · Edge',
  },
  {
    number: '03',
    title: 'Performance First',
    description:
      'Fast-loading, responsive, and optimized websites that deliver a smooth experience across devices.',
    icon: Gauge,
    gradient: 'from-[#0EA58A] to-[#2FD4B5]',
    shadow: 'shadow-[0_14px_26px_-6px_rgba(14,165,138,0.38)]',
    accentText: 'text-[#0EA58A]',
    spanClass: 'lg:col-span-4',
    pill: '99+ Core Web Vitals',
  },
  {
    number: '04',
    title: 'Creative UI/UX',
    description:
      'Beautiful interfaces and intuitive experiences designed to keep visitors engaged and encourage action.',
    icon: PenTool,
    gradient: 'from-[#FF5C39] to-[#FF9457]',
    shadow: 'shadow-[0_14px_26px_-6px_rgba(255,92,57,0.38)]',
    accentText: 'text-[#FF5C39]',
    spanClass: 'lg:col-span-8',
    pill: 'Conversion-Focused Design',
    visual: 'ux',
  },
  {
    number: '05',
    title: 'Transparent Communication',
    description:
      'Clear updates, collaborative planning, and a straightforward development process from start to finish.',
    icon: MessagesSquare,
    gradient: 'from-[#0284C7] to-[#38BDF8]',
    shadow: 'shadow-[0_14px_26px_-6px_rgba(2,132,199,0.38)]',
    accentText: 'text-[#0284C7]',
    spanClass: 'lg:col-span-5',
    pill: 'Weekly Sprint Clarity',
  },
  {
    number: '06',
    title: 'Ongoing Support',
    description:
      'We stay with you after launch, helping maintain, improve, and grow your digital presence.',
    icon: ShieldCheck,
    gradient: 'from-[#087BFF] to-[#053D94]',
    shadow: 'shadow-[0_14px_26px_-6px_rgba(5,61,148,0.38)]',
    accentText: 'text-[#087BFF]',
    spanClass: 'lg:col-span-7',
    pill: 'Long-Term Growth Partner',
    visual: 'support',
  },
];

function EditorialMiniAccent({ type }) {
  if (type === 'custom') {
    return (
      <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F4F8FF] border border-[#DCE8FA] shrink-0">
        <span className="w-2 h-2 rounded-full bg-[#087BFF]" />
        <span className="font-hero-sans text-[11px] font-semibold text-[#09234D]">
          100% Bespoke Codebase
        </span>
      </div>
    );
  }

  if (type === 'ux') {
    return (
      <div className="hidden sm:flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#FFF6F2] border border-[#FADBD0] shrink-0">
        <div className="flex -space-x-1">
          <span className="w-3.5 h-3.5 rounded-full bg-[#087BFF] ring-2 ring-white" />
          <span className="w-3.5 h-3.5 rounded-full bg-[#FF5C39] ring-2 ring-white" />
          <span className="w-3.5 h-3.5 rounded-full bg-[#09234D] ring-2 ring-white" />
        </div>
        <span className="font-hero-sans text-[11px] font-semibold text-[#09234D]">
          Design Systems &amp; Motion
        </span>
      </div>
    );
  }

  if (type === 'support') {
    return (
      <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#EEF6FF] border border-[#CBE2FF] shrink-0">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="font-hero-sans text-[11px] font-semibold text-[#09234D]">
          24/7 Monitoring &amp; Updates
        </span>
      </div>
    );
  }

  return null;
}

export default function WhyChooseNoxasSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="why-noxas"
        aria-labelledby="why-noxas-heading"
        className="relative w-full bg-[#F7F4EA] py-20 sm:py-24 lg:py-28 overflow-hidden font-hero-sans"
      >
        {/* Subtle electric-blue editorial background glows */}
        <div
          className="pointer-events-none absolute -top-24 left-[-8%] w-[460px] h-[460px] rounded-full bg-[#087BFF]/[0.05] blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#25B8FF]/[0.06] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#087BFF]/10 border border-[#087BFF]/20">
              <Sparkles className="w-3.5 h-3.5 text-[#087BFF]" aria-hidden="true" />
              <span className="font-hero-sans text-xs font-bold tracking-[0.2em] uppercase text-[#087BFF]">
                THE NOXAS ADVANTAGE
              </span>
            </div>

            <p className="mt-4 font-hero-sans text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#09234D]/75">
              WHY CHOOSE NOXAS?
            </p>

            <h2
              id="why-noxas-heading"
              className="mt-3 font-hero-display uppercase text-[42px] leading-[0.96] sm:text-[58px] lg:text-[68px] tracking-[0.02em] text-[#09234D]"
            >
              WHY BUSINESSES CHOOSE{' '}
              <span className="text-[#087BFF]">NOXAS</span>{' '}
              TO GROW DIGITALLY.
            </h2>

            <p className="mt-4 font-hero-sans text-sm sm:text-base text-[#465773] max-w-2xl leading-relaxed">
              As a full-service website design agency and React web development partner, we
              combine creative thinking, modern technology, and performance engineering to help
              businesses in India and globally move forward.
            </p>

            <div className="mt-6 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#087BFF]/40" aria-hidden="true" />
              <span className="font-hero-sans text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#087BFF]">
                MORE THAN A WEB AGENCY. YOUR DIGITAL GROWTH PARTNER.
              </span>
              <span className="h-px w-8 bg-[#087BFF]/40" aria-hidden="true" />
            </div>
          </motion.div>

          {/* Editorial Asymmetrical 6-Card Grid */}
          <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {advantages.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.07 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative ${item.spanClass} rounded-3xl bg-[#FFFDF9] border border-[#E5DFCD] p-6 sm:p-7 shadow-[0_14px_34px_-12px_rgba(9,35,77,0.09)] hover:-translate-y-1.5 hover:border-[#087BFF]/40 hover:shadow-[0_26px_52px_-14px_rgba(8,123,255,0.18)] transition-all duration-300 flex flex-col justify-between overflow-hidden`}
                >
                  {/* Subtle hover corner gradient wash */}
                  <div
                    className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br from-[#087BFF]/0 to-[#25B8FF]/0 group-hover:from-[#087BFF]/10 group-hover:to-[#25B8FF]/15 blur-2xl transition-all duration-300"
                    aria-hidden="true"
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`relative inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${item.gradient} ${item.shadow} text-white shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                        >
                          <span
                            className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/35 to-transparent border border-white/25"
                            aria-hidden="true"
                          />
                          <Icon className="relative w-5 h-5" strokeWidth={2} aria-hidden="true" />
                        </div>

                        <span
                          className={`font-hero-display text-2xl tracking-wider ${item.accentText} tabular-nums`}
                        >
                          {item.number}
                        </span>
                      </div>

                      {item.visual ? (
                        <EditorialMiniAccent type={item.visual} />
                      ) : (
                        <span className="px-3 py-1 rounded-full bg-[#F2EDE0] text-[#09234D]/75 font-hero-sans text-[11px] font-semibold">
                          {item.pill}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-6 font-hero-sans text-xl font-bold text-[#09234D] tracking-tight">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 font-hero-sans text-sm sm:text-[15px] leading-relaxed text-[#465773] max-w-xl">
                      {item.description}
                    </p>
                  </div>

                  {/* Subtle bottom accent line */}
                  <div className="relative z-10 mt-6 pt-4 border-t border-[#EFEAD9] flex items-center justify-between">
                    <span className="font-hero-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#09234D]/55">
                      {item.pill}
                    </span>
                    <span
                      className="h-1.5 w-8 rounded-full bg-gradient-to-r from-[#087BFF]/35 to-[#25B8FF]/35 group-hover:w-14 group-hover:from-[#087BFF] group-hover:to-[#25B8FF] transition-all duration-300"
                      aria-hidden="true"
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Bottom Centered CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 sm:mt-20 rounded-3xl bg-gradient-to-br from-[#087BFF] via-[#0973EE] to-[#159FEF] text-white px-6 py-12 sm:px-12 sm:py-14 text-center shadow-[0_28px_64px_-16px_rgba(8,123,255,0.42)] relative overflow-hidden"
          >
            <div
              className="pointer-events-none absolute -top-20 right-[-5%] w-72 h-72 rounded-full bg-white/15 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-[-5%] w-72 h-72 rounded-full bg-[#042E75]/35 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
              <h3 className="font-hero-display uppercase text-[36px] leading-[0.96] sm:text-[50px] lg:text-[56px] tracking-[0.02em] text-white">
                READY TO BUILD SOMETHING AMAZING?
              </h3>

              <p className="mt-3.5 font-hero-sans text-sm sm:text-base text-white/90 max-w-lg leading-relaxed">
                Let&apos;s turn your ideas into a digital experience that makes a difference.
              </p>

              <a
                href="#contact"
                className="group mt-7 inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#053D94] font-hero-sans text-sm sm:text-base font-bold tracking-wide shadow-xl shadow-[#03255E]/30 hover:bg-[#EAF6FF] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>LET&apos;S WORK TOGETHER</span>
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
