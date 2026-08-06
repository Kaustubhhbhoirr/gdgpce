import type { MetadataRoute } from 'next';

import { siteConfig } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Reserved for the authenticated areas that land post-M7.
      disallow: ['/api/', '/admin/', '/dashboard/'],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
