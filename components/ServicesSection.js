'use client';

import { MotionConfig, motion } from 'framer-motion';
import { AppWindow, ArrowRight, ArrowUpRight, CloudCog, Code2, Palette } from 'lucide-react';

const services = [
  {
    number: '01',
    title: 'Website Development',
    description:
      'Fast, responsive business website development and e-commerce website solutions built to perform.',
    icon: Code2,
    iconGradient: 'from-[#087BFF] to-[#25B8FF]',
    iconShadow: 'shadow-[0_14px_26px_-6px_rgba(8,123,255,0.45)]',
    accentBorder: 'group-hover:border-[#087BFF]/40',
    accentArrow: 'group-hover:bg-[#087BFF] group-hover:text-white group-hover:border-[#087BFF]',
    numberColor: 'text-[#087BFF]',
  },
  {
    number: '02',
    title: 'Web Application Development',
    description:
      'Custom web development and scalable React web applications engineered around your business goals.',
    icon: AppWindow,
    iconGradient: 'from-[#6344F5] to-[#8F7BFF]',
    iconShadow: 'shadow-[0_14px_26px_-6px_rgba(99,68,245,0.42)]',
    accentBorder: 'group-hover:border-[#6344F5]/40',
    accentArrow: 'group-hover:bg-[#6344F5] group-hover:text-white group-hover:border-[#6344F5]',
    numberColor: 'text-[#6344F5]',
  },
  {
    number: '03',
    title: 'UI/UX Design',
    description:
      'Professional website design and intuitive UI/UX design services that turn visitors into customers.',
    icon: Palette,
    iconGradient: 'from-[#FF5C39] to-[#FF9457]',
    iconShadow: 'shadow-[0_14px_26px_-6px_rgba(255,92,57,0.42)]',
    accentBorder: 'group-hover:border-[#FF5C39]/40',
    accentArrow: 'group-hover:bg-[#FF5C39] group-hover:text-white group-hover:border-[#FF5C39]',
    numberColor: 'text-[#FF5C39]',
  },
  {
    number: '04',
    title: 'Website Maintenance',
    description:
      'Reliable updates, security monitoring, speed optimization, and ongoing technical support.',
    icon: CloudCog,
    iconGradient: 'from-[#0EA58A] to-[#2FD4B5]',
    iconShadow: 'shadow-[0_14px_26px_-6px_rgba(14,165,138,0.42)]',
    accentBorder: 'group-hover:border-[#0EA58A]/40',
    accentArrow: 'group-hover:bg-[#0EA58A] group-hover:text-white group-hover:border-[#0EA58A]',
    numberColor: 'text-[#0EA58A]',
  },
];

export default function ServicesSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="services"
        aria-labelledby="services-heading"
        className="relative w-full bg-[#F7F4EA] py-20 sm:py-24 lg:py-28 overflow-hidden font-hero-sans"
      >
        {/* Subtle warm atmospheric accent for depth */}
        <div
          className="pointer-events-none absolute -top-24 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#087BFF]/[0.04] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-10 xl:gap-12 items-center">
            {/* Left Side (40% width on desktop) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start"
            >
              <span className="font-hero-sans text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#087BFF]">
                — OUR SERVICES —
              </span>

              <h2
                id="services-heading"
                className="mt-4 font-hero-display uppercase text-[44px] leading-[0.96] sm:text-[56px] xl:text-[64px] xl:leading-[0.95] tracking-[0.015em] text-[#09234D]"
              >
                END-TO-END{' '}
                <span className="text-[#087BFF]">WEB DEVELOPMENT</span>{' '}
                SOLUTIONS
              </h2>

              <p className="mt-5 font-hero-sans text-sm sm:text-base text-[#3E4E68] leading-relaxed max-w-md">
                From concept to launch, we deliver custom website development services, UI/UX
                design, and e-commerce solutions that help businesses in India and worldwide
                grow online.
              </p>

              <a
                href="#portfolio"
                className="group mt-8 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#087BFF] text-white font-hero-sans text-sm sm:text-base font-semibold shadow-lg shadow-[#087BFF]/25 hover:bg-[#0566D6] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#087BFF]/30 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EA]"
              >
                <span>Explore Our Portfolio</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* Right Side (60% width on desktop) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 xl:gap-4 items-stretch">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.article
                    key={service.number}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 * index,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`group relative h-full flex flex-col justify-between rounded-2xl bg-[#FFFDF9] border border-[#E6E0CE] p-6 xl:p-5 shadow-[0_12px_30px_-10px_rgba(9,35,77,0.08)] hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-12px_rgba(9,35,77,0.16)] transition-all duration-300 ${service.accentBorder}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        {/* Colorful 3D-style gradient icon tile */}
                        <div
                          className={`relative inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${service.iconGradient} ${service.iconShadow} text-white shrink-0 transition-transform duration-300 group-hover:scale-105`}
                        >
                          <span
                            className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/35 via-white/5 to-transparent border border-white/30"
                            aria-hidden="true"
                          />
                          <Icon className="relative w-5 h-5" strokeWidth={2} aria-hidden="true" />
                        </div>

                        <span
                          className={`font-hero-display text-lg tracking-wider ${service.numberColor} opacity-80 tabular-nums`}
                        >
                          {service.number}
                        </span>
                      </div>

                      <h3 className="mt-5 font-hero-sans text-[17px] xl:text-[16px] font-bold leading-snug text-[#09234D]">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 font-hero-sans text-[13px] leading-relaxed text-[#4C5C75]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-3 border-t border-[#EFEAD9] flex items-center justify-end">
                      <a
                        href="#contact"
                        aria-label={`Request a quote for ${service.title}`}
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#DCE2EC] bg-white text-[#09234D] transition-all duration-200 ${service.accentArrow}`}
                      >
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
