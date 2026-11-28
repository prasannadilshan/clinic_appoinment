import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.AUTH_URL ?? 'https://lumeramedical.example';

  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/about',
          '/specialties',
          '/doctors',
          '/appointments',
          '/contact',
        ],
        disallow: ['/admin', '/patient', '/doctor', '/login', '/api'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
