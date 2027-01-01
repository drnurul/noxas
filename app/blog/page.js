import Link from 'next/link';
import { BookOpen, ChevronRight } from 'lucide-react';
import HeroNavbar from '@/components/HeroNavbar';
import Footer from '@/components/Footer';
import BlogListingClient from '@/components/blog/BlogListingClient';
import BlogCtaSection from '@/components/blog/BlogCtaSection';
import { getAllCategories, getAllPosts, getFeaturedPost } from '@/lib/blog/service';
import { buildBlogIndexSchema, buildBreadcrumbSchema } from '@/lib/blog/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = {
  title: 'Blog — Web Development, UI/UX & Digital Growth Insights',
  description:
    'Read practical insights from NOXAS on Next.js web development, modern UI/UX design, technical SEO, and building high-converting websites for growing businesses.',
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    alternateLocale: ['en_US'],
    url: `${siteConfig.url}/blog`,
    siteName: siteConfig.name,
    title: 'NOXAS Blog — Insights That Move Your Business Forward',
    description:
      'Actionable guides on Next.js development, website design mistakes, technical SEO, and website pricing from the NOXAS team.',
    images: [
      {
        url: '/images/blog/default-cover.webp',
        width: 1200,
        height: 675,
        alt: 'NOXAS Blog — Insights That Move Your Business Forward',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NOXAS Blog — Insights That Move Your Business Forward',
    description:
      'Actionable guides on Next.js development, website design, technical SEO, and digital growth.',
    images: ['/images/blog/default-cover.webp'],
  },
};

export const revalidate = 60;

export default async function BlogPage() {
  const [posts, categories, featuredPost] = await Promise.all([
    getAllPosts(),
    getAllCategories(),
    getFeaturedPost(),
  ]);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${siteConfig.url}/` },
    { name: 'Blog', url: `${siteConfig.url}/blog` },
  ]);
  const blogSchema = buildBlogIndexSchema(posts);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, blogSchema]),
        }}
      />

      <HeroNavbar />

      <main id="main-content" className="min-h-screen bg-[#F7F3E9] text-[#101C38] font-inter">
        {/* Editorial Blue Hero Band */}
        <section
          aria-labelledby="blog-hero-heading"
          className="relative overflow-hidden bg-[#101C38] text-white pt-32 sm:pt-36 pb-16 sm:pb-20"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-90"
            style={{
              background:
                'radial-gradient(circle at 82% 20%, rgba(101, 197, 255, 0.28), transparent 48%), linear-gradient(135deg, #101C38 0%, #0A2558 55%, #176BFF 140%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-xs font-inter text-[#DCEEFF]/80">
                <li>
                  <Link
                    href="/"
                    className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="w-3.5 h-3.5 text-[#65C5FF]" />
                </li>
                <li aria-current="page" className="font-semibold text-white">
                  Blog
                </li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 font-inter text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCEEFF]">
                <BookOpen className="w-3.5 h-3.5 text-[#65C5FF]" aria-hidden="true" />
                NOXAS Journal · Code. Create. Grow.
              </span>

              <h1
                id="blog-hero-heading"
                className="mt-5 font-bebas uppercase text-[48px] leading-[0.95] sm:text-[64px] lg:text-[76px] tracking-[0.02em] text-white"
              >
                Insights That Move Your{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(110deg, #65C5FF 0%, #DCEEFF 100%)',
                  }}
                >
                  Business Forward
                </span>
              </h1>

              <p className="mt-4 font-inter text-base sm:text-lg text-[#DCEEFF]/90 leading-relaxed max-w-2xl">
                Deep dives on web development, modern technology stacks, conversion-focused
                UI/UX design, technical SEO, and measurable digital growth for ambitious
                businesses.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Listing + CTA */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 sm:py-16 lg:py-20 space-y-16 sm:space-y-20">
          <BlogListingClient
            posts={posts}
            categories={categories}
            featuredPost={featuredPost}
          />

          <BlogCtaSection />
        </div>
      </main>

      <Footer />
    </>
  );
}
