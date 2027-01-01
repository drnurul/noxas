'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import NoxasLogo from '@/components/NoxasLogo';

const navLinks = [
  { href: '/#home', id: 'home', label: 'Home' },
  { href: '/#services', id: 'services', label: 'Services' },
  { href: '/#portfolio', id: 'portfolio', label: 'Portfolio' },
  { href: '/#why-noxas', id: 'why-noxas', label: 'About' },
  { href: '/#testimonials', id: 'testimonials', label: 'Testimonials' },
  { href: '/#process', id: 'process', label: 'Process' },
  { href: '/blog', id: 'blog', label: 'Blog' },
  { href: '/#contact', id: 'contact', label: 'Contact' },
];

const observedSectionIds = [
  'home',
  'services',
  'portfolio',
  'why-noxas',
  'process',
  'testimonials',
  'contact',
];

export default function HeroNavbar({ alwaysSolid = false }) {
  const pathname = usePathname();
  const isBlogRoute = pathname?.startsWith('/blog');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState(isBlogRoute ? 'blog' : 'home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (isBlogRoute) {
      setActiveId('blog');
      return undefined;
    }
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const elements = observedSectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isBlogRoute]);

  const solidHeader = alwaysSolid || scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        solidHeader
          ? 'bg-[#053B96]/95 backdrop-blur-lg border-b border-white/15 shadow-lg shadow-[#031A46]/25'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-6 lg:px-10 ${
          solidHeader ? 'py-3.5' : 'py-5'
        } flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4 transition-all duration-300`}
      >
        <Link
          href="/#home"
          onClick={() => setMobileOpen(false)}
          aria-label="Noxas — Code. Create. Grow."
          className="inline-flex items-center text-white justify-self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg"
        >
          <NoxasLogo variant="onBlue" size="sm" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center justify-center gap-4 xl:gap-6"
        >
          {navLinks.map((link) => {
            const isActive = isBlogRoute ? link.id === 'blog' : activeId === link.id;
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative font-hero-sans text-sm font-medium transition-colors duration-150 py-1 px-0.5 whitespace-nowrap after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-[#AEE7FF] after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm ${
                  isActive
                    ? 'text-white after:w-full'
                    : 'text-white/85 hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end gap-3">
          <Link
            href="/#contact"
            className="group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#053D94] font-hero-sans text-sm font-semibold shadow-lg shadow-[#042A6B]/25 hover:bg-[#EAF6FF] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Get a Quote</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 text-white border border-white/30 hover:bg-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden mx-6 mb-4 rounded-2xl bg-[#042A6B]/95 backdrop-blur-lg border border-white/20 p-5 shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = isBlogRoute ? link.id === 'blog' : activeId === link.id;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`font-hero-sans text-sm font-medium py-2.5 px-2 rounded-lg border-b border-white/10 last:border-b-0 transition-colors ${
                      isActive
                        ? 'text-white bg-white/10'
                        : 'text-white/90 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#053D94] font-hero-sans text-sm font-semibold"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
