import { getAllPostSlugs } from '@/lib/blog/service';
import { siteConfig } from '@/lib/site-config';

export const revalidate = 60;

export default async function sitemap() {
  const posts = await getAllPostSlugs();

  const latestPostDate =
    posts[0]?.updatedAt || posts[0]?.publishedAt || new Date().toISOString();

  const staticRoutes = [
    {
      url: `${siteConfig.url}/`,
      lastModified: new Date(latestPostDate),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: new Date(latestPostDate),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  const blogRoutes = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...blogRoutes];
}
