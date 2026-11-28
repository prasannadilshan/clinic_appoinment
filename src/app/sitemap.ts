import type { MetadataRoute } from 'next';
import { DOCTORS } from '@/data/doctors';
import { SPECIALTIES } from '@/data/specialties';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.AUTH_URL ?? 'https://lumeramedical.example';

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/specialties',
    '/doctors',
    '/appointments',
    '/appointments/book',
    '/contact',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date('2026-11-27'),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.8,
  }));

  const specialtyRoutes: MetadataRoute.Sitemap = SPECIALTIES.map((spec) => ({
    url: `${baseUrl}/specialties/${spec.slug}`,
    lastModified: new Date('2026-11-27'),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const doctorRoutes: MetadataRoute.Sitemap = DOCTORS.map((doc) => ({
    url: `${baseUrl}/doctors/${doc.slug}`,
    lastModified: new Date('2026-11-27'),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...specialtyRoutes, ...doctorRoutes];
}
