import Footer from '@/components/Footer';
import BlogPublicationClient from '@/components/blog/BlogPublicationClient';
import { getAllPosts, getFeaturedPost } from '@/lib/blog/service';
import { buildBlogIndexSchema, buildBreadcrumbSchema } from '@/lib/blog/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = {
  title: 'NOXAS Technology Journal — AI, Software & Innovation',
  description:
    'Explore the latest developments in AI, generative models, automation tools, Next.js software engineering, SaaS architectures, and startup innovation from NOXAS.',
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    alternateLocale: ['en_US'],
    url: `${siteConfig.url}/blog`,
    siteName: siteConfig.name,
    title: 'NOXAS Technology Journal — The Future Is Being Built Right Now',
    description:
      'In-depth reporting and engineering insights on Artificial Intelligence, AI tools, software development, startups, and modern digital technology.',
    images: [
      {
        url: '/images/blog/ai-agents-enterprise.webp',
        width: 1200,
        height: 675,
        alt: 'NOXAS Technology Journal — AI, Software & Innovation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NOXAS Technology Journal — AI, Software & Innovation',
    description:
      'Explore the latest developments in AI, technology, software, and innovation shaping tomorrow.',
    images: ['/images/blog/ai-agents-enterprise.webp'],
  },
};

export const revalidate = 60;

export default async function BlogPage() {
  const [posts, featuredPost] = await Promise.all([
    getAllPosts(),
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

      <BlogPublicationClient posts={posts} featuredPost={featuredPost} />

      <Footer />
    </>
  );
}
