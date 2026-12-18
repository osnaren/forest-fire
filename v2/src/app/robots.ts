import { siteConfig } from '@/config/pages';
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // A bare /api prefix also blocks the public /api-docs page.
      disallow: ['/api$', '/api/'],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
