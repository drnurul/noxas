/**
 * One-time seed script to import the 5 starter MDX articles, cover images,
 * categories, and authors from `content/blog/` into your Sanity CMS project.
 *
 * Usage:
 *   1. Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and
 *      SANITY_API_WRITE_TOKEN in `.env.local`
 *   2. Run: npm run seed:sanity
 */

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { createClient } from 'next-sanity';

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const value = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, '');
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvLocal();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    'Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in .env.local'
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2025-01-01',
  token,
  useCdn: false,
});

function slugify(text = '') {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/['"`]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

let keyCounter = 0;
const nextKey = () => `k_${++keyCounter}`;

function mdxToPortableText(mdxBody) {
  const lines = mdxBody.split(/\r?\n/);
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (line.startsWith('<Callout')) {
      const titleMatch = line.match(/title="([^"]*)"/);
      const typeMatch = line.match(/type="([^"]*)"/);
      const inner = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('</Callout>')) {
        inner.push(lines[i].trim());
        i++;
      }
      i++;
      blocks.push({
        _type: 'callout',
        _key: nextKey(),
        type: typeMatch?.[1] || 'tip',
        title: titleMatch?.[1] || 'Key Takeaway',
        body: inner.join(' ').trim(),
      });
      continue;
    }

    if (line.startsWith('## ')) {
      blocks.push({
        _type: 'block',
        _key: nextKey(),
        style: 'h2',
        children: [{ _type: 'span', _key: nextKey(), text: line.slice(3).trim() }],
      });
      i++;
      continue;
    }

    if (line.startsWith('### ')) {
      blocks.push({
        _type: 'block',
        _key: nextKey(),
        style: 'h3',
        children: [{ _type: 'span', _key: nextKey(), text: line.slice(4).trim() }],
      });
      i++;
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      blocks.push({
        _type: 'block',
        _key: nextKey(),
        style: 'normal',
        listItem: 'bullet',
        level: 1,
        children: [
          {
            _type: 'span',
            _key: nextKey(),
            text: line.slice(2).replace(/\*\*(.*?)\*\*/g, '$1').trim(),
          },
        ],
      });
      i++;
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      blocks.push({
        _type: 'block',
        _key: nextKey(),
        style: 'normal',
        listItem: 'number',
        level: 1,
        children: [
          {
            _type: 'span',
            _key: nextKey(),
            text: line.replace(/^\d+\.\s+/, '').replace(/\*\*(.*?)\*\*/g, '$1').trim(),
          },
        ],
      });
      i++;
      continue;
    }

    if (line.startsWith('|')) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      blocks.push({
        _type: 'codeBlock',
        _key: nextKey(),
        language: 'markdown',
        code: tableLines.join('\n'),
      });
      continue;
    }

    const cleanText = line
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\*(.*?)\*/g, '$1');

    blocks.push({
      _type: 'block',
      _key: nextKey(),
      style: 'normal',
      children: [{ _type: 'span', _key: nextKey(), text: cleanText }],
    });
    i++;
  }

  return blocks;
}

const blogDir = path.join(process.cwd(), 'content', 'blog');
const files = fs.readdirSync(blogDir).filter((f) => /\.mdx?$/i.test(f));

const standardCategories = [
  'Artificial Intelligence',
  'AI Tools',
  'Technology',
  'Development',
  'Startups',
  'SaaS',
  'Innovation',
];

for (const catName of standardCategories) {
  const catSlug = slugify(catName);
  await client.createOrReplace({
    _id: `category-${catSlug}`,
    _type: 'category',
    title: catName,
    slug: { _type: 'slug', current: catSlug },
  });
}

for (const file of files) {
  const raw = fs.readFileSync(path.join(blogDir, file), 'utf8');
  const { data, content } = matter(raw);
  const slug = data.slug || slugify(data.title);

  const categorySlug = slugify(data.category || 'Web Development');
  const categoryId = `category-${categorySlug}`;
  await client.createOrReplace({
    _id: categoryId,
    _type: 'category',
    title: data.category || 'Web Development',
    slug: { _type: 'slug', current: categorySlug },
  });

  const authorName = data.author?.name || 'NOXAS Editorial Team';
  const authorSlug = slugify(authorName);
  const authorId = `author-${authorSlug}`;
  await client.createOrReplace({
    _id: authorId,
    _type: 'author',
    name: authorName,
    slug: { _type: 'slug', current: authorSlug },
    role: data.author?.role || 'Web Engineering & Strategy, NOXAS',
    initials: data.author?.initials || 'NX',
    bio: 'Web architects, UI/UX designers, and technical SEO specialists building high-converting digital products at NOXAS.',
  });

  let coverAssetRef = null;
  if (data.coverImage && !data.coverImage.startsWith('http')) {
    const imgPath = path.join(process.cwd(), 'public', data.coverImage.replace(/^\/+/, ''));
    if (fs.existsSync(imgPath)) {
      const asset = await client.assets.upload(
        'image',
        fs.createReadStream(imgPath),
        { filename: path.basename(imgPath) }
      );
      coverAssetRef = {
        _type: 'image',
        alt: data.coverAlt || data.title,
        asset: { _type: 'reference', _ref: asset._id },
      };
    }
  }

  await client.createOrReplace({
    _id: `post-${slug}`,
    _type: 'post',
    title: data.title,
    slug: { _type: 'slug', current: slug },
    excerpt: data.excerpt,
    ...(coverAssetRef ? { coverImage: coverAssetRef } : {}),
    category: { _type: 'reference', _ref: categoryId },
    author: { _type: 'reference', _ref: authorId },
    publishedAt: new Date(data.publishedAt || Date.now()).toISOString(),
    updatedAt: new Date(data.updatedAt || data.publishedAt || Date.now()).toISOString(),
    tags: data.tags || [],
    featured: Boolean(data.featured),
    popular: Boolean(data.popular),
    seoTitle: data.seoTitle || data.title,
    seoDescription: data.seoDescription || data.excerpt,
    body: mdxToPortableText(content),
  });

  console.log(`Seeded post: ${slug}`);
}

console.log('Done! All MDX blog posts imported into Sanity.');
