/**
 * Pure utility helpers for blog content processing, formatting, and TOC extraction.
 */

const WORDS_PER_MINUTE = 200;

/**
 * Generate a URL-friendly slug from arbitrary text.
 * @param {string} value
 * @returns {string}
 */
export function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/['"`]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Strip markdown/MDX markup for accurate word count & reading time estimation.
 * @param {string} content
 * @returns {{ minutes: number, words: number, text: string }}
 */
export function calculateReadingTime(content = '') {
  const plainText = String(content)
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_~\-|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const words = plainText ? plainText.split(' ').length : 0;
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));

  return {
    minutes,
    words,
    text: `${minutes} min read`,
  };
}

/**
 * Format an ISO or YYYY-MM-DD date string into a readable editorial date.
 * @param {string} dateInput
 * @returns {string}
 */
export function formatBlogDate(dateInput) {
  if (!dateInput) return '';
  const parsed = new Date(dateInput);
  if (Number.isNaN(parsed.getTime())) return String(dateInput);

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

/**
 * Extract h2 and h3 headings from MDX source for Table of Contents generation.
 * Uses the same deterministic slugify + deduplication logic as MDX heading renderers.
 * @param {string} mdxContent
 * @returns {Array<{ id: string, text: string, level: number }>}
 */
export function extractHeadings(mdxContent = '') {
  const lines = String(mdxContent).split(/\r?\n/);
  const headings = [];
  const seenIds = new Map();
  let inCodeFence = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith('```') || line.startsWith('~~~')) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = line.match(/^(#{2,3})\s+(.+?)\s*#*$/);
    if (!match) continue;

    const level = match[1].length;
    const text = match[2]
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[`*_~]/g, '')
      .trim();

    if (!text) continue;

    const baseId = slugify(text) || 'section';
    const count = seenIds.get(baseId) || 0;
    seenIds.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count}`;

    headings.push({ id, text, level });
  }

  return headings;
}

/**
 * Create a deterministic heading ID tracker for rendering MDX headings consistently
 * with extractHeadings().
 */
export function createHeadingIdGenerator() {
  const seenIds = new Map();
  return (text) => {
    const baseId = slugify(text) || 'section';
    const count = seenIds.get(baseId) || 0;
    seenIds.set(baseId, count + 1);
    return count === 0 ? baseId : `${baseId}-${count}`;
  };
}

/**
 * Sort posts descending by publication date (newest first).
 * @param {Array} posts
 * @returns {Array}
 */
export function sortPostsByDate(posts = []) {
  return [...posts].sort((a, b) => {
    const timeA = new Date(a.publishedAt).getTime() || 0;
    const timeB = new Date(b.publishedAt).getTime() || 0;
    return timeB - timeA;
  });
}

/**
 * Normalize author frontmatter whether provided as a string or object.
 * @param {string | object} authorInput
 */
export function resolveAuthor(authorInput) {
  const fallback = {
    name: 'NOXAS Editorial Team',
    role: 'Web Engineering & Strategy',
    initials: 'NX',
    bio: 'Web architects, UI/UX designers, and technical SEO specialists building high-converting digital products at NOXAS.',
  };

  if (!authorInput) return fallback;

  if (typeof authorInput === 'string') {
    const name = authorInput.trim() || fallback.name;
    return {
      ...fallback,
      name,
      initials: getInitials(name),
    };
  }

  const name = (authorInput.name || fallback.name).trim();
  return {
    name,
    role: authorInput.role || fallback.role,
    initials: authorInput.initials || getInitials(name),
    bio: authorInput.bio || fallback.bio,
  };
}

function getInitials(name) {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'NX';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
