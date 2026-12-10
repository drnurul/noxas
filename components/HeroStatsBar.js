'use client';

import { motion } from 'framer-motion';
import { Award, FolderCheck, Headphones, Users } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '500+',
    title: 'Clients',
    subtitle: 'Trusted by businesses',
  },
  {
    icon: FolderCheck,
    value: '1.5K+',
    title: 'Projects',
    subtitle: 'Projects Delivered',
  },
  {
    icon: Award,
    value: '99%',
    title: 'Satisfaction',
    subtitle: 'Client Satisfaction',
  },
  {
    icon: Headphones,
    value: '24/7',
    title: 'Support',
    subtitle: 'Always Here to Help',
  },
];

export default function HeroStatsBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 mt-10 lg:mt-12 rounded-2xl bg-[#04235A]/72 backdrop-blur-xl border border-white/20 shadow-[0_24px_56px_-12px_rgba(3,23,64,0.48)]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/20">
        {stats.map((item, idx) => {
          const Icon = item.icon;
          const tabletDividerClass =
            idx % 2 === 1 ? 'sm:border-l sm:border-white/20 lg:border-l-0' : '';
          const tabletTopBorderClass =
            idx >= 2 ? 'sm:border-t sm:border-white/20 lg:border-t-0' : '';

          return (
            <div
              key={item.title}
              className={`flex items-center gap-4 px-6 py-5 sm:py-6 ${tabletDividerClass} ${tabletTopBorderClass}`}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 border border-white/20 text-white shrink-0 shadow-inner">
                <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className="font-hero-display text-3xl tracking-wide text-white leading-none tabular-nums">
                    {item.value}
                  </span>
                  <span className="font-hero-sans text-sm sm:text-[15px] font-semibold text-[#9CE0FF]">
                    {item.title}
                  </span>
                </div>
                <span className="font-hero-sans text-xs sm:text-[13px] text-white/80 mt-1 truncate">
                  {item.subtitle}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
