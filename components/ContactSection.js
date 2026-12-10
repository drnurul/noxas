'use client';

import { MotionConfig, motion } from 'framer-motion';
import { Code2, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { contactConfig } from '@/data/contact';
import ProjectInquiryForm from '@/components/ProjectInquiryForm';

const iconMap = {
  email: Mail,
  phone: Phone,
  location: MapPin,
};

export default function ContactSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative w-full bg-gradient-to-br from-[#0662E8] via-[#087BFF] to-[#25B8FF] py-20 sm:py-24 lg:py-28 overflow-hidden font-hero-sans text-white"
      >
        {/* Atmospheric gradient circles & subtle floating geometry */}
        <div
          className="pointer-events-none absolute -top-28 left-[-8%] w-[520px] h-[520px] rounded-full bg-[#6CD7FF]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 right-[-8%] w-[560px] h-[560px] rounded-full bg-[#0445A8]/40 blur-3xl"
          aria-hidden="true"
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [-7, 7, -7] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none hidden lg:block absolute top-14 right-[5%] w-20 h-20 rounded-2xl border border-white/20 bg-white/[0.06] rotate-12 backdrop-blur-sm"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute bottom-28 left-[4%] w-12 h-12 rounded-full border border-white/25 bg-white/[0.06]"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
          {/* Main Two-Column Conversion Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-start">
            {/* Left Column: Header, Editorial Copy, Unified Contact Panel & Code Accent */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex flex-col items-start"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25">
                <Sparkles className="w-3.5 h-3.5 text-[#9EE2FF]" aria-hidden="true" />
                <span className="font-hero-sans text-xs font-bold tracking-[0.2em] uppercase text-[#E0F5FF]">
                  LET&apos;S CONNECT
                </span>
              </div>

              <p className="mt-4 font-hero-sans text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#D8F3FF]">
                LET&apos;S TALK ABOUT YOUR PROJECT.
              </p>

              <h2
                id="contact-heading"
                className="mt-3 font-hero-display uppercase text-[42px] leading-[0.95] sm:text-[54px] lg:text-[60px] tracking-[0.02em] text-white drop-shadow-[0_6px_24px_rgba(4,42,107,0.28)]"
              >
                LET&apos;S BUILD SOMETHING THAT{' '}
                <span className="text-[#9EE2FF]">MOVES YOUR BUSINESS FORWARD.</span>
              </h2>

              <p className="mt-4 font-hero-sans text-sm sm:text-base text-white/90 leading-relaxed max-w-lg">
                Whether you need a brand-new website, a complete redesign, or a custom web
                application, we&apos;re ready to hear your ideas. Tell us about your project
                and let&apos;s explore what&apos;s possible.
              </p>

              {/* Highlighted Editorial Statement & Tagline */}
              <div className="mt-5 pl-4 border-l-2 border-[#9EE2FF]">
                <p className="font-hero-sans text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase text-[#9EE2FF]">
                  YOUR NEXT DIGITAL CHAPTER STARTS HERE.
                </p>
                <p className="mt-0.5 font-hero-sans text-[11px] font-medium tracking-[0.14em] uppercase text-white/80">
                  HAVE AN IDEA? LET&apos;S MAKE IT HAPPEN.
                </p>
              </div>

              {/* Unified Frosted Contact Info Card (non-clickable editable placeholders) */}
              <div className="mt-7 w-full rounded-3xl bg-[#052968]/60 backdrop-blur-md border border-white/20 shadow-xl shadow-[#031A46]/30 overflow-hidden">
                {/* Availability Header */}
                <div className="px-5 py-3.5 bg-white/[0.06] border-b border-white/15 flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-white">
                  <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                  </span>
                  <span>{contactConfig.availability}</span>
                </div>

                {/* Three Contact Info Blocks */}
                <div className="divide-y divide-white/15">
                  {contactConfig.channels.map((channel) => {
                    const Icon = iconMap[channel.id] || Mail;
                    const inner = (
                      <>
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/12 border border-white/20 text-[#9EE2FF] shrink-0">
                          <Icon className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-hero-sans text-[10px] font-bold tracking-[0.16em] uppercase text-[#9EE2FF]">
                              {channel.label}
                            </span>
                            <span className="font-hero-sans text-[10px] text-white/55">
                              {channel.note}
                            </span>
                          </div>
                          <div className="mt-0.5 font-hero-sans text-sm sm:text-[15px] font-semibold text-white truncate">
                            {channel.value}
                          </div>
                        </div>
                      </>
                    );

                    if (channel.href) {
                      return (
                        <a
                          key={channel.id}
                          href={channel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-4 flex items-center gap-4 hover:bg-white/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#9EE2FF]"
                        >
                          {inner}
                        </a>
                      );
                    }

                    return (
                      <div
                        key={channel.id}
                        className="px-5 py-4 flex items-center gap-4"
                      >
                        {inner}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Compact Abstract Code Accent */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-5 w-full rounded-2xl bg-[#0A1733]/85 backdrop-blur-md border border-white/20 px-4 py-3 shadow-lg flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#087BFF]/20 border border-[#25B8FF]/30 text-[#7DD8FF] shrink-0">
                    <Code2 className="w-4 h-4" />
                  </span>
                  <code className="font-mono text-[11px] text-white/85 truncate">
                    <span className="text-[#5CC8FF]">launch</span>({`{ studio: 'Noxas' }`})
                  </code>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/30 font-mono text-[10px] text-emerald-300 shrink-0">
                  ready
                </span>
              </motion.div>
            </motion.div>

            {/* Right Column: Warm Cream Project Inquiry Form Panel */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <ProjectInquiryForm />
            </motion.div>
          </div>

          {/* Final Closing Statement */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 sm:mt-20 pt-12 border-t border-white/20 text-center max-w-2xl mx-auto"
          >
            <h3 className="font-hero-display uppercase text-[36px] leading-[0.96] sm:text-[50px] lg:text-[56px] tracking-[0.02em] text-white">
              GOOD IDEAS DESERVE{' '}
              <span className="text-[#9EE2FF]">GREAT EXECUTION.</span>
            </h3>
            <p className="mt-3 font-hero-sans text-sm sm:text-base text-white/90 leading-relaxed">
              Let&apos;s turn your vision into a digital experience that makes an impact.
            </p>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
