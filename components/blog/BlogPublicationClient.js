'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Cpu,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import BlogEditorialNavbar from '@/components/blog/BlogEditorialNavbar';
import BlogNewsletterSection from '@/components/blog/BlogNewsletterSection';
import BlogCoverImage from '@/components/blog/BlogCoverImage';
import { formatBlogDate } from '@/lib/blog/utils';

const PUBLICATION_CATEGORIES = [
  'All Stories',
  'Artificial Intelligence',
  'AI Tools',
  'Technology',
  'Development',
  'Startups',
  'SaaS',
  'Innovation',
];

const CATEGORY_ALIASES = {
  'Artificial Intelligence': ['artificial intelligence', 'ai agents', 'generative ai', 'ai'],
  'AI Tools': ['ai tools', 'automation', 'productivity'],
  Technology: ['technology', 'technical seo', 'ui/ux design', 'performance', 'web architecture'],
  Development: ['development', 'web development', 'next.js', 'technical seo'],
  Startups: ['startups', 'business strategy', 'small business', 'digital growth'],
  SaaS: ['saas', 'web architecture', 'enterprise software'],
  Innovation: ['innovation', 'artificial intelligence', 'startups', 'saas'],
};

const PAGE_SIZE = 5;

function matchesPublicationCategory(post, selectedCategory) {
  if (!selectedCategory || selectedCategory === 'All Stories') return true;

  const postCategory = (post.category || '').toLowerCase();
  const postTags = (post.tags || []).map((t) => t.toLowerCase());
  const target = selectedCategory.toLowerCase();

  if (postCategory === target || postTags.includes(target)) {
    return true;
  }

  const aliases = CATEGORY_ALIASES[selectedCategory] || [];
  return aliases.some(
    (alias) => postCategory.includes(alias) || postTags.includes(alias)
  );
}

