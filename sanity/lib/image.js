import createImageUrlBuilder from '@sanity/image-url';
import { dataset, isSanityConfigured, projectId } from '@/sanity/env';

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

/**
 * Build an optimized Sanity CDN image URL from an image asset reference.
 * @param {object} source
 */
export function urlForImage(source) {
  if (!builder || !source?.asset) return null;
  return builder.image(source).auto('format').fit('max');
}
