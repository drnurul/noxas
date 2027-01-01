import Link from 'next/link';
import { ArrowRight, Calendar, Clock, Flame, Sparkles } from 'lucide-react';
import BlogCoverImage from '@/components/blog/BlogCoverImage';
import { formatBlogDate } from '@/lib/blog/utils';

/**
 * Reusable editorial article card used on `/blog`, related articles, and homepage `BlogSection`.
 */
export default function BlogCard({ post, priority = false }) {
  return (
    <article className="group relative h-full flex flex-col rounded-3xl bg-white border border-[#E5DEC9] shadow-[0_14px_34px_-14px_rgba(16,28,56,0.1)] hover:-translate-y-1.5 hover:border-[#176BFF]/40 hover:shadow-[0_26px_52px_-16px_rgba(23,107,255,0.2)] transition-all duration-300 overflow-hidden">
      {/* Cover Image */}
      <Link
        href={`/blog/${post.slug}`}
        aria-label={`Read article: ${post.title}`}
        className="relative block aspect-[16/9] w-full overflow-hidden bg-[#101C38]"
      >
        <BlogCoverImage
          src={post.coverImage}
          alt={post.coverAlt || post.title}
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101C38]/40 via-transparent to-transparent"
          aria-hidden="true"
        />

        {/* Top badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[#101C38] font-inter text-[11px] font-bold tracking-[0.06em] uppercase shadow-sm">
            {post.category}
          </span>

          <div className="flex items-center gap-1.5">
            {post.featured && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#176BFF] text-white font-inter text-[10px] font-bold tracking-[0.08em] uppercase shadow-sm">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                Featured
              </span>
            )}
            {post.popular && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#101C38]/90 text-[#65C5FF] border border-[#65C5FF]/40 font-inter text-[10px] font-bold tracking-[0.08em] uppercase shadow-sm">
                <Flame className="w-3 h-3" aria-hidden="true" />
                Popular
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
        <div>
          {/* Metadata row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-inter text-[#4C5C75]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#176BFF]" aria-hidden="true" />
              <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#176BFF]" aria-hidden="true" />
              <span>{post.readingTime?.text || '5 min read'}</span>
            </span>
          </div>

          {/* Title */}
          <h3 className="mt-3.5 font-inter text-lg sm:text-xl font-bold leading-snug text-[#101C38] group-hover:text-[#176BFF] transition-colors">
            <Link
              href={`/blog/${post.slug}`}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF] rounded-sm"
            >
              {post.title}
            </Link>
          </h3>

          {/* Short Excerpt */}
          <p className="mt-2.5 font-inter text-sm leading-relaxed text-[#465773] line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        {/* Author + Read Article Footer */}
        <div className="mt-6 pt-4 border-t border-[#EFEAD9] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#DCEEFF] text-[#176BFF] font-inter text-xs font-bold shrink-0"
            >
              {post.author?.initials || 'NX'}
            </span>
            <span className="font-inter text-xs font-semibold text-[#101C38] truncate">
              {post.author?.name || 'NOXAS Team'}
            </span>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 font-inter text-xs sm:text-sm font-bold text-[#176BFF] hover:text-[#101C38] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF] rounded-sm"
          >
            <span>Read Article</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
