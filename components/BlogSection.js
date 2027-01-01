import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import BlogCard from '@/components/blog/BlogCard';

/**
 * Homepage `Latest Insights` section showcasing the 3 most recent blog articles.
 * Designed to harmonize with NOXAS's Warm Cream and Electric Blue section rhythm.
 */
export default function BlogSection({ posts = [] }) {
  if (!posts || posts.length === 0) {
    return null;
  }

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="relative w-full bg-[#F7F3E9] py-20 sm:py-24 lg:py-28 overflow-hidden font-inter border-t border-[#EAE3D0]"
    >
      {/* Subtle electric-blue & sky-blue atmospheric glows */}
      <div
        className="pointer-events-none absolute -top-24 left-[-8%] w-[480px] h-[480px] rounded-full bg-[#176BFF]/[0.05] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-[-8%] w-[460px] h-[460px] rounded-full bg-[#65C5FF]/[0.08] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DCEEFF] border border-[#176BFF]/20">
              <BookOpen className="w-3.5 h-3.5 text-[#176BFF]" aria-hidden="true" />
              <span className="font-inter text-xs font-bold tracking-[0.2em] uppercase text-[#176BFF]">
                NOXAS JOURNAL
              </span>
            </div>

            <h2
              id="insights-heading"
              className="mt-4 font-bebas uppercase text-[46px] leading-[0.95] sm:text-[60px] lg:text-[72px] tracking-[0.02em] text-[#101C38]"
            >
              LATEST{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(110deg, #176BFF 0%, #65C5FF 100%)',
                }}
              >
                INSIGHTS
              </span>
            </h2>

            <p className="mt-3 font-inter text-sm sm:text-base text-[#465773] leading-relaxed max-w-xl">
              Practical playbooks on Next.js engineering, conversion-driven UI/UX design,
              technical SEO, and digital growth for ambitious businesses.
            </p>
          </div>

          <Link
            href="/blog"
            className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#101C38] text-white font-inter text-sm font-bold shadow-lg shadow-[#101C38]/15 hover:bg-[#176BFF] hover:-translate-y-0.5 transition-all duration-200 shrink-0 self-start lg:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
          >
            <span>View All Articles</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* 3-Column Latest Articles Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {posts.slice(0, 3).map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
