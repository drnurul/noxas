'use client';

import { MotionConfig, motion } from 'framer-motion';
import { Briefcase, Building2, Presentation, Rocket } from 'lucide-react';

const topSegments = [
  {
    number: '01',
    title: 'Startups & Entrepreneurs',
    description:
      'Launch your business with a professional website that builds trust and attracts your first customers.',
    icon: Rocket,
    gradient: 'from-[#087BFF] to-[#25B8FF]',
    shadow: 'shadow-[0_12px_22px_-6px_rgba(8,123,255,0.42)]',
    accent: 'text-[#087BFF]',
  },
  {
    number: '02',
    title: 'Business Owners',
    description:
      'Take your business online with modern websites that generate leads and increase conversions.',
    icon: Briefcase,
    gradient: 'from-[#6344F5] to-[#8F7BFF]',
    shadow: 'shadow-[0_12px_22px_-6px_rgba(99,68,245,0.38)]',
    accent: 'text-[#6344F5]',
  },
];

const bottomSegments = [
  {
    number: '03',
    title: 'Coaches & Consultants',
    description:
      'Showcase your expertise and attract more clients with a professional digital presence.',
    icon: Presentation,
    gradient: 'from-[#FF5C39] to-[#FF9457]',
    shadow: 'shadow-[0_12px_22px_-6px_rgba(255,92,57,0.38)]',
    accent: 'text-[#FF5C39]',
  },
  {
    number: '04',
    title: 'Established Businesses',
    description:
      'Upgrade your digital infrastructure with scalable websites and custom web applications.',
    icon: Building2,
    gradient: 'from-[#0EA58A] to-[#2FD4B5]',
    shadow: 'shadow-[0_12px_22px_-6px_rgba(14,165,138,0.38)]',
    accent: 'text-[#0EA58A]',
  },
];

const portraits = [
  {
    src: '/images/audience-1.webp',
    alt: 'Startup founder partnering with Noxas for a new business website',
  },
  {
    src: '/images/audience-2.webp',
    alt: 'Small business owner growing online leads with modern website design',
  },
  {
    src: '/images/audience-3.webp',
    alt: 'Executive coach and consultant building a professional digital presence',
  },
  {
    src: '/images/audience-4.webp',
    alt: 'Established enterprise leader scaling custom web applications',
  },
];

function AudienceBlock({ segment, delay = 0 }) {
  const Icon = segment.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col items-start text-left pb-6 border-b border-[#E2DAC4]"
    >
      <div className="w-full flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span
            className={`relative inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br ${segment.gradient} ${segment.shadow} text-white shrink-0 transition-transform duration-300 group-hover:scale-105`}
          >
            <span
              className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-white/30 to-transparent border border-white/25"
              aria-hidden="true"
            />
            <Icon className="relative w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </span>

          <span className={`font-hero-display text-xl tracking-wider ${segment.accent} tabular-nums`}>
            {segment.number}
          </span>
        </div>

        <span
          className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-[#D8CFAF] to-transparent"
          aria-hidden="true"
        />
      </div>

      <h3 className="mt-5 font-hero-sans text-lg sm:text-xl font-bold text-[#09234D] tracking-tight">
        {segment.title}
      </h3>

      <p className="mt-2 font-hero-sans text-sm sm:text-[15px] leading-relaxed text-[#465773] max-w-md">
        {segment.description}
      </p>
    </motion.article>
  );
}

export default function AudienceSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="audience"
        aria-labelledby="audience-heading"
        className="relative w-full bg-[#F7F4EA] py-20 sm:py-24 lg:py-28 overflow-hidden font-hero-sans"
      >
        {/* Subtle warm-blue editorial glow */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[360px] rounded-full bg-[#087BFF]/[0.04] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
          {/* Centered Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto flex flex-col items-center"
          >
            <span className="font-hero-sans text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#087BFF]">
              WHO WE BUILD FOR
            </span>

            <h2
              id="audience-heading"
              className="mt-4 font-hero-display uppercase text-[42px] leading-[0.96] sm:text-[58px] lg:text-[68px] tracking-[0.02em] text-[#09234D]"
            >
              DIFFERENT BUSINESSES.{' '}
              <span className="text-[#087BFF]">SAME DIGITAL CHALLENGE.</span>
            </h2>

            <p className="mt-4 font-hero-sans text-sm sm:text-base text-[#465773] max-w-xl leading-relaxed">
              Whether you are launching a startup in India or scaling globally, our website
              development company builds digital solutions that help you grow.
            </p>
          </motion.div>

          {/* 2x2 Editorial Composition with Central Portraits */}
          <div className="mt-14 sm:mt-16 flex flex-col gap-12 sm:gap-14">
            {/* Top Pair */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 lg:gap-24">
              {topSegments.map((segment, index) => (
                <AudienceBlock
                  key={segment.number}
                  segment={segment}
                  delay={0.08 * index}
                />
              ))}
            </div>

            {/* Central Overlapping Portraits + Decorative Hairlines */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-4 py-2"
            >
              <div className="w-full flex items-center justify-center gap-4 sm:gap-8">
                <span
                  className="hidden sm:block h-px flex-1 bg-gradient-to-r from-transparent via-[#D5CCB0] to-[#087BFF]/45"
                  aria-hidden="true"
                />

                <div className="flex items-center justify-center -space-x-4 sm:-space-x-5">
                  {portraits.map((portrait, index) => (
                    <motion.div
                      key={portrait.alt}
                      initial={{ opacity: 0, scale: 0.88 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.12 + index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative hover:z-20 hover:-translate-y-1.5 transition-all duration-200"
                    >
                      <img
                        src={portrait.src}
                        width={96}
                        height={96}
                        loading="lazy"
                        decoding="async"
                        alt={portrait.alt}
                        className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full object-cover ring-4 ring-[#F7F4EA] shadow-[0_14px_30px_-8px_rgba(9,35,77,0.28)]"
                      />
                    </motion.div>
                  ))}
                </div>

                <span
                  className="hidden sm:block h-px flex-1 bg-gradient-to-l from-transparent via-[#D5CCB0] to-[#087BFF]/45"
                  aria-hidden="true"
                />
              </div>

              <p className="font-hero-sans text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#09234D] text-center">
                ONE DIGITAL PARTNER.{' '}
                <span className="text-[#087BFF]">ENDLESS POSSIBILITIES.</span>
              </p>
            </motion.div>

            {/* Bottom Pair */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 lg:gap-24">
              {bottomSegments.map((segment, index) => (
                <AudienceBlock
                  key={segment.number}
                  segment={segment}
                  delay={0.18 + 0.08 * index}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
