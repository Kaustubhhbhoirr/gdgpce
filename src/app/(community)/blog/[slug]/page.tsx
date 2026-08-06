import { notFound } from 'next/navigation';

import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({ title: 'Post', path: '/blog', noIndex: true });

/**
 * Blog post — RESERVED ROUTE.
 *
 * The route exists so the URL shape is locked now; the implementation lands in
 * M6 alongside MDX rendering. Returns 404 until there is content, because a
 * blog post page with no post is not a page.
 *
 * TODO(@gdgpce/content-team, M6): implement with generateStaticParams over the
 * posts collection, Article JSON-LD, and per-post OG images.
 */
export default function BlogPostPage() {
  notFound();
}
