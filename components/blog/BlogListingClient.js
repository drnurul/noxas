'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Clock,
  Flame,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import BlogCard from '@/components/blog/BlogCard';
import BlogCoverImage from '@/components/blog/BlogCoverImage';
import { formatBlogDate } from '@/lib/blog/utils';

const PAGE_SIZE = 3;

export default function BlogListingClient({ posts = [], categories = [], featuredPost = null }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isDefaultView = activeCategory === 'All' && normalizedQuery === '';

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      if (isDefaultView && featuredPost && post.slug === featuredPost.slug) {
        return false;
      }

      const matchesCategory =
        activeCategory === 'All' || post.category === activeCategory;

      if (!matchesCategory) return false;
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
  }, [posts, activeCategory, normalizedQuery, isDefaultView, featuredPost]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;
  const remainingCount = filteredPosts.length - visiblePosts.length;

  const handleCategoryChange = (categoryName) => {
    setActiveCategory(categoryName);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setVisibleCount(PAGE_SIZE);
  };

  const handleReset = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="space-y-14 sm:space-y-16">
      {/* Search & Category Filter Controls */}
      <div className="rounded-3xl bg-white border border-[#E5DEC9] p-5 sm:p-6 shadow-[0_14px_34px_-16px_rgba(16,28,56,0.1)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Search Input */}
          <div role="search" className="relative w-full lg:max-w-sm">
            <label htmlFor="blog-search-input" className="sr-only">
              Search articles by title, topic, or tag
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#176BFF]"
              aria-hidden="true"
            />
            <input
              id="blog-search-input"
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search articles, topics, Next.js, SEO..."
              className="w-full rounded-full bg-[#F7F3E9] border border-[#DFD8C4] pl-11 pr-10 py-3 font-inter text-sm text-[#101C38] placeholder:text-[#5B6B84] focus:outline-none focus:ring-2 focus:ring-[#176BFF] focus:border-[#176BFF] focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-7 h-7 rounded-full text-[#4C5C75] hover:bg-[#DCEEFF] hover:text-[#101C38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter articles by category"
          >
            <button
              type="button"
              onClick={() => handleCategoryChange('All')}
              aria-pressed={activeCategory === 'All'}
              className={`px-4 py-2 rounded-full font-inter text-xs sm:text-[13px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF] ${
                activeCategory === 'All'
                  ? 'bg-[#176BFF] text-white shadow-md shadow-[#176BFF]/25'
                  : 'bg-[#F7F3E9] text-[#101C38] border border-[#E5DEC9] hover:border-[#176BFF]/50 hover:bg-[#DCEEFF]/50'
              }`}
            >
              All ({posts.length})
            </button>

            {categories.map((cat) => {
              const isSelected = activeCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => handleCategoryChange(cat.name)}
                  aria-pressed={isSelected}
                  className={`px-4 py-2 rounded-full font-inter text-xs sm:text-[13px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF] ${
                    isSelected
                      ? 'bg-[#176BFF] text-white shadow-md shadow-[#176BFF]/25'
                      : 'bg-[#F7F3E9] text-[#101C38] border border-[#E5DEC9] hover:border-[#176BFF]/50 hover:bg-[#DCEEFF]/50'
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Featured Article Spotlight (Default unfiltered view) */}
      {isDefaultView && featuredPost && (
        <section aria-labelledby="featured-article-heading">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#176BFF] text-white">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </span>
              <h2
                id="featured-article-heading"
                className="font-bebas uppercase text-2xl sm:text-3xl tracking-[0.04em] text-[#101C38]"
              >
                Featured Article
              </h2>
            </div>
          </div>

          <article className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl bg-white border border-[#E5DEC9] shadow-[0_22px_52px_-18px_rgba(16,28,56,0.14)] hover:border-[#176BFF]/45 transition-all duration-300 overflow-hidden">
            {/* Featured Image */}
            <Link
              href={`/blog/${featuredPost.slug}`}
              aria-label={`Read featured article: ${featuredPost.title}`}
              className="relative lg:col-span-6 min-h-[240px] sm:min-h-[320px] lg:min-h-[390px] bg-[#101C38] overflow-hidden"
            >
              <BlogCoverImage
                src={featuredPost.coverImage}
                alt={featuredPost.coverAlt || featuredPost.title}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#176BFF] text-white font-inter text-[11px] font-bold uppercase tracking-[0.08em] shadow-md">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  Featured
                </span>
                {featuredPost.popular && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#101C38]/90 text-[#65C5FF] border border-[#65C5FF]/40 font-inter text-[11px] font-bold uppercase tracking-[0.08em] shadow-md">
                    <Flame className="w-3 h-3" aria-hidden="true" />
                    Popular
                  </span>
                )}
              </div>
            </Link>

            {/* Featured Body */}
            <div className="lg:col-span-6 p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-inter text-[#4C5C75]">
                  <span className="px-3 py-1 rounded-full bg-[#DCEEFF] text-[#176BFF] font-bold uppercase tracking-[0.08em] text-[11px]">
                    {featuredPost.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#176BFF]" aria-hidden="true" />
                    <time dateTime={featuredPost.publishedAt}>
                      {formatBlogDate(featuredPost.publishedAt)}
                    </time>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#176BFF]" aria-hidden="true" />
                    <span>{featuredPost.readingTime?.text}</span>
                  </span>
                </div>

                <h3 className="mt-5 font-bebas uppercase text-3xl sm:text-4xl lg:text-[42px] leading-[1.0] tracking-[0.015em] text-[#101C38] group-hover:text-[#176BFF] transition-colors">
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF] rounded-sm"
                  >
                    {featuredPost.title}
                  </Link>
                </h3>

                <p className="mt-4 font-inter text-sm sm:text-base leading-relaxed text-[#465773]">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#EFEAD9] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#101C38] text-white font-inter text-xs font-bold"
                  >
                    {featuredPost.author?.initials || 'NX'}
                  </span>
                  <div>
                    <div className="font-inter text-sm font-bold text-[#101C38]">
                      {featuredPost.author?.name}
                    </div>
                    <div className="font-inter text-xs text-[#4C5C75]">
                      {featuredPost.author?.role}
                    </div>
                  </div>
                </div>

                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-inter text-sm font-bold shadow-lg shadow-[#176BFF]/25 hover:brightness-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
                  style={{
                    background: 'linear-gradient(110deg, #176BFF 0%, #65C5FF 100%)',
                  }}
                >
                  <span>Read Article</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Latest Articles Grid */}
      <section aria-labelledby="latest-articles-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2
              id="latest-articles-heading"
              className="font-bebas uppercase text-3xl sm:text-4xl tracking-[0.03em] text-[#101C38]"
            >
              {isDefaultView ? 'Latest Articles' : 'Filtered Articles'}
            </h2>
            <p className="font-inter text-sm text-[#4C5C75] mt-1">
              Showing {visiblePosts.length} of {filteredPosts.length}{' '}
              {filteredPosts.length === 1 ? 'article' : 'articles'}
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
              {normalizedQuery ? ` matching "${searchQuery.trim()}"` : ''}
            </p>
          </div>

          {!isDefaultView && (
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 rounded-full bg-white border border-[#DCE2EC] font-inter text-xs font-semibold text-[#101C38] hover:border-[#176BFF] hover:text-[#176BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
            >
              Reset Filters
            </button>
          )}
        </div>

        {visiblePosts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
              {visiblePosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#101C38] text-white font-inter text-sm font-bold shadow-lg shadow-[#101C38]/20 hover:bg-[#176BFF] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
                >
                  <span>Load More Articles ({remainingCount} more)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-3xl bg-white border border-[#E5DEC9] p-10 sm:p-14 text-center">
            <h3 className="font-bebas uppercase text-3xl text-[#101C38]">
              No Matching Articles Found
            </h3>
            <p className="mt-2 font-inter text-sm sm:text-base text-[#465773] max-w-md mx-auto">
              Try a different keyword or clear your category filter to explore all NOXAS
              insights.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#176BFF] text-white font-inter text-sm font-bold hover:bg-[#101C38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
            >
              View All Articles
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
