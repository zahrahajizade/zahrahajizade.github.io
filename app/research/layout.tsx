import site from '@/lib/site';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = site.seo.research.title;

const description = site.seo.research.description;

export const metadata: Metadata = {
  title: {
    absolute: title,
  },

  description,

  alternates: {
    canonical: '/research/',
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Zahra Hajizadeh',
    title,
    description,
    url: '/research/',
    images: [
      {
        url: site.seo.research.image,
        alt: 'Zahra Hajizadeh — Academic Portfolio',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [site.seo.research.image],
  },
};

export default function ResearchLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
