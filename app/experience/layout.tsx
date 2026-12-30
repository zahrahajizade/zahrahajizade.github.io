
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = 'Experience — Zahra Hajizadeh';

const description =
  'Teaching and academic experience of Zahra Hajizadeh, including teaching assistant roles in Machine Learning and Pattern Recognition at the University of Kashan, Introduction to Programming at Yasouj University, and experience as a Python Instructor.';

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

export default function ExperienceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
