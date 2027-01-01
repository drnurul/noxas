/**
 * Modular Blog Service Layer
 *
 * Automatically uses Sanity CMS (`lib/blog/sanity-source.js`) when
 * `NEXT_PUBLIC_SANITY_PROJECT_ID` is configured, and falls back to local MDX files
 * (`lib/blog/mdx-source.js`) before Sanity is connected.
 */

import { readAllMdxPosts, readMdxPostBySlug } from '@/lib/blog/mdx-source';
import {
  readAllSanityPosts,
  readAllSanitySlugs,
  readSanityPostBySlug,
} from '@/lib/blog/sanity-source';
import { sortPostsByDate } from '@/lib/blog/utils';
import { isSanityConfigured } from '@/sanity/env';

function toPostSummary(post) {
  const {
    content: _content,
    portableTextBody: _portableTextBody,
    headings: _headings,
    ...summary
  } = post;
  return summary;
}

/**
 * Retrieve all published posts sorted by newest publication date.
 * @param {{ includeContent?: boolean }} [options]
 * @returns {Promise<Array<object>>}
 */
export async function getAllPosts({ includeContent = false } = {}) {
  const rawPosts = isSanityConfigured
    ? await readAllSanityPosts()
    : readAllMdxPosts().map((post) => ({ ...post, contentFormat: 'mdx' }));

  const sorted = sortPostsByDate(rawPosts);
  return includeContent ? sorted : sorted.map(toPostSummary);
}

/**
 * Retrieve a single post (including body & TOC headings) by slug.
 * @param {string} slug
 * @returns {Promise<object | null>}
 */
export async function getPostBySlug(slug) {
  if (isSanityConfigured) {
    return readSanityPostBySlug(slug);
  }
  const mdxPost = readMdxPostBySlug(slug);
  return mdxPost ? { ...mdxPost, contentFormat: 'mdx' } : null;
}

/**
 * Retrieve all slugs for static site generation and sitemap generation.
 * @returns {Promise<Array<{ slug: string, publishedAt: string, updatedAt: string }>>}
 */
export async function getAllPostSlugs() {
  if (isSanityConfigured) {
    return readAllSanitySlugs();
  }
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
  }));
}

/**
 * Retrieve the primary featured post (falls back to the newest post).
 * @returns {Promise<object | null>}
 */
export async function getFeaturedPost() {
  const posts = await getAllPosts();
  if (posts.length === 0) return null;
  return posts.find((post) => post.featured) || posts[0];
}

/**
 * Retrieve the latest N posts for homepage or sidebar previews.
 * @param {number} [limit]
 * @returns {Promise<Array<object>>}
 */
export async function getLatestPosts(limit = 3) {
  const posts = await getAllPosts();
  return posts.slice(0, limit);
}

/**
 * Retrieve all unique categories across published posts with counts.
 * @returns {Promise<Array<{ name: string, count: number }>>}
 */
export async function getAllCategories() {
  const posts = await getAllPosts();
  const counts = new Map();
  for (const post of posts) {
    counts.set(post.category, (counts.get(post.category) || 0) + 1);
  }
  return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
}

/**
 * Retrieve all unique tags across published posts.
 * @returns {Promise<string[]>}
 */
export async function getAllTags() {
  const posts = await getAllPosts();
  const tagSet = new Set();
  for (const post of posts) {
    for (const tag of post.tags || []) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet);
}

/**
 * Retrieve related posts scored by shared category and overlapping tags.
 * @param {string} currentSlug
 * @param {number} [limit]
 * @returns {Promise<Array<object>>}
 */
export async function getRelatedPosts(currentSlug, limit = 3) {
  const posts = await getAllPosts();
  const current = posts.find((p) => p.slug === currentSlug);
  if (!current) return posts.slice(0, limit);

  const currentTags = new Set((current.tags || []).map((t) => t.toLowerCase()));

  const scored = posts
    .filter((p) => p.slug !== currentSlug)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === current.category) score += 3;
      for (const tag of candidate.tags || []) {
        if (currentTags.has(tag.toLowerCase())) score += 2;
      }
      return { candidate, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return new Date(b.candidate.publishedAt) - new Date(a.candidate.publishedAt);
    });

  return scored.slice(0, limit).map((item) => item.candidate);
}

/**
 * Retrieve previous (older) and next (newer) posts relative to the current slug.
 * @param {string} currentSlug
 * @returns {Promise<{ previousPost: object | null, nextPost: object | null }>}
 */
export async function getAdjacentPosts(currentSlug) {
  const posts = await getAllPosts();
  const index = posts.findIndex((p) => p.slug === currentSlug);
  if (index === -1) {
    return { previousPost: null, nextPost: null };
  }

  return {
    nextPost: index > 0 ? posts[index - 1] : null,
    previousPost: index < posts.length - 1 ? posts[index + 1] : null,
  };
}
