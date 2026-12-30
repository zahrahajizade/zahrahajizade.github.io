
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = 'Education — Zahra Hajizadeh';

const description =
  'Academic background of Zahra Hajizadeh, M.Sc. student in Artificial Intelligence at the University of Kashan and B.Sc. graduate in Computer Engineering from Yasouj University, with research interests in Vision-Language Models and Multimodal Learning.';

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

export default function EducationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
