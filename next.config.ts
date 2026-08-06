import type { NextConfig } from 'next';

/**
 * Next.js configuration.
 *
 * Owned by @gdgpce/platform (see .github/CODEOWNERS) — changes here require two approvals.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Fail the production build on type or lint errors. A broken build is
  // always preferable to a broken deploy. See ARCHITECTURE.md §11.5.
  typescript: { ignoreBuildErrors: false },
  eslint: { ignoreDuringBuilds: false },

  images: {
    // AVIF first, WebP fallback. See ARCHITECTURE.md §13.2.
    formats: ['image/avif', 'image/webp'],
    // Remote patterns are added here when we start serving images from a CDN or CMS (M6).
    remotePatterns: [],
  },

  // Security headers. Tightened with a full CSP in M7 (see docs/runbooks/deploy.md).
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },

  /**
   * Permanent redirects.
   *
   * Slugs are permanent (ARCHITECTURE.md §10.4). If a URL must change, add the
   * redirect HERE, in the SAME pull request as the rename. Never break a link
   * that exists in the wild — our links live on posters and Instagram stories.
   */
  async redirects() {
    return [];
  },
};

export default nextConfig;
