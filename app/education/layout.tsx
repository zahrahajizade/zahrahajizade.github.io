import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: {
    absolute: 'Education — Zahra Hajizadeh',
  },

  description:
    'Academic background of Zahra Hajizadeh, M.Sc. student in Artificial Intelligence at the University of Kashan and B.Sc. graduate in Computer Engineering from Yasouj University.',

  openGraph: {
    title: 'Education — Zahra Hajizadeh',

    description:
      'Academic background in Artificial Intelligence and Computer Engineering, with research interests in vision-language models and multimodal learning.',

    type: 'website',

    siteName: 'Zahra Hajizadeh',
  },

  twitter: {
    card: 'summary',

    title: 'Education — Zahra Hajizadeh',

    description:
      'Academic background and research interests of Zahra Hajizadeh in Artificial Intelligence and Computer Engineering.',
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function EducationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
