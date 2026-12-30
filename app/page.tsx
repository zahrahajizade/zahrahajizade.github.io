
import type { Metadata } from 'next';
import HomeContent from './home-content';

const title = 'Zahra Hajizadeh — Artificial Intelligence';

const description =
  'Explore the academic portfolio of Zahra Hajizadeh, M.Sc. student in Artificial Intelligence at the University of Kashan, focusing on Vision-Language Models, Multimodal Learning, Computer Vision, and Large Language Models.';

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
        url: '/images/social-preview.png',
        alt: 'Zahra Hajizadeh — Academic Portfolio',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/social-preview.png'],
  },
};

export default function HomePage() {
  return <HomeContent />;
}
