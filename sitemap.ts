import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/company';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/#servizi`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/#preventivo`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/#contatti`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 }
  ];
}
