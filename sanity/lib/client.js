import { createClient } from 'next-sanity';
import { apiVersion, dataset, isSanityConfigured, projectId } from '@/sanity/env';

let cachedClient = null;

/**
 * Lazily return a configured Sanity client, or `null` when Sanity env vars are absent.
 */
export function getSanityClient() {
  if (!isSanityConfigured) {
    return null;
  }

  if (!cachedClient) {
    cachedClient = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      perspective: 'published',
    });
  }

  return cachedClient;
}
