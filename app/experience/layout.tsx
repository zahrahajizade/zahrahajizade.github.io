import site from '@/lib/site';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = site.seo.experience.title;

const description = site.seo.experience.description;

export const metadata: Metadata = {
  title: { absolute: title },

  description,

  alternates: {
    canonical: '/experience/',
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Zahra Hajizadeh',
    title,
    description,
    url: '/experience/',
    images: [
      {
        url: site.seo.experience.image,
        alt: 'Zahra Hajizadeh — Academic Portfolio',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [site.seo.experience.image],
  },
};

export default function ExperienceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
