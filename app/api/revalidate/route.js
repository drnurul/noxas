import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

/**
 * Optional Sanity Webhook handler to trigger instant cache revalidation when you
 * publish or update a post in `/admin`.
 */
export async function POST(request) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET;
    const providedSecret =
      request.headers.get('x-sanity-secret') ||
      request.nextUrl.searchParams.get('secret');

    if (secret && providedSecret !== secret) {
      return NextResponse.json({ message: 'Invalid secret' }, { status: 401 });
    }

    const body = await request.json().catch(() => ({}));
    const slug = body?.slug?.current || body?.slug;

    revalidateTag('blog');
    revalidatePath('/');
    revalidatePath('/blog');
    revalidatePath('/sitemap.xml');

    if (slug) {
      revalidateTag(`blog:${slug}`);
      revalidatePath(`/blog/${slug}`);
    }

    return NextResponse.json({ revalidated: true, slug: slug || null });
  } catch (error) {
    console.error('[api/revalidate] Error:', error);
    return NextResponse.json({ message: 'Error revalidating' }, { status: 500 });
  }
}
