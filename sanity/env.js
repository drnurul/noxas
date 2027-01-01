export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01';

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';

/**
 * True only when a valid Sanity project ID is configured in environment variables.
 * Prevents build/runtime crashes before Sanity is connected and enables clean MDX fallback.
 */
export const isSanityConfigured = Boolean(
  projectId && /^[a-z0-9-]+$/i.test(projectId.trim())
);
