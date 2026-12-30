
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = 'Projects — Zahra Hajizadeh';

const description =
  'Explore academic and technical projects by Zahra Hajizadeh in Artificial Intelligence, Machine Learning, and Computer Engineering, including IoT-based environmental monitoring and LSTM-based temperature forecasting.';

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

export default function ProjectsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
