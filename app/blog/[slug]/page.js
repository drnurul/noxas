import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  RefreshCw,
  Tag,
} from 'lucide-react';
import HeroNavbar from '@/components/HeroNavbar';
import Footer from '@/components/Footer';
import BlogCard from '@/components/blog/BlogCard';
import BlogCoverImage from '@/components/blog/BlogCoverImage';
import BlogCtaSection from '@/components/blog/BlogCtaSection';
import ShareButtons from '@/components/blog/ShareButtons';
import TableOfContents from '@/components/blog/TableOfContents';
import PortableTextBody from '@/components/blog/PortableTextBody';
import { createMdxComponents } from '@/components/blog/MdxComponents';
import {
  getAdjacentPosts,
  getAllPostSlugs,
  getPostBySlug,
  getRelatedPosts,
} from '@/lib/blog/service';
import { buildBlogPostingSchema, buildBreadcrumbSchema } from '@/lib/blog/seo';
import { formatBlogDate } from '@/lib/blog/utils';
import { siteConfig } from '@/lib/site-config';

export const revalidate = 0;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Article Not Found',
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `${siteConfig.url}/blog/${post.slug}`;
  const rawSeoTitle = (post.seoTitle || post.title).replace(/\s*\|\s*NOXAS\s*$/i, '').trim();
  const ogImage = post.coverImage.startsWith('http')
    ? post.coverImage
    : `${siteConfig.url}${post.coverImage}`;

  return {
    title: rawSeoTitle,
    description: post.seoDescription || post.excerpt,
    keywords: post.tags,
    authors: [{ name: post.author?.name || siteConfig.name }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      locale: 'en_IN',
      alternateLocale: ['en_US'],
      url: canonicalUrl,
      siteName: siteConfig.name,
      title: `${rawSeoTitle} | ${siteConfig.name}`,
      description: post.seoDescription || post.excerpt,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [post.author?.name || siteConfig.name],
      section: post.category,
      tags: post.tags,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          alt: post.coverAlt || post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${rawSeoTitle} | ${siteConfig.name}`,
      description: post.seoDescription || post.excerpt,
      images: [ogImage],
    },
  };
}

export default async function BlogArticlePage({ params }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const articleUrl = `${siteConfig.url}/blog/${post.slug}`;
  const [relatedPosts, { previousPost, nextPost }] = await Promise.all([
    getRelatedPosts(post.slug, 3),
    getAdjacentPosts(post.slug),
  ]);
  const mdxComponents = createMdxComponents();

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${siteConfig.url}/` },
    { name: 'Blog', url: `${siteConfig.url}/blog` },
    { name: post.title, url: articleUrl },
  ]);
  const blogPostingSchema = buildBlogPostingSchema(post);

  const showUpdatedDate =
    post.updatedAt && post.updatedAt !== post.publishedAt;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, blogPostingSchema]),
        }}
      />

      <HeroNavbar alwaysSolid />

      <main id="main-content" className="min-h-screen bg-[#F7F3E9] text-[#101C38] font-inter pt-28 sm:pt-32">
        <article className="max-w-7xl mx-auto px-6 lg:px-10 pb-16 sm:pb-20">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-inter text-[#4C5C75]">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#176BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF] rounded-sm"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-[#176BFF]" />
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[#176BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF] rounded-sm"
                >
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-[#176BFF]" />
              </li>
              <li aria-current="page" className="font-semibold text-[#101C38] truncate max-w-[260px] sm:max-w-md">
                {post.title}
              </li>
            </ol>
          </nav>

          {/* Article Header */}
          <header className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#DCEEFF] border border-[#176BFF]/20 font-inter text-xs font-bold uppercase tracking-[0.1em] text-[#176BFF]">
                {post.category}
              </span>
              {post.featured && (
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#176BFF] text-white font-inter text-[11px] font-bold uppercase tracking-[0.08em]">
                  Featured
                </span>
              )}
              {post.popular && (
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#101C38] text-[#65C5FF] font-inter text-[11px] font-bold uppercase tracking-[0.08em]">
                  Popular
                </span>
              )}
            </div>

            <h1 className="mt-5 font-bebas uppercase text-[42px] leading-[0.98] sm:text-[56px] lg:text-[66px] tracking-[0.015em] text-[#101C38]">
              {post.title}
            </h1>

            <p className="mt-4 font-inter text-base sm:text-lg text-[#465773] leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>

            {/* Author & Dates Metadata Bar */}
            <div className="mt-7 pt-6 border-t border-[#E2DAC4] flex flex-wrap items-center justify-between gap-5">
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#101C38] text-white font-inter text-sm font-bold shadow-sm"
                >
                  {post.author?.initials || 'NX'}
                </span>
                <div>
                  <div className="font-inter text-sm font-bold text-[#101C38]">
                    {post.author?.name}
                  </div>
                  <div className="font-inter text-xs text-[#4C5C75]">
                    {post.author?.role}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] font-inter text-[#465773]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#176BFF]" aria-hidden="true" />
                  <span>
                    Published{' '}
                    <time dateTime={post.publishedAt} className="font-semibold text-[#101C38]">
                      {formatBlogDate(post.publishedAt)}
                    </time>
                  </span>
                </span>

                {showUpdatedDate && (
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="w-3.5 h-3.5 text-[#176BFF]" aria-hidden="true" />
                    <span>
                      Updated{' '}
                      <time dateTime={post.updatedAt} className="font-semibold text-[#101C38]">
                        {formatBlogDate(post.updatedAt)}
                      </time>
                    </span>
                  </span>
                )}

                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#176BFF]" aria-hidden="true" />
                  <span className="font-semibold text-[#101C38]">
                    {post.readingTime?.text}
                  </span>
                </span>
              </div>
            </div>
          </header>

          {/* Featured Cover Image */}
          <figure className="mt-8 sm:mt-10 relative aspect-[16/9] max-h-[540px] w-full rounded-3xl overflow-hidden bg-[#101C38] border border-[#E5DEC9] shadow-[0_24px_56px_-20px_rgba(16,28,56,0.22)]">
            <BlogCoverImage
              src={post.coverImage}
              alt={post.coverAlt || post.title}
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </figure>

          {/* Main Reading Grid: Article Content + Sticky TOC */}
          <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-start">
            {/* Mobile / Tablet TOC */}
            {post.headings?.length > 0 && (
              <div className="lg:hidden">
                <TableOfContents headings={post.headings} />
              </div>
            )}

            {/* MDX Article Content */}
            <div className="lg:col-span-8 min-w-0">
              <div className="rounded-3xl bg-white border border-[#E5DEC9] p-6 sm:p-10 lg:p-12 shadow-[0_18px_40px_-18px_rgba(16,28,56,0.08)]">
                {post.contentFormat === 'portableText' ? (
                  <PortableTextBody value={post.portableTextBody} />
                ) : (
                  <MDXRemote
                    source={post.content}
                    components={mdxComponents}
                    options={{
                      mdxOptions: {
                        remarkPlugins: [remarkGfm],
                      },
                    }}
                  />
                )}

                {/* Tags */}
                {post.tags?.length > 0 && (
                  <div className="mt-10 pt-6 border-t border-[#EFEAD9] flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-inter text-xs font-bold uppercase tracking-[0.12em] text-[#4C5C75] mr-1">
                      <Tag className="w-3.5 h-3.5 text-[#176BFF]" aria-hidden="true" />
                      Topics
                    </span>
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#F7F3E9] border border-[#E5DEC9] font-inter text-xs font-medium text-[#101C38]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Social Share */}
                <div className="mt-6 pt-6 border-t border-[#EFEAD9]">
                  <ShareButtons url={articleUrl} title={post.title} />
                </div>
              </div>

              {/* Author Bio Box */}
              <div className="mt-8 rounded-3xl bg-white border border-[#E5DEC9] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5 shadow-[0_12px_30px_-14px_rgba(16,28,56,0.08)]">
                <div
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-14 h-14 rounded-2xl text-white font-inter text-lg font-bold shrink-0 shadow-md"
                  style={{
                    background: 'linear-gradient(110deg, #176BFF 0%, #65C5FF 100%)',
                  }}
                >
                  {post.author?.initials || 'NX'}
                </div>
                <div>
                  <div className="font-inter text-[11px] font-bold uppercase tracking-[0.16em] text-[#176BFF]">
                    Written by
                  </div>
                  <div className="mt-0.5 font-inter text-lg font-bold text-[#101C38]">
                    {post.author?.name}
                  </div>
                  <p className="mt-1 font-inter text-sm text-[#465773] leading-relaxed">
                    {post.author?.bio}
                  </p>
                </div>
              </div>

              {/* Previous / Next Article Navigation */}
              {(previousPost || nextPost) && (
                <nav
                  aria-label="Article pagination"
                  className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {previousPost ? (
                    <Link
                      href={`/blog/${previousPost.slug}`}
                      className="group rounded-2xl bg-white border border-[#E5DEC9] p-5 hover:border-[#176BFF]/50 hover:-translate-y-0.5 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
                    >
                      <span className="inline-flex items-center gap-1.5 font-inter text-[11px] font-bold uppercase tracking-[0.14em] text-[#176BFF]">
                        <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                        Previous Article
                      </span>
                      <div className="mt-2 font-inter text-sm sm:text-base font-bold text-[#101C38] group-hover:text-[#176BFF] transition-colors line-clamp-2">
                        {previousPost.title}
                      </div>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {nextPost && (
                    <Link
                      href={`/blog/${nextPost.slug}`}
                      className="group rounded-2xl bg-white border border-[#E5DEC9] p-5 sm:text-right hover:border-[#176BFF]/50 hover:-translate-y-0.5 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
                    >
                      <span className="inline-flex items-center sm:justify-end gap-1.5 font-inter text-[11px] font-bold uppercase tracking-[0.14em] text-[#176BFF]">
                        Next Article
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                      <div className="mt-2 font-inter text-sm sm:text-base font-bold text-[#101C38] group-hover:text-[#176BFF] transition-colors line-clamp-2">
                        {nextPost.title}
                      </div>
                    </Link>
                  )}
                </nav>
              )}
            </div>

            {/* Sticky Desktop Sidebar: TOC + Quick Agency Card */}
            <aside className="hidden lg:block lg:col-span-4 sticky top-28 space-y-6">
              <TableOfContents headings={post.headings} />

              <div className="rounded-3xl bg-[#101C38] text-white p-6 shadow-xl">
                <span className="inline-block px-3 py-1 rounded-full bg-[#176BFF]/30 border border-[#65C5FF]/40 font-inter text-[10px] font-bold uppercase tracking-[0.16em] text-[#65C5FF]">
                  NOXAS Studio
                </span>
                <h2 className="mt-3 font-bebas uppercase text-3xl leading-[0.98] tracking-[0.02em] text-white">
                  NEED HELP IMPLEMENTING THIS?
                </h2>
                <p className="mt-2 font-inter text-sm text-[#DCEEFF]/85 leading-relaxed">
                  We design and engineer fast, SEO-ready Next.js websites tailored to your
                  growth goals.
                </p>
                <Link
                  href="/#contact"
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#101C38] font-inter text-sm font-bold hover:bg-[#DCEEFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <section aria-labelledby="related-articles-heading" className="mt-16 sm:mt-20">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
                <div>
                  <span className="font-inter text-xs font-bold uppercase tracking-[0.18em] text-[#176BFF]">
                    KEEP READING
                  </span>
                  <h2
                    id="related-articles-heading"
                    className="mt-2 font-bebas uppercase text-4xl sm:text-5xl tracking-[0.02em] text-[#101C38]"
                  >
                    Related Articles
                  </h2>
                </div>

                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 font-inter text-sm font-bold text-[#176BFF] hover:text-[#101C38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF] rounded-sm"
                >
                  <span>Browse All Articles</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
                {relatedPosts.map((related) => (
                  <BlogCard key={related.slug} post={related} />
                ))}
              </div>
            </section>
          )}

          {/* Service Promotion CTA */}
          <div className="mt-16 sm:mt-20">
            <BlogCtaSection />
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
