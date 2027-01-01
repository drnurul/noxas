import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import {
  calculateReadingTime,
  extractHeadings,
  resolveAuthor,
  slugify,
  sortPostsByDate,
} from '@/lib/blog/utils';

const BLOG_CONTENT_DIR = path.join(process.cwd(), 'content', 'blog');
const PUBLIC_DIR = path.join(process.cwd(), 'public');
export const DEFAULT_COVER_IMAGE = '/images/blog/default-cover.webp';

/**
 * Verify local image path exists inside /public; fall back gracefully if missing.
 * Remote http(s) URLs are preserved for future headless CMS compatibility.
 * @param {string} imagePath
 * @returns {string}
 */
function resolveCoverImage(imagePath) {
  if (!imagePath || typeof imagePath !== 'string') {
    return DEFAULT_COVER_IMAGE;
  }

  const trimmed = imagePath.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const normalized = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const diskPath = path.join(PUBLIC_DIR, normalized.replace(/^\/+/, ''));

  try {
    if (fs.existsSync(diskPath)) {
      return normalized;
    }
  } catch {
    return DEFAULT_COVER_IMAGE;
  }

  return DEFAULT_COVER_IMAGE;
}

/**
 * Parse a single MDX/Markdown file into a normalized post record.
 * @param {string} fileName
 * @returns {object | null}
 */
function parseMdxPostFile(fileName) {
  const fullPath = path.join(BLOG_CONTENT_DIR, fileName);

  try {
    const rawFile = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(rawFile);

    if (data?.draft === true) {
      return null;
    }

    const baseName = fileName.replace(/\.(mdx|md)$/i, '');
    const slug = slugify(data?.slug || baseName);
    const title = String(data?.title || baseName).trim();
    const excerpt = String(data?.excerpt || '').trim();
    const publishedAt = data?.publishedAt
      ? String(data.publishedAt)
      : new Date().toISOString().slice(0, 10);
    const updatedAt = data?.updatedAt ? String(data.updatedAt) : publishedAt;

    const tags = Array.isArray(data?.tags)
      ? data.tags.map((tag) => String(tag).trim()).filter(Boolean)
      : [];

    const readingTime = calculateReadingTime(content);
    const headings = extractHeadings(content);

    return {
      slug,
      title,
      excerpt,
      coverImage: resolveCoverImage(data?.coverImage),
      coverAlt: String(data?.coverAlt || `${title} — NOXAS Blog`).trim(),
      category: String(data?.category || 'Web Development').trim(),
      author: resolveAuthor(data?.author),
      publishedAt,
      updatedAt,
      tags,
      featured: Boolean(data?.featured),
      popular: Boolean(data?.popular),
      seoTitle: String(data?.seoTitle || title).trim(),
      seoDescription: String(data?.seoDescription || excerpt).trim(),
      readingTime,
      headings,
      content,
    };
  } catch (error) {
    console.error(`[blog/mdx-source] Failed to parse "${fileName}":`, error);
    return null;
  }
}

/**
 * Read and parse all published MDX articles from `content/blog/`.
 * @returns {Array<object>}
 */
export function readAllMdxPosts() {
  try {
    if (!fs.existsSync(BLOG_CONTENT_DIR)) {
      return [];
    }

    const files = fs
      .readdirSync(BLOG_CONTENT_DIR)
      .filter((name) => /\.(mdx|md)$/i.test(name));

    const posts = files.map(parseMdxPostFile).filter(Boolean);
    return sortPostsByDate(posts);
  } catch (error) {
    console.error('[blog/mdx-source] Failed to read blog directory:', error);
    return [];
  }
}

/**
 * Read a single MDX post by slug.
 * @param {string} slug
 * @returns {object | null}
 */
export function readMdxPostBySlug(slug) {
  const normalizedSlug = slugify(slug);
  if (!normalizedSlug) return null;

  const allPosts = readAllMdxPosts();
  return allPosts.find((post) => post.slug === normalizedSlug) || null;
}
