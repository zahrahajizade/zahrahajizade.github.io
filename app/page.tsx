import site from '@/lib/site';
import type { Metadata } from 'next';
import HomeContent from './home-content';

const title = site.seo.home.title;

const description = site.seo.home.description;

export const metadata: Metadata = {
  title: { absolute: title },

  description,

  alternates: {
    canonical: '/',
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Zahra Hajizadeh',
    title,
    description,
    url: '/',
    images: [
      {
        url: site.seo.home.image,
        alt: 'Zahra Hajizadeh — Academic Portfolio',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [site.seo.home.image],
  },
};

export default function HomePage() {
  return <HomeContent />;
}
