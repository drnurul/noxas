import { siteConfig } from '@/lib/site-config';

function toAbsoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return `${siteConfig.url}/images/blog/default-cover.webp`;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteConfig.url}${normalized}`;
}

/**
 * Build BreadcrumbList JSON-LD schema.
 * @param {Array<{ name: string, url: string }>} items
 */
export function buildBreadcrumbSchema(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Build Blog / CollectionPage JSON-LD schema for `/blog`.
 * @param {Array<object>} posts
 */
export function buildBlogIndexSchema(posts = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${siteConfig.url}/blog#blog`,
    name: `${siteConfig.name} Blog — Insights That Move Your Business Forward`,
    description:
      'Expert insights on Next.js web development, UI/UX design, technical SEO, and digital growth strategies from NOXAS.',
    url: `${siteConfig.url}/blog`,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/icon-512.png`,
      },
    },
    blogPost: posts.slice(0, 10).map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${siteConfig.url}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      author: {
        '@type': 'Person',
        name: post.author?.name || 'NOXAS Editorial Team',
      },
    })),
  };
}

/**
 * Build BlogPosting JSON-LD schema for `/blog/[slug]`.
 * @param {object} post
 */
export function buildBlogPostingSchema(post) {
  const articleUrl = `${siteConfig.url}/blog/${post.slug}`;
  const imageUrl = toAbsoluteUrl(post.coverImage);

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${articleUrl}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    headline: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    image: [imageUrl],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    articleSection: post.category,
    keywords: (post.tags || []).join(', '),
    wordCount: post.readingTime?.words,
    timeRequired: `PT${post.readingTime?.minutes || 5}M`,
    inLanguage: 'en',
    author: {
      '@type': 'Person',
      name: post.author?.name || 'NOXAS Editorial Team',
      jobTitle: post.author?.role || 'Web Engineering & Strategy',
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/icon-512.png`,
        width: 512,
        height: 512,
      },
    },
  };
}
