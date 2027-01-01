'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock, Menu, Search, X } from 'lucide-react';
import NoxasLogo from '@/components/NoxasLogo';
import BlogCoverImage from '@/components/blog/BlogCoverImage';
import { formatBlogDate } from '@/lib/blog/utils';

const editorialNavItems = [
  { label: 'Home', href: '/', type: 'route' },
  { label: 'AI', category: 'Artificial Intelligence', type: 'filter' },
  { label: 'Technology', category: 'Technology', type: 'filter' },
  { label: 'Development', category: 'Development', type: 'filter' },
  { label: 'Startups', category: 'Startups', type: 'filter' },
  { label: 'Insights', category: 'All Stories', type: 'filter' },
];

export default function BlogEditorialNavbar({
  posts = [],
  activeCategory = 'All Stories',
  onSelectCategory,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [overlayQuery, setOverlayQuery] = useState('');
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = overlayQuery.trim().toLowerCase();
    if (!q) return posts.slice(0, 5);
    return posts
      .filter((post) => {
        const haystack = [
          post.title,
          post.excerpt,
          post.category,
          post.author?.name,
          ...(post.tags || []),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, 6);
  }, [posts, overlayQuery]);

  const handleCategoryClick = (categoryName) => {
    setMobileOpen(false);
    if (onSelectCategory) {
      onSelectCategory(categoryName);
    }
    const target = document.getElementById('the-latest');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubscribeScroll = () => {
    setMobileOpen(false);
    const target = document.getElementById('newsletter');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#091224]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Left: NOXAS Logo */}
          <Link
            href="/"
            aria-label="NOXAS Home"
            className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65C5FF] rounded-lg"
          >
            <NoxasLogo variant="onDark" size="sm" />
          </Link>

          {/* Center: Editorial Publication Navigation */}
          <nav
            aria-label="Editorial sections"
            className="hidden lg:flex items-center justify-center gap-6 xl:gap-8"
          >
            {editorialNavItems.map((item) => {
              if (item.type === 'route') {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="font-inter text-[13px] font-medium text-[#DCEEFF]/80 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65C5FF] rounded-sm"
                  >
                    {item.label}
                  </Link>
                );
              }

              const isActive = activeCategory === item.category;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleCategoryClick(item.category)}
                  className={`relative py-1 font-inter text-[13px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65C5FF] rounded-sm ${
                    isActive ? 'text-white' : 'text-[#DCEEFF]/80 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#176BFF] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Right: Search + Subscribe */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search articles"
              title="Search articles (Ctrl+K)"
              className="inline-flex items-center justify-center gap-2 w-10 h-10 sm:w-auto sm:px-3.5 sm:h-9 rounded-lg bg-white/[0.06] border border-white/15 text-[#DCEEFF] hover:text-white hover:border-[#65C5FF]/50 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65C5FF]"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="hidden xl:inline font-inter text-xs font-medium text-[#DCEEFF]/75">
                Search
              </span>
            </button>

            <button
              type="button"
              onClick={handleSubscribeScroll}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#176BFF] text-white font-inter text-xs sm:text-[13px] font-semibold hover:bg-[#2B7AFF] transition-colors shadow-sm shadow-[#176BFF]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Subscribe</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/[0.08] border border-white/15 text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65C5FF]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0B152C] px-5 py-4">
            <nav aria-label="Mobile editorial navigation" className="flex flex-col gap-1">
              {editorialNavItems.map((item) =>
                item.type === 'route' ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 rounded-lg font-inter text-sm font-medium text-[#DCEEFF] hover:bg-white/10 hover:text-white"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleCategoryClick(item.category)}
                    className={`text-left px-3 py-2.5 rounded-lg font-inter text-sm font-medium transition-colors ${
                      activeCategory === item.category
                        ? 'bg-[#176BFF]/25 text-white border-l-2 border-[#176BFF]'
                        : 'text-[#DCEEFF] hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              )}
              <button
                type="button"
                onClick={handleSubscribeScroll}
                className="mt-3 w-full py-2.5 rounded-lg bg-[#176BFF] text-white font-inter text-sm font-semibold"
              >
                Subscribe to NOXAS Journal
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search technology and AI articles"
          className="fixed inset-0 z-50 bg-[#050B18]/80 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-xl bg-[#0D1830] border border-white/15 shadow-2xl overflow-hidden text-white"
          >
            <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-white/10">
              <Search className="w-5 h-5 text-[#65C5FF] shrink-0" aria-hidden="true" />
              <label htmlFor="editorial-overlay-search" className="sr-only">
                Search stories
              </label>
              <input
                ref={searchInputRef}
                id="editorial-overlay-search"
                type="search"
                value={overlayQuery}
                onChange={(e) => setOverlayQuery(e.target.value)}
                placeholder="Search AI agents, Next.js, SaaS, startups, SEO..."
                className="flex-1 bg-transparent font-inter text-sm sm:text-base text-white placeholder:text-[#DCEEFF]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#DCEEFF]/70 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-white/10">
              <div className="px-5 py-2.5 text-[11px] font-inter font-bold uppercase tracking-[0.16em] text-[#65C5FF]">
                {overlayQuery.trim()
                  ? `${searchResults.length} matching ${
                      searchResults.length === 1 ? 'story' : 'stories'
                    }`
                  : 'Recommended Stories'}
              </div>

              {searchResults.length > 0 ? (
                searchResults.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.06] transition-colors group"
                  >
                    <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-[#101C38] shrink-0 border border-white/10">
                      <BlogCoverImage
                        src={post.coverImage}
                        alt={post.coverAlt || post.title}
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2.5 text-[11px] font-inter text-[#65C5FF] font-semibold uppercase tracking-wider">
                        <span>{post.category}</span>
                        <span className="text-white/30">•</span>
                        <span className="text-[#DCEEFF]/65 font-normal inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          {post.readingTime?.text}
                        </span>
                      </div>
                      <div className="mt-0.5 font-inter text-sm font-semibold text-white group-hover:text-[#65C5FF] transition-colors line-clamp-1">
                        {post.title}
                      </div>
                      <div className="text-[11px] font-inter text-[#DCEEFF]/60 inline-flex items-center gap-1 mt-0.5">
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        <span>{formatBlogDate(post.publishedAt)}</span>
                      </div>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-[#DCEEFF]/50 group-hover:text-[#65C5FF] group-hover:translate-x-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                ))
              ) : (
                <div className="px-5 py-8 text-center font-inter text-sm text-[#DCEEFF]/70">
                  No articles matched &ldquo;{overlayQuery.trim()}&rdquo;.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
