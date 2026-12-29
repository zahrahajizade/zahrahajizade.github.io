
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = 'Experience — Zahra Hajizadeh';

const description =
  'Teaching and academic experience of Zahra Hajizadeh, including teaching assistant roles in Machine Learning and Pattern Recognition at the University of Kashan, Introduction to Programming at Yasouj University, and experience as a Python Instructor.';

export const metadata: Metadata = {
  title: {
    absolute: title,
  },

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
  },

  twitter: {
    card: 'summary',
    title,
    description,
  },
};

export default function ExperienceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
