'use client';

import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';

function EcommerceMockup() {
  return (
    <div className="w-full h-full bg-[#FAF8F3] text-[#111827] flex flex-col">
      {/* Mini site header */}
      <div className="px-3.5 py-2 flex items-center justify-between border-b border-[#E7E2D8] bg-white">
        <span className="font-hero-display text-xs tracking-widest text-[#09234D]">ATELIER</span>
        <div className="hidden sm:flex items-center gap-3 text-[9px] font-medium text-[#6B7280]">
          <span className="text-[#09234D] font-semibold">Drops</span>
          <span>Footwear</span>
          <span>Studio</span>
        </div>
        <div className="flex items-center gap-2 text-[#09234D]">
          <Search className="w-3 h-3" aria-hidden="true" />
          <div className="relative">
            <ShoppingBag className="w-3 h-3" aria-hidden="true" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#087BFF] text-white text-[6px] font-bold flex items-center justify-center">
              2
            </span>
          </div>
        </div>
      </div>

      {/* Hero banner */}
      <div className="relative h-[54%] overflow-hidden">
        <img
          src="/images/portfolio-ecommerce.webp"
          width={800}
          height={450}
          loading="lazy"
          decoding="async"
          alt="E-commerce website design showcase featuring white and cobalt-blue sneakers on a studio podium"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09234D]/80 via-[#09234D]/15 to-transparent" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2 text-white">
          <div>
            <span className="inline-block px-1.5 py-0.5 rounded bg-[#087BFF] text-[7px] font-bold uppercase tracking-wider">
              New Drop
            </span>
            <div className="mt-1 text-xs font-bold leading-tight">Cobalt Edition 04</div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-white text-[#09234D] text-[8px] font-bold shrink-0">
            Shop Now
          </span>
        </div>
      </div>

      {/* Product shelf */}
      <div className="flex-1 p-3 grid grid-cols-3 gap-2">
        {[
          { name: 'Apex Low', price: '$165', tag: 'White / Blue' },
          { name: 'Aero Runner', price: '$190', tag: 'Limited' },
          { name: 'Court Knit', price: '$140', tag: 'Classic' },
        ].map((item) => (
          <div
            key={item.name}
            className="rounded-lg bg-white border border-[#EAE5DA] p-2 flex flex-col justify-between"
          >
            <div className="h-7 rounded bg-gradient-to-br from-[#EEF4FF] to-[#DBEAFE] flex items-center justify-center">
              <span className="w-5 h-2 rounded-full bg-[#087BFF]/80" />
            </div>
            <div className="mt-1.5">
              <div className="text-[8px] font-bold text-[#09234D] truncate">{item.name}</div>
              <div className="flex items-center justify-between text-[7px] text-[#6B7280] mt-0.5">
                <span>{item.tag}</span>
                <span className="font-bold text-[#087BFF]">{item.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CorporateMockup() {
  return (
    <div className="w-full h-full bg-white text-[#09234D] flex flex-col">
      <div className="px-3.5 py-2 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-[#087BFF] inline-block" />
          <span className="text-[10px] font-bold tracking-tight">MERIDIAN</span>
        </div>
        <div className="flex items-center gap-2 text-[8px] text-slate-500 font-medium">
          <span>Advisory</span>
          <span>Global</span>
          <span className="px-2 py-0.5 rounded-full bg-[#09234D] text-white font-semibold">
            Contact
          </span>
        </div>
      </div>

      <div className="relative h-[58%] overflow-hidden">
        <img
          src="/images/portfolio-corporate.webp"
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          alt="Corporate business website design showcase featuring a modern glass skyscraper facade"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061A3A]/90 via-[#061A3A]/55 to-transparent" />
        <div className="absolute inset-0 p-3.5 flex flex-col justify-center max-w-[75%] text-white">
          <span className="text-[7px] font-semibold uppercase tracking-[0.18em] text-[#7DD8FF]">
            Enterprise Strategy
          </span>
          <div className="mt-1 text-sm font-bold leading-tight">
            Capital Architecture for Global Teams
          </div>
          <span className="mt-2 inline-flex w-fit px-2.5 py-1 rounded-full bg-[#087BFF] text-[8px] font-semibold">
            Partner With Us
          </span>
        </div>
      </div>

      <div className="flex-1 p-3 bg-[#F6F8FC] grid grid-cols-3 gap-2">
        {[
          { stat: '$4.2B', label: 'Assets Advised' },
          { stat: '24', label: 'Global Offices' },
          { stat: '98%', label: 'Client Retention' },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col justify-center"
          >
            <span className="text-xs font-extrabold text-[#087BFF]">{metric.stat}</span>
            <span className="text-[7px] font-medium text-slate-500 mt-0.5">{metric.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SaasMockup() {
  return (
    <div className="w-full h-full bg-[#091224] text-white flex flex-col">
      {/* Top workspace bar */}
      <div className="px-3.5 py-2 flex items-center justify-between border-b border-white/10 bg-[#0D1930]">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-md bg-gradient-to-br from-[#087BFF] to-[#25B8FF] inline-block" />
          <span className="text-[10px] font-bold tracking-tight">PulseFlow AI</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-full bg-[#087BFF]/20 border border-[#25B8FF]/30 text-[7px] font-semibold text-[#7DD8FF]">
            Live Telemetry
          </span>
          <span className="w-4 h-4 rounded-full bg-gradient-to-br from-[#25B8FF] to-[#6366F1]" />
        </div>
      </div>

      <div className="flex-1 p-3 flex flex-col gap-2.5">
        {/* KPI Row */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-white/[0.06] border border-white/10 p-2">
            <div className="text-[7px] text-white/60">Monthly Revenue</div>
            <div className="mt-0.5 flex items-baseline gap-1">
              <span className="text-xs font-bold text-white">$148.4K</span>
              <span className="text-[7px] font-semibold text-[#4ADE80]">+28%</span>
            </div>
          </div>
          <div className="rounded-lg bg-white/[0.06] border border-white/10 p-2">
            <div className="text-[7px] text-white/60">Active Workspaces</div>
            <div className="mt-0.5 flex items-baseline gap-1">
              <span className="text-xs font-bold text-white">14,290</span>
              <span className="text-[7px] font-semibold text-[#7DD8FF]">+12%</span>
            </div>
          </div>
          <div className="rounded-lg bg-white/[0.06] border border-white/10 p-2">
            <div className="text-[7px] text-white/60">Edge Latency</div>
            <div className="mt-0.5 flex items-baseline gap-1">
              <span className="text-xs font-bold text-white">18ms</span>
              <span className="text-[7px] font-semibold text-[#4ADE80]">99.9%</span>
            </div>
          </div>
        </div>

        {/* Analytics Chart Card */}
        <div className="flex-1 rounded-xl bg-white/[0.04] border border-white/10 p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-3 h-3 text-[#25B8FF]" aria-hidden="true" />
              <span className="text-[9px] font-semibold text-white/90">Conversion Velocity</span>
            </div>
            <span className="text-[7px] text-white/55">Last 30 days</span>
          </div>

          <svg viewBox="0 0 260 72" fill="none" className="w-full h-16 mt-1">
            <defs>
              <linearGradient id="noxas-saas-area" x1="0" y1="0" x2="0" y2="72" gradientUnits="userSpaceOnUse">
                <stop stopColor="#25B8FF" stopOpacity="0.45" />
                <stop offset="1" stopColor="#087BFF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="18" x2="260" y2="18" stroke="white" strokeOpacity="0.07" />
            <line x1="0" y1="38" x2="260" y2="38" stroke="white" strokeOpacity="0.07" />
            <line x1="0" y1="58" x2="260" y2="58" stroke="white" strokeOpacity="0.07" />
            <path
              d="M0 56 C32 52, 48 38, 76 40 C104 42, 122 24, 150 28 C178 32, 198 14, 224 16 C240 17, 250 8, 260 6 L260 72 L0 72 Z"
              fill="url(#noxas-saas-area)"
            />
            <path
              d="M0 56 C32 52, 48 38, 76 40 C104 42, 122 24, 150 28 C178 32, 198 14, 224 16 C240 17, 250 8, 260 6"
              stroke="#4FD1FF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="224" cy="16" r="3" fill="#FFFFFF" stroke="#087BFF" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function TravelMockup() {
  return (
    <div className="w-full h-full bg-[#FDFCF9] text-[#09234D] flex flex-col">
      <div className="relative h-[62%] overflow-hidden">
        <img
          src="/images/portfolio-travel.webp"
          width={800}
          height={450}
          loading="lazy"
          decoding="async"
          alt="Travel booking website design showcase featuring the Amalfi Coast cliffside bay at golden hour"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071F45]/85 via-[#071F45]/20 to-[#071F45]/35" />

        <div className="absolute top-2.5 inset-x-3 flex items-center justify-between text-white">
          <span className="text-[9px] font-bold tracking-wider uppercase">Solis Voyage</span>
          <span className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-[7px] font-semibold">
            Curated Stays
          </span>
        </div>

        <div className="absolute bottom-2.5 inset-x-3 text-white">
          <div className="text-xs font-bold leading-tight">Escape to the Amalfi Coast</div>
          <div className="mt-1.5 rounded-full bg-white/95 text-[#09234D] px-2.5 py-1 flex items-center justify-between gap-2 shadow-md">
            <span className="text-[7px] font-semibold truncate">Positano · Jul 14–21 · 2 Guests</span>
            <span className="px-2 py-0.5 rounded-full bg-[#087BFF] text-white text-[7px] font-bold shrink-0">
              Book
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 p-3 grid grid-cols-2 gap-2">
        {[
          { place: 'Ravello Cliff Villa', price: '$420/nt', rating: '4.9' },
          { place: 'Capri Azure Suite', price: '$360/nt', rating: '5.0' },
        ].map((stay) => (
          <div
            key={stay.place}
            className="rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-bold text-[#09234D] truncate">{stay.place}</span>
              <span className="inline-flex items-center gap-0.5 text-[7px] font-bold text-[#F59E0B]">
                <Star className="w-2.5 h-2.5 fill-[#F59E0B]" aria-hidden="true" />
                {stay.rating}
              </span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[7px] text-slate-500">
              <span>Ocean View</span>
              <span className="font-bold text-[#087BFF]">{stay.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WebAppMockup() {
  return (
    <div className="w-full h-full bg-[#F1F6FF] text-[#09234D] flex flex-col">
      <div className="px-3.5 py-2 flex items-center justify-between bg-white border-b border-[#DCE7FB]">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-[#087BFF]" aria-hidden="true" />
          <span className="text-[10px] font-bold">Kestrel Workspace</span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#E6F2FF] text-[#087BFF] text-[7px] font-bold">
          Responsive Sync
        </span>
      </div>

      <div className="flex-1 p-3 grid grid-cols-[1.35fr_0.85fr] gap-2.5 items-stretch">
        {/* Desktop App Panel */}
        <div className="rounded-xl bg-white border border-[#DCE7FB] p-2.5 flex flex-col justify-between shadow-sm">
          <div>
            <div className="text-[8px] font-bold text-[#09234D]">Sprint Roadmap</div>
            <div className="mt-2 space-y-1.5">
              {[
                { label: 'Design Tokens', pct: '100%', color: 'bg-[#0EA58A]' },
                { label: 'Checkout API', pct: '82%', color: 'bg-[#087BFF]' },
                { label: 'Mobile QA', pct: '64%', color: 'bg-[#6344F5]' },
              ].map((task) => (
                <div key={task.label}>
                  <div className="flex justify-between text-[7px] font-semibold text-slate-600 mb-0.5">
                    <span>{task.label}</span>
                    <span>{task.pct}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div className={`h-full rounded-full ${task.color}`} style={{ width: task.pct }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[7px] text-slate-500">
            <span>12 Active Tasks</span>
            <span className="font-bold text-[#087BFF]">v4.2 Live</span>
          </div>
        </div>

        {/* Embedded Mobile App Frame */}
        <div className="rounded-xl bg-[#09234D] p-2 text-white flex flex-col justify-between shadow-md">
          <div className="mx-auto w-7 h-1 rounded-full bg-white/25" />
          <div className="mt-1.5 rounded-lg bg-gradient-to-br from-[#087BFF] to-[#25B8FF] p-2">
            <div className="text-[7px] uppercase tracking-wider text-white/80">Mobile</div>
            <div className="text-[10px] font-bold leading-tight mt-0.5">99.8%</div>
            <div className="text-[6.5px] text-white/85">Sync Health</div>
          </div>
          <div className="space-y-1 mt-1.5">
            <div className="h-2 rounded bg-white/15" />
            <div className="h-2 w-3/4 rounded bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

const projects = [
  {
    id: '01',
    title: 'E-Commerce Store',
    category: 'E-Commerce Website',
    url: 'atelier-kicks.com',
    renderMockup: () => <EcommerceMockup />,
  },
  {
    id: '02',
    title: 'Business Website',
    category: 'Corporate Website',
    url: 'meridiancap.io',
    renderMockup: () => <CorporateMockup />,
  },
  {
    id: '03',
    title: 'SaaS Platform',
    category: 'SaaS Platform',
    url: 'app.pulseflow.ai',
    renderMockup: () => <SaasMockup />,
  },
  {
    id: '04',
    title: 'Travel Website',
    category: 'Travel Website',
    url: 'solisvoyage.com',
    renderMockup: () => <TravelMockup />,
  },
  {
    id: '05',
    title: 'Custom Web App',
    category: 'Web Application',
    url: 'workspace.kestrel.dev',
    renderMockup: () => <WebAppMockup />,
  },
];

function getCyclicOffset(index, activeIndex, total) {
  let diff = (index - activeIndex + total) % total;
  if (diff > Math.floor(total / 2)) diff -= total;
  return diff;
}

export default function PortfolioSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [tier, setTier] = useState('desktop');

  useEffect(() => {
    const updateTier = () => {
      if (window.innerWidth < 768) {
        setTier('mobile');
      } else if (window.innerWidth < 1024) {
        setTier('tablet');
      } else if (window.innerWidth < 1280) {
        setTier('lg');
      } else {
        setTier('desktop');
      }
    };
    updateTier();
    window.addEventListener('resize', updateTier);
    return () => window.removeEventListener('resize', updateTier);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const getCardStyle = (offset) => {
    if (tier === 'mobile') {
      if (offset === 0) {
        return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
      }
      return {
        x: offset < 0 ? -320 : 320,
        y: 12,
        scale: 0.85,
        rotate: offset < 0 ? -4 : 4,
        opacity: 0,
        zIndex: 5,
      };
    }

    if (tier === 'tablet') {
      if (offset === 0) {
        return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
      }
      if (Math.abs(offset) === 1) {
        return {
          x: offset * 210,
          y: 18,
          scale: 0.86,
          rotate: offset * 4.5,
          opacity: 0.92,
          zIndex: 20,
        };
      }
      return {
        x: offset * 320,
        y: 32,
        scale: 0.72,
        rotate: offset * 7,
        opacity: 0,
        zIndex: 5,
      };
    }

    if (tier === 'lg') {
      if (offset === 0) {
        return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
      }
      if (Math.abs(offset) === 1) {
        return {
          x: offset * 185,
          y: 18,
          scale: 0.87,
          rotate: offset * 4,
          opacity: 0.95,
          zIndex: 20,
        };
      }
      return {
        x: offset * 340,
        y: 36,
        scale: 0.76,
        rotate: offset * 7.5,
        opacity: 0.86,
        zIndex: 10,
      };
    }

    // Desktop (xl+): 5 layered cards visible simultaneously
    if (offset === 0) {
      return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
    }
    if (Math.abs(offset) === 1) {
      return {
        x: offset * 230,
        y: 18,
        scale: 0.88,
        rotate: offset * 4,
        opacity: 0.95,
        zIndex: 20,
      };
    }
    return {
      x: offset * 425,
      y: 36,
      scale: 0.77,
      rotate: offset * 7.5,
      opacity: 0.86,
      zIndex: 10,
    };
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="portfolio"
        aria-labelledby="portfolio-heading"
        className="relative w-full bg-gradient-to-b from-[#087BFF] via-[#0B8CF7] to-[#159FEF] py-20 sm:py-24 lg:py-28 overflow-hidden font-hero-sans text-white"
      >
        {/* Ambient radial highlights */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#6CD7FF]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#0558BF]/45 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          {/* Centered Heading */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto flex flex-col items-center"
          >
            <span className="font-hero-sans text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#D8F3FF]">
              — OUR PORTFOLIO —
            </span>

            <h2
              id="portfolio-heading"
              className="mt-4 font-hero-display uppercase text-[44px] leading-[0.96] sm:text-[60px] lg:text-[72px] tracking-[0.02em] text-white drop-shadow-[0_6px_24px_rgba(4,42,107,0.28)]"
            >
              EXPLORE OUR LATEST PROJECTS
            </h2>

            <p className="mt-4 font-hero-sans text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
              From stunning websites to powerful web applications, we create digital
              experiences that make businesses stand out.
            </p>
          </motion.div>

          {/* Interactive Layered Carousel Stage */}
          <div className="relative mt-12 sm:mt-14">
            {/* Previous Arrow */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-40 inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#087BFF] border border-white/35 backdrop-blur-md shadow-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
            </button>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-40 inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#087BFF] border border-white/35 backdrop-blur-md shadow-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
            </button>

            {/* Cards Stage */}
            <motion.div
              drag={tier === 'mobile' ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (tier !== 'mobile') return;
                if (info.offset.x < -45) handleNext();
                if (info.offset.x > 45) handlePrev();
              }}
              className="relative mx-auto h-[370px] sm:h-[410px] lg:h-[440px] flex items-center justify-center touch-pan-y select-none"
            >
              {projects.map((project, index) => {
                const offset = getCyclicOffset(index, activeIndex, projects.length);
                const target = getCardStyle(offset);
                const isCenter = offset === 0;
                const isHidden =
                  (tier === 'mobile' && offset !== 0) ||
                  (tier === 'tablet' && Math.abs(offset) > 1);

                return (
                  <motion.div
                    key={project.id}
                    initial={false}
                    animate={{
                      x: target.x,
                      y: target.y,
                      scale: target.scale,
                      rotate: target.rotate,
                      opacity: target.opacity,
                    }}
                    whileHover={!isHidden ? { y: target.y - 10 } : undefined}
                    transition={{
                      type: 'spring',
                      stiffness: 260,
                      damping: 26,
                    }}
                    style={{ zIndex: target.zIndex }}
                    onClick={() => {
                      if (!isCenter && !isHidden) setActiveIndex(index);
                    }}
                    className={`absolute w-[290px] sm:w-[350px] lg:w-[375px] xl:w-[405px] ${
                      isHidden ? 'pointer-events-none' : isCenter ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <div
                      className={`rounded-2xl overflow-hidden bg-white transition-shadow duration-300 ${
                        isCenter
                          ? 'ring-2 ring-white shadow-[0_32px_70px_-14px_rgba(3,23,64,0.58)]'
                          : 'ring-1 ring-white/40 shadow-[0_24px_50px_-14px_rgba(3,23,64,0.45)]'
                      }`}
                    >
                      {/* Realistic Browser Top Chrome */}
                      <div className="px-3.5 py-2.5 bg-[#F1F5F9] border-b border-slate-200 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                        </div>

                        <div className="flex-1 max-w-[185px] mx-auto px-2.5 py-0.5 rounded-md bg-white border border-slate-200/80 flex items-center justify-center gap-1 text-[9px] font-mono text-slate-500 truncate">
                          <Lock className="w-2.5 h-2.5 text-emerald-500 shrink-0" aria-hidden="true" />
                          <span className="truncate">{project.url}</span>
                        </div>

                        <span className="text-[9px] font-bold text-[#087BFF] shrink-0">
                          {project.id}
                        </span>
                      </div>

                      {/* Website Preview Viewport */}
                      <div className="h-[225px] sm:h-[255px] lg:h-[275px] w-full overflow-hidden">
                        {project.renderMockup()}
                      </div>

                      {/* Project Name Footer */}
                      <div className="px-4 py-3 bg-[#062458] text-white flex items-center justify-between gap-3">
                        <div className="flex flex-col">
                          <h3 className="font-hero-sans text-sm sm:text-[15px] font-bold tracking-tight text-white">
                            {project.title}
                          </h3>
                          <span className="font-hero-sans text-[11px] text-[#9EE2FF]">
                            {project.category}
                          </span>
                        </div>
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/10 border border-white/20 text-white">
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Pagination Indicators */}
            <div
              className="mt-6 flex items-center justify-center gap-2.5"
              role="tablist"
              aria-label="Select portfolio project"
            >
              {projects.map((project, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`View ${project.title}`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      active ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Centered Bottom CTA */}
          <div className="mt-10 flex justify-center">
            <a
              href="#work"
              className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-[#087BFF] font-hero-sans text-sm sm:text-base font-semibold shadow-xl shadow-[#03255E]/25 hover:bg-[#EAF6FF] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>View All Projects</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
