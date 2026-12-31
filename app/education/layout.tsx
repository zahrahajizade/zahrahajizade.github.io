import site from '@/lib/site';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = site.seo.education.title;

const description = site.seo.education.description;

export const metadata: Metadata = {
  title: { absolute: title },

  description,

  alternates: {
    canonical: '/education/',
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Zahra Hajizadeh',
    title,
    description,
    url: '/education/',
    images: [
      {
        url: site.seo.education.image,
        alt: 'Zahra Hajizadeh — Academic Portfolio',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [site.seo.education.image],
  },
};

export default function EducationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
