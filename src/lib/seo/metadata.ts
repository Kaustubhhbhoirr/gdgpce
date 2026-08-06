import type { Metadata } from 'next';

import { siteConfig } from '@/config/site';

interface BuildMetadataOptions {
  title?: string;
  description?: string;
  /** Path only, e.g. "/events/flutter-forward-2026". Used for the canonical URL. */
  path?: string;
  /** Absolute or root-relative image path. Defaults to the generated site OG image. */
  image?: string;
  /** Set true on pages that must not appear in search results. */
  noIndex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
}

/**
 * Build page metadata.
 *
 * NO ROUTE SHIPS WITHOUT METADATA (ARCHITECTURE.md §10.4). A page with the
 * default OG card looks broken when shared on WhatsApp — which is how our
 * audience actually shares links.
 *
 * @example
 * export const metadata = buildMetadata({
 *   title: 'Events',
 *   description: 'Workshops, study jams, and hackathons at PCE.',
 *   path: '/events',
 * });
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = '/',
  image,
  noIndex = false,
  type = 'website',
  publishedTime,
}: BuildMetadataOptions = {}): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const resolvedTitle = title ? `${title} · ${siteConfig.name}` : siteConfig.fullName;
  const ogImage = image ?? '/opengraph-image';

  return {
    metadataBase: new URL(siteConfig.url),
    title: resolvedTitle,
    description,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: {
      type,
      url,
      siteName: siteConfig.name,
      title: resolvedTitle,
      description,
      locale: siteConfig.locale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: resolvedTitle }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description,
      images: [ogImage],
    },
  };
}
