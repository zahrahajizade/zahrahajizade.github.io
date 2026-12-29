
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = 'Research — Zahra Hajizadeh';

const description =
  'Research notes by Zahra Hajizadeh on Vision-Language Models, Multimodal Learning, Computer Vision, and Large Language Models, including studies of CLIP and Flamingo.';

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
  },

  twitter: {
    card: 'summary',
    title,
    description,
  },
};

export default function ResearchLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
