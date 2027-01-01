import { DEFAULT_COVER_IMAGE } from '@/lib/blog/mdx-source';
import {
  calculateReadingTime,
  resolveAuthor,
  slugify,
  sortPostsByDate,
} from '@/lib/blog/utils';
import { getSanityClient } from '@/sanity/lib/client';
import { urlForImage } from '@/sanity/lib/image';
import {
  ALL_POSTS_QUERY,
  ALL_SLUGS_QUERY,
  POST_BY_SLUG_QUERY,
} from '@/sanity/lib/queries';

/**
 * Convert Sanity Portable Text blocks to plain text for accurate reading time estimation.
 */
function portableTextToPlainText(blocks = []) {
  if (!Array.isArray(blocks)) return '';
  return blocks
    .map((block) => {
      if (block?._type === 'block' && Array.isArray(block.children)) {
        return block.children.map((child) => child.text || '').join('');
      }
      if (block?._type === 'callout') {
        return `${block.title || ''} ${block.body || ''}`;
      }
      return '';
    })
    .join(' ');
}

/**
 * Extract h2/h3 headings from Sanity Portable Text blocks for the Table of Contents.
 */
function extractPortableTextHeadings(blocks = []) {
  if (!Array.isArray(blocks)) return [];
  const headings = [];
  const seenIds = new Map();

  for (const block of blocks) {
    if (block?._type !== 'block') continue;
    if (block.style !== 'h2' && block.style !== 'h3') continue;

    const text = (block.children || [])
      .map((child) => child.text || '')
      .join('')
      .trim();

    if (!text) continue;

    const level = block.style === 'h3' ? 3 : 2;
    const baseId = slugify(text) || 'section';
    const count = seenIds.get(baseId) || 0;
    seenIds.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count}`;

    headings.push({ id, text, level });
  }

  return headings;
}

function normalizeSanityPost(raw) {
  if (!raw) return null;

  const title = String(raw.title || '').trim();
  const slug = slugify(raw.slug || title);
  const coverBuilder = urlForImage(raw.coverImage);
  const coverImage = coverBuilder
    ? coverBuilder.width(1200).height(675).url()
    : DEFAULT_COVER_IMAGE;

  const body = Array.isArray(raw.body) ? raw.body : [];
  const readingTime = calculateReadingTime(portableTextToPlainText(body));
  const headings = extractPortableTextHeadings(body);

  return {
    slug,
    title,
    excerpt: String(raw.excerpt || '').trim(),
    coverImage,
    coverAlt: String(raw.coverAlt || title).trim(),
    category: String(raw.category || 'Web Development').trim(),
    author: resolveAuthor(raw.author),
    publishedAt: raw.publishedAt
      ? String(raw.publishedAt).slice(0, 10)
      : new Date().toISOString().slice(0, 10),
    updatedAt: raw.updatedAt
      ? String(raw.updatedAt).slice(0, 10)
      : raw.publishedAt
      ? String(raw.publishedAt).slice(0, 10)
      : new Date().toISOString().slice(0, 10),
    tags: Array.isArray(raw.tags)
      ? raw.tags.map((t) => String(t).trim()).filter(Boolean)
      : [],
    featured: Boolean(raw.featured),
    popular: Boolean(raw.popular),
    seoTitle: String(raw.seoTitle || title).trim(),
    seoDescription: String(raw.seoDescription || raw.excerpt || '').trim(),
    readingTime,
    headings,
    contentFormat: 'portableText',
    portableTextBody: body,
  };
}

export async function readAllSanityPosts() {
  const client = getSanityClient();
  if (!client) return [];

  try {
    const rawPosts = await client.fetch(
      ALL_POSTS_QUERY,
      {},
      { next: { revalidate: 60, tags: ['blog'] } }
    );
    return sortPostsByDate((rawPosts || []).map(normalizeSanityPost).filter(Boolean));
  } catch (error) {
    console.error('[blog/sanity-source] Failed to fetch posts:', error);
    return [];
  }
}

export async function readSanityPostBySlug(slug) {
  const client = getSanityClient();
  const normalizedSlug = slugify(slug);
  if (!client || !normalizedSlug) return null;

  try {
    const rawPost = await client.fetch(
      POST_BY_SLUG_QUERY,
      { slug: normalizedSlug },
      { next: { revalidate: 60, tags: ['blog', `blog:${normalizedSlug}`] } }
    );
    return normalizeSanityPost(rawPost);
  } catch (error) {
    console.error(`[blog/sanity-source] Failed to fetch "${normalizedSlug}":`, error);
    return null;
  }
}

export async function readAllSanitySlugs() {
  const client = getSanityClient();
  if (!client) return [];

  try {
    const items = await client.fetch(
      ALL_SLUGS_QUERY,
      {},
      { next: { revalidate: 60, tags: ['blog'] } }
    );
    return (items || []).map((item) => ({
      slug: item.slug,
      publishedAt: String(item.publishedAt || '').slice(0, 10),
      updatedAt: String(item.updatedAt || item.publishedAt || '').slice(0, 10),
    }));
  } catch (error) {
    console.error('[blog/sanity-source] Failed to fetch slugs:', error);
    return [];
  }
}
