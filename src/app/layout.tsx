import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';

import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { SkipLink } from '@/components/layout/skip-link';
import { ThemeProvider } from '@/components/providers/theme-provider';
// THEME_STORAGE_KEY comes from lib/theme, NOT from the provider. Importing a
// value from a 'use client' module into a Server Component yields a client
// reference proxy, which stringifies into broken JS inside the script below.
// See the comment block in src/lib/theme.ts.
import { THEME_STORAGE_KEY } from '@/lib/theme';
import { organizationJsonLd } from '@/lib/seo/json-ld';
import { buildMetadata } from '@/lib/seo/metadata';
import '@/styles/globals.css';

/**
 * Fonts — self-hosted via next/font (ARCHITECTURE.md §13.2).
 * Zero layout shift, no render-blocking request to Google's servers, and no
 * third-party privacy exposure for our visitors.
 *
 * See tokens.css for why we are NOT using Google Sans (it is proprietary).
 */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = buildMetadata();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // NOT maximum-scale=1 — blocking pinch-zoom fails WCAG 1.4.4.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0f19' },
  ],
};

/**
 * Applies the stored theme BEFORE first paint, preventing a flash of the wrong
 * theme. This must be a blocking inline script — deferring it defeats the
 * entire purpose. It is intentionally tiny and has no dependencies.
 */
const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('${THEME_STORAGE_KEY}');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = stored || (prefersDark ? 'dark' : 'light');
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      // suppressHydrationWarning is required and correct here: the script above
      // mutates data-theme before React hydrates, so server and client markup
      // legitimately differ on this one attribute.
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          // Build-time content only, never user input. See lib/seo/json-ld.ts.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
      </head>
      <body className="bg-surface text-fg flex min-h-dvh flex-col antialiased">
        <ThemeProvider>
          {/* MUST be the first focusable element in the document. */}
          <SkipLink />
          <SiteHeader />

          <main id="main-content" tabIndex={-1} className="flex-1">
            {children}
          </main>

          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
