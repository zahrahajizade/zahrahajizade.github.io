
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const siteUrl = 'https://zahrahajizade.github.io';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
    },
    {
      url: `${siteUrl}/education/`,
    },
    {
      url: `${siteUrl}/research/`,
    },
    {
      url: `${siteUrl}/articles/`,
    },
    {
      url: `${siteUrl}/projects/`,
    },
    {
      url: `${siteUrl}/experience/`,
    },
    {
      url: `${siteUrl}/skills/`,
    },
  ];
}
