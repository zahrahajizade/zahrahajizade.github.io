import site from '@/lib/site';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = site.seo.projects.title;

const description = site.seo.projects.description;

export const metadata: Metadata = {
  title: { absolute: title },

  description,

  alternates: {
    canonical: '/projects/',
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Zahra Hajizadeh',
    title,
    description,
    url: '/projects/',
    images: [
      {
        url: site.seo.projects.image,
        alt: 'Zahra Hajizadeh — Academic Portfolio',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [site.seo.projects.image],
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