export default function BlogPublicationClient({ posts = [], featuredPost = null }) {
  const [activeCategory, setActiveCategory] = useState('All Stories');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const heroStory = featuredPost || posts[0] || null;

  const featuredTrio = useMemo(() => {
    const pool = heroStory
      ? posts.filter((p) => p.slug !== heroStory.slug)
      : posts;
    return pool.slice(0, 3);
  }, [posts, heroStory]);

  const aiSpotlightPosts = useMemo(() => {
    const aiMatches = posts.filter(
      (p) =>
        matchesPublicationCategory(p, 'Artificial Intelligence') ||
        matchesPublicationCategory(p, 'AI Tools')
    );
    return (aiMatches.length >= 3 ? aiMatches : posts).slice(0, 3);
  }, [posts]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltered = activeCategory !== 'All Stories' || normalizedQuery !== '';

  const filteredLatest = useMemo(() => {
    return posts.filter((post) => {
      if (!matchesPublicationCategory(post, activeCategory)) {
        return false;
      }
      if (!normalizedQuery) return true;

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

      return haystack.includes(normalizedQuery);
    });
  }, [posts, activeCategory, normalizedQuery]);

  const visibleLatest = filteredLatest.slice(0, visibleCount);
  const hasMore = visibleCount < filteredLatest.length;
  const remainingCount = filteredLatest.length - visibleLatest.length;

  const handleSelectCategory = (categoryName) => {
    setActiveCategory(categoryName);
    setVisibleCount(PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setActiveCategory('All Stories');
    setSearchQuery('');
    setVisibleCount(PAGE_SIZE);
  };

  const leadLatest = visibleLatest[0] || null;
  const midGridLatest = visibleLatest.slice(1, 3);
  const feedRowsLatest = visibleLatest.slice(3);

  return (
    <div className="min-h-screen bg-[#F7F3E9] text-[#101C38] font-inter">
      {/* 3. Sticky Editorial Navigation */}
      <BlogEditorialNavbar
        posts={posts}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      <main id="main-content">
        {/* 4. Hero Section – Technology Editorial */}
        <section
          aria-labelledby="journal-hero-heading"
          className="relative overflow-hidden bg-[#081124] text-white border-b border-white/10"
        >
          {/* Controlled Blue Lighting & Hairline Editorial Grid */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 80% 18%, rgba(23, 107, 255, 0.34), transparent 46%), radial-gradient(circle at 14% 85%, rgba(101, 197, 255, 0.16), transparent 42%)',
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #DCEEFF 1px, transparent 1px), linear-gradient(to bottom, #DCEEFF 1px, transparent 1px)',
              backgroundSize: '88px 88px',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
            {/* Editorial Masthead Header */}
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2.5 font-inter text-xs font-bold uppercase tracking-[0.24em] text-[#65C5FF]">
                <span className="w-2 h-2 bg-[#176BFF]" aria-hidden="true" />
                <span>NOXAS TECHNOLOGY JOURNAL</span>
              </div>

              <h1
                id="journal-hero-heading"
                className="mt-4 font-bebas uppercase text-[50px] leading-[0.94] sm:text-[68px] lg:text-[84px] tracking-[0.015em] text-white"
              >
                THE FUTURE IS BEING BUILT{' '}
                <span className="text-[#65C5FF]">RIGHT NOW.</span>
              </h1>

              <p className="mt-4 font-inter text-base sm:text-lg text-[#DCEEFF]/85 leading-relaxed max-w-2xl">
                Explore the latest developments in AI, technology, software, and
                innovation shaping tomorrow.
              </p>
            </div>

            {/* Hero Featured Story Spotlight */}
            {heroStory && (
              <article className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden bg-[#0D1830] border border-white/15 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.65)] group">
                <Link
                  href={`/blog/${heroStory.slug}`}
                  aria-label={`Read featured story: ${heroStory.title}`}
                  className="relative lg:col-span-7 aspect-[16/9] lg:aspect-auto lg:min-h-[400px] overflow-hidden bg-[#081124]"
                >
                  <BlogCoverImage
                    src={heroStory.coverImage}
                    alt={heroStory.coverAlt || heroStory.title}
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0D1830]/45 hidden lg:block"
                    aria-hidden="true"
                  />
                </Link>

                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-inter">
                      <span className="px-2.5 py-1 rounded bg-[#176BFF] text-white font-bold uppercase tracking-[0.12em] text-[11px]">
                        {heroStory.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#DCEEFF]/75">
                        <Calendar className="w-3.5 h-3.5 text-[#65C5FF]" aria-hidden="true" />
                        <time dateTime={heroStory.publishedAt}>
                          {formatBlogDate(heroStory.publishedAt)}
                        </time>
                      </span>
                      <span className="text-[#DCEEFF]/60">•</span>
                      <span className="text-[#DCEEFF]/75">
                        {heroStory.readingTime?.text}
                      </span>
                    </div>

                    <h2 className="mt-5 font-bebas uppercase text-3xl sm:text-4xl lg:text-[44px] leading-[0.98] tracking-[0.015em] text-white group-hover:text-[#65C5FF] transition-colors">
                      <Link
                        href={`/blog/${heroStory.slug}`}
                        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65C5FF] rounded-sm"
                      >
                        {heroStory.title}
                      </Link>
                    </h2>

                    <p className="mt-4 font-inter text-sm sm:text-[15px] text-[#DCEEFF]/80 leading-relaxed">
                      {heroStory.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                    <div className="font-inter text-xs text-[#DCEEFF]/75">
                      By <span className="font-semibold text-white">{heroStory.author?.name}</span>
                    </div>

                    <Link
                      href={`/blog/${heroStory.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#176BFF] text-white font-inter text-xs sm:text-sm font-bold hover:bg-[#65C5FF] hover:text-[#101C38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Read Story</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            )}
          </div>
        </section>

        {/* 5. Featured Stories Section (1 Large + 2 Supporting Editorial Grid) */}
        {featuredTrio.length > 0 && (
          <section
            aria-labelledby="featured-stories-heading"
            className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-14 sm:py-16 border-b border-[#E2DAC5]"
          >
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-inter text-[11px] font-bold uppercase tracking-[0.2em] text-[#176BFF]">
                  EDITOR&apos;S PICKS
                </span>
                <h2
                  id="featured-stories-heading"
                  className="mt-1.5 font-bebas uppercase text-3xl sm:text-4xl lg:text-[42px] leading-none tracking-[0.02em] text-[#101C38]"
                >
                  FEATURED STORIES
                </h2>
              </div>
              <span className="hidden sm:inline-block font-inter text-xs font-medium text-[#4C5C75]">
                Curated briefings across AI, software &amp; startups
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
              {/* Large Lead Featured Story */}
              {featuredTrio[0] && (
                <article className="lg:col-span-7 group flex flex-col rounded-xl bg-white border border-[#E2DAC5] overflow-hidden hover:border-[#176BFF]/50 shadow-[0_14px_34px_-18px_rgba(16,28,56,0.12)] transition-all duration-200">
                  <Link
                    href={`/blog/${featuredTrio[0].slug}`}
                    className="relative aspect-[16/9] w-full overflow-hidden bg-[#101C38]"
                  >
                    <BlogCoverImage
                      src={featuredTrio[0].coverImage}
                      alt={featuredTrio[0].coverAlt || featuredTrio[0].title}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-inter text-[#4C5C75]">
                        <span className="px-2.5 py-0.5 rounded bg-[#DCEEFF] text-[#176BFF] font-bold uppercase tracking-[0.1em] text-[11px]">
                          {featuredTrio[0].category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#176BFF]" aria-hidden="true" />
                          <time dateTime={featuredTrio[0].publishedAt}>
                            {formatBlogDate(featuredTrio[0].publishedAt)}
                          </time>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#176BFF]" aria-hidden="true" />
                          <span>{featuredTrio[0].readingTime?.text}</span>
                        </span>
                      </div>

                      <h3 className="mt-4 font-bebas uppercase text-3xl sm:text-4xl leading-[0.98] tracking-[0.015em] text-[#101C38] group-hover:text-[#176BFF] transition-colors">
                        <Link href={`/blog/${featuredTrio[0].slug}`}>
                          {featuredTrio[0].title}
                        </Link>
                      </h3>

                      <p className="mt-3 font-inter text-sm sm:text-[15px] text-[#465773] leading-relaxed">
                        {featuredTrio[0].excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#EFEAD9] flex items-center justify-between text-xs font-inter">
                      <span className="font-semibold text-[#101C38]">
                        {featuredTrio[0].author?.name}
                      </span>
                      <Link
                        href={`/blog/${featuredTrio[0].slug}`}
                        className="inline-flex items-center gap-1 font-bold text-[#176BFF] hover:text-[#101C38]"
                      >
                        <span>Read Story</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Two Smaller Supporting Stories */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {featuredTrio.slice(1, 3).map((story) => (
                  <article
                    key={story.slug}
                    className="group flex-1 grid grid-cols-1 sm:grid-cols-12 rounded-xl bg-white border border-[#E2DAC5] overflow-hidden hover:border-[#176BFF]/50 shadow-[0_12px_28px_-18px_rgba(16,28,56,0.1)] transition-all duration-200"
                  >
                    <Link
                      href={`/blog/${story.slug}`}
                      className="relative sm:col-span-5 aspect-[16/9] sm:aspect-auto min-h-[160px] overflow-hidden bg-[#101C38]"
                    >
                      <BlogCoverImage
                        src={story.coverImage}
                        alt={story.coverAlt || story.title}
                        sizes="(max-width: 640px) 100vw, 220px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </Link>

                    <div className="sm:col-span-7 p-5 flex flex-col justify-between">
                      <div>
                        <span className="inline-block px-2 py-0.5 rounded bg-[#DCEEFF] text-[#176BFF] font-inter text-[10px] font-bold uppercase tracking-[0.1em]">
                          {story.category}
                        </span>

                        <h3 className="mt-2.5 font-inter text-base sm:text-[17px] font-bold leading-snug text-[#101C38] group-hover:text-[#176BFF] transition-colors line-clamp-2">
                          <Link href={`/blog/${story.slug}`}>{story.title}</Link>
                        </h3>

                        <p className="mt-2 font-inter text-xs sm:text-[13px] text-[#465773] leading-relaxed line-clamp-2">
                          {story.excerpt}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#EFEAD9] flex items-center justify-between text-[11px] font-inter text-[#4C5C75]">
                        <time dateTime={story.publishedAt}>
                          {formatBlogDate(story.publishedAt)}
                        </time>
                        <span>{story.readingTime?.text}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 6. Horizontal Category Navigation Bar */}
        <section
          aria-label="Category filter bar"
          className="bg-white border-b border-[#E2DAC5] sticky top-16 sm:top-[72px] z-30"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Filter stories by topic"
              className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
            >
              {PUBLICATION_CATEGORIES.map((categoryName) => {
                const isActive = activeCategory === categoryName;
                return (
                  <button
                    key={categoryName}
                    type="button"
                    onClick={() => handleSelectCategory(categoryName)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 rounded-lg font-inter text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF] ${
                      isActive
                        ? 'bg-[#176BFF] text-white shadow-sm shadow-[#176BFF]/25'
                        : 'bg-[#F7F3E9] text-[#101C38] hover:bg-[#DCEEFF] hover:text-[#176BFF]'
                    }`}
                  >
                    {categoryName}
                  </button>
                );
              })}
            </div>

            {/* Inline Quick Search Input */}
            <div role="search" className="relative w-full lg:w-64 shrink-0">
              <label htmlFor="feed-search-input" className="sr-only">
                Filter articles by keyword
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#176BFF]"
                aria-hidden="true"
              />
              <input
                id="feed-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Filter stories..."
                className="w-full rounded-lg bg-[#F7F3E9] border border-[#DFD8C4] pl-9 pr-8 py-2 font-inter text-xs text-[#101C38] placeholder:text-[#5B6B84] focus:outline-none focus:ring-2 focus:ring-[#176BFF] focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setVisibleCount(PAGE_SIZE);
                  }}
                  aria-label="Clear filter text"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#4C5C75] hover:text-[#101C38]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 7. Latest Articles Section ("THE LATEST") */}
        <section
          id="the-latest"
          aria-labelledby="the-latest-heading"
          className="scroll-mt-36 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#E2DAC5]">
            <div>
              <h2
                id="the-latest-heading"
                className="font-bebas uppercase text-4xl sm:text-5xl lg:text-[54px] leading-none tracking-[0.02em] text-[#101C38]"
              >
                THE LATEST
              </h2>
              <p className="mt-2 font-inter text-sm sm:text-base text-[#465773]">
                Fresh perspectives on technology, AI and the digital world.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-inter text-xs font-medium text-[#4C5C75]">
                {filteredLatest.length}{' '}
                {filteredLatest.length === 1 ? 'story' : 'stories'}
                {activeCategory !== 'All Stories' ? ` in ${activeCategory}` : ''}
              </span>
              {isFiltered && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-3 py-1.5 rounded-lg bg-white border border-[#D8D0BC] font-inter text-xs font-semibold text-[#101C38] hover:border-[#176BFF] hover:text-[#176BFF] transition-colors"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {visibleLatest.length > 0 ? (
            <div className="mt-8 space-y-8">
              {/* Mixed Layout A: Large Horizontal Feature Card */}
              {leadLatest && (
                <article className="group grid grid-cols-1 lg:grid-cols-12 rounded-xl bg-white border border-[#E2DAC5] overflow-hidden hover:border-[#176BFF]/50 shadow-[0_14px_34px_-18px_rgba(16,28,56,0.1)] transition-all duration-200">
                  <Link
                    href={`/blog/${leadLatest.slug}`}
                    className="relative lg:col-span-6 aspect-[16/9] lg:aspect-auto lg:min-h-[320px] overflow-hidden bg-[#101C38]"
                  >
                    <BlogCoverImage
                      src={leadLatest.coverImage}
                      alt={leadLatest.coverAlt || leadLatest.title}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-inter text-[#4C5C75]">
                        <span className="px-2.5 py-0.5 rounded bg-[#DCEEFF] text-[#176BFF] font-bold uppercase tracking-[0.1em] text-[11px]">
                          {leadLatest.category}
                        </span>
                        <time dateTime={leadLatest.publishedAt}>
                          {formatBlogDate(leadLatest.publishedAt)}
                        </time>
                        <span>•</span>
                        <span>{leadLatest.readingTime?.text}</span>
                      </div>

                      <h3 className="mt-4 font-bebas uppercase text-3xl sm:text-4xl leading-[0.98] tracking-[0.015em] text-[#101C38] group-hover:text-[#176BFF] transition-colors">
                        <Link href={`/blog/${leadLatest.slug}`}>
                          {leadLatest.title}
                        </Link>
                      </h3>

                      <p className="mt-3 font-inter text-sm sm:text-[15px] text-[#465773] leading-relaxed">
                        {leadLatest.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#EFEAD9] flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#101C38] text-white font-inter text-xs font-bold"
                        >
                          {leadLatest.author?.initials || 'NX'}
                        </span>
                        <span className="font-inter text-xs font-semibold text-[#101C38]">
                          {leadLatest.author?.name}
                        </span>
                      </div>

                      <Link
                        href={`/blog/${leadLatest.slug}`}
                        className="inline-flex items-center gap-1.5 font-inter text-xs sm:text-sm font-bold text-[#176BFF] hover:text-[#101C38]"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Mixed Layout B: 2-Column Editorial Cards */}
              {midGridLatest.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
                  {midGridLatest.map((post) => (
                    <article
                      key={post.slug}
                      className="group flex flex-col rounded-xl bg-white border border-[#E2DAC5] overflow-hidden hover:border-[#176BFF]/50 shadow-[0_12px_28px_-18px_rgba(16,28,56,0.1)] transition-all duration-200"
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        className="relative aspect-[16/9] w-full overflow-hidden bg-[#101C38]"
                      >
                        <BlogCoverImage
                          src={post.coverImage}
                          alt={post.coverAlt || post.title}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </Link>

                      <div className="flex-1 p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-3 text-xs font-inter text-[#4C5C75]">
                            <span className="px-2.5 py-0.5 rounded bg-[#DCEEFF] text-[#176BFF] font-bold uppercase tracking-[0.1em] text-[11px]">
                              {post.category}
                            </span>
                            <time dateTime={post.publishedAt}>
                              {formatBlogDate(post.publishedAt)}
                            </time>
                            <span>•</span>
                            <span>{post.readingTime?.text}</span>
                          </div>

                          <h3 className="mt-3.5 font-inter text-xl font-bold leading-snug text-[#101C38] group-hover:text-[#176BFF] transition-colors">
                            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                          </h3>

                          <p className="mt-2.5 font-inter text-sm text-[#465773] leading-relaxed line-clamp-2">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#EFEAD9] flex items-center justify-between text-xs font-inter">
                          <span className="font-semibold text-[#101C38]">
                            {post.author?.name}
                          </span>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="inline-flex items-center gap-1 font-bold text-[#176BFF] hover:text-[#101C38]"
                          >
                            <span>Read Article</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Mixed Layout C: Verge/TechCrunch-Style Horizontal Article Rows */}
              {feedRowsLatest.length > 0 && (
                <div className="rounded-xl bg-white border border-[#E2DAC5] divide-y divide-[#EFEAD9] overflow-hidden">
                  {feedRowsLatest.map((post) => (
                    <article
                      key={post.slug}
                      className="group p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center hover:bg-[#FAF7F0] transition-colors"
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        className="relative md:col-span-4 lg:col-span-3 aspect-[16/9] rounded-lg overflow-hidden bg-[#101C38]"
                      >
                        <BlogCoverImage
                          src={post.coverImage}
                          alt={post.coverAlt || post.title}
                          sizes="(max-width: 768px) 100vw, 280px"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </Link>

                      <div className="md:col-span-8 lg:col-span-9 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-3 text-xs font-inter text-[#4C5C75]">
                            <span className="font-bold uppercase tracking-[0.12em] text-[#176BFF] text-[11px]">
                              {post.category}
                            </span>
                            <span>•</span>
                            <time dateTime={post.publishedAt}>
                              {formatBlogDate(post.publishedAt)}
                            </time>
                            <span>•</span>
                            <span>{post.readingTime?.text}</span>
                          </div>

                          <h3 className="mt-2 font-inter text-lg sm:text-xl font-bold leading-snug text-[#101C38] group-hover:text-[#176BFF] transition-colors">
                            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                          </h3>

                          <p className="mt-1.5 font-inter text-sm text-[#465773] leading-relaxed line-clamp-2">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between text-xs font-inter">
                          <span className="font-medium text-[#4C5C75]">
                            By <strong className="text-[#101C38]">{post.author?.name}</strong>
                          </span>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="inline-flex items-center gap-1 font-bold text-[#176BFF] hover:text-[#101C38]"
                          >
                            <span>Read Story</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Load More Button */}
              {hasMore && (
                <div className="pt-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-[#101C38] text-white font-inter text-sm font-bold hover:bg-[#176BFF] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
                  >
                    <span>Load More Stories ({remainingCount} more)</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-8 rounded-xl bg-white border border-[#E2DAC5] p-10 text-center">
              <h3 className="font-bebas uppercase text-3xl text-[#101C38]">
                No Stories Found
              </h3>
              <p className="mt-2 font-inter text-sm text-[#465773]">
                Try clearing your filter or searching for another topic.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 px-5 py-2.5 rounded-lg bg-[#176BFF] text-white font-inter text-xs font-bold hover:bg-[#101C38] transition-colors"
              >
                Show All Stories
              </button>
            </div>
          )}
        </section>

        {/* 8. AI & Technology Spotlight ("INTELLIGENCE, REIMAGINED.") */}
        <section
          aria-labelledby="ai-spotlight-heading"
          className="relative overflow-hidden bg-[#060D1D] text-white py-16 sm:py-20 lg:py-24 border-t border-white/10"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 75% 40%, rgba(23, 107, 255, 0.3), transparent 50%), radial-gradient(circle at 18% 20%, rgba(101, 197, 255, 0.14), transparent 40%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left: Editorial Copy + AI Coverage Themes */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#176BFF]/20 border border-[#65C5FF]/35 font-inter text-[11px] font-bold uppercase tracking-[0.2em] text-[#65C5FF]">
                  <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>AI &amp; FUTURE SYSTEMS</span>
                </div>

                <h2
                  id="ai-spotlight-heading"
                  className="mt-4 font-bebas uppercase text-4xl sm:text-5xl lg:text-[62px] leading-[0.95] tracking-[0.02em] text-white"
                >
                  INTELLIGENCE,{' '}
                  <span className="text-[#65C5FF]">REIMAGINED.</span>
                </h2>

                <p className="mt-4 font-inter text-sm sm:text-base text-[#DCEEFF]/85 leading-relaxed max-w-xl">
                  Tracking the frontier of foundation models, autonomous AI agents,
                  generative interfaces, and practical business automation—distilled for
                  engineers, founders, and product leaders.
                </p>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    'New AI Models',
                    'AI Agents',
                    'Generative AI',
                    'Workflow Automation',
                    'Business AI Apps',
                    'Developer Tooling',
                  ].map((topic) => (
                    <div
                      key={topic}
                      className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 font-inter text-xs font-medium text-[#DCEEFF]"
                    >
                      {topic}
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectCategory('Artificial Intelligence');
                      document
                        .getElementById('the-latest')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#176BFF] text-white font-inter text-sm font-bold hover:bg-[#65C5FF] hover:text-[#101C38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Explore AI Coverage</span>
                  </button>

                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 text-white font-inter text-sm font-semibold hover:bg-white/10 transition-colors"
                  >
                    <span>Build with NOXAS</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Right: Futuristic AI Visual */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#65C5FF]/30 shadow-[0_24px_60px_-20px_rgba(23,107,255,0.45)] bg-[#0A1630]">
                  <BlogCoverImage
                    src="/images/blog/ai-spotlight-core.webp"
                    alt="NOXAS AI architecture diagram showing foundation models, agentic systems, enterprise automation, and generative interfaces"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 3 Curated AI Briefing Cards */}
            {aiSpotlightPosts.length > 0 && (
              <div className="mt-12 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {aiSpotlightPosts.map((post, idx) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group rounded-xl bg-[#0D1830] border border-white/10 p-5 hover:border-[#65C5FF]/50 hover:bg-[#112040] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-inter font-bold uppercase tracking-[0.14em] text-[#65C5FF]">
                        <span>0{idx + 1} · {post.category}</span>
                        <ArrowUpRight
                          className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-3 font-inter text-base sm:text-lg font-bold leading-snug text-white group-hover:text-[#65C5FF] transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2 font-inter text-xs sm:text-[13px] text-[#DCEEFF]/70 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-inter text-[#DCEEFF]/60">
                      <time dateTime={post.publishedAt}>
                        {formatBlogDate(post.publishedAt)}
                      </time>
                      <span>{post.readingTime?.text}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 9. Newsletter Section ("STAY AHEAD OF WHAT'S NEXT.") */}
        <BlogNewsletterSection />
      </main>
    </div>
  );
}
