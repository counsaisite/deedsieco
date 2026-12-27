import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { publicPaths, SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of publicPaths) {
      let url: string;
      if (path === '' && locale === routing.defaultLocale) {
        url = `${SITE_URL}/`;
      } else if (path === '') {
        url = `${SITE_URL}/${locale}`;
      } else if (locale === routing.defaultLocale) {
        url = `${SITE_URL}/en/${path}`;
      } else {
        url = `${SITE_URL}/${locale}/${path}`;
      }

      entries.push({
        url,
        lastModified,
        changeFrequency: path === '' ? 'daily' : path === 'feed' || path === 'leaderboard' ? 'hourly' : 'weekly',
        priority: path === '' ? 1 : path === 'join' || path === 'about' || path === 'help' ? 0.8 : 0.6,
      });
    }
  }

  return entries;
}