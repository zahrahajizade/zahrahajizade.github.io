import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

/* =========================================
   Website information
========================================= */

const siteUrl = 'https://zahrahajizadeh.cv';
const siteName = 'Zahra Hajizadeh';

const siteDescription =
  'Academic portfolio of Zahra Hajizadeh, M.Sc. student in Artificial Intelligence at the University of Kashan, with research interests in Vision-Language Models, Multimodal Learning, Computer Vision, and Large Language Models.';

/* =========================================
   Favicon
========================================= */

const favicon = `data:image/svg+xml,${encodeURIComponent(`
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    width="64"
    height="64"
  >
    <defs>
      <linearGradient
        id="gradient"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#4338ca"/>
        <stop offset="100%" stop-color="#8b5cf6"/>
      </linearGradient>
    </defs>

    <rect
      width="64"
      height="64"
      rx="15"
      fill="url(#gradient)"
    />

    <path
      d="M9 49 L21 15 H28 L40 49
         H32 L29.5 41 H19.5 L17 49 Z
         M21.5 34 H27.5 L24.5 24 Z"
      fill="white"
      fill-rule="evenodd"
    />

    <rect
      x="45"
      y="15"
      width="8"
      height="34"
      rx="1.5"
      fill="white"
    />
  </svg>
`)}`;

/* =========================================
   Global SEO metadata
========================================= */

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'Zahra Hajizadeh — Artificial Intelligence',
    template: '%s — Zahra Hajizadeh',
  },

  description: siteDescription,

  applicationName: siteName,

  authors: [
    {
      name: siteName,
      url: siteUrl,
    },
  ],

  creator: siteName,

  publisher: siteName,

  keywords: [
    'Zahra Hajizadeh',
    'Artificial Intelligence',
    'Vision-Language Models',
    'VLM',
    'Multimodal Learning',
    'Computer Vision',
    'Large Language Models',
    'LLM',
    'Deep Learning',
    'Machine Learning',
    'University of Kashan',
    'Academic Portfolio',
  ],

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName,

    title: 'Zahra Hajizadeh — Artificial Intelligence',

    description: siteDescription,

    images: [
      {
        url: '/images/social-preview.png',
        width: 1734,
        height: 907,
        alt: 'Zahra Hajizadeh — Academic Portfolio',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',

    title: 'Zahra Hajizadeh — Artificial Intelligence',

    description: siteDescription,

    images: ['/images/social-preview.png'],
  },

  icons: {
    icon: [
      {
        url: favicon,
        type: 'image/svg+xml',
      },
    ],
  },
};

/* =========================================
   Person structured data
========================================= */

const personSchema = {
  '@context': 'https://schema.org',

  '@type': 'Person',

  '@id': `${siteUrl}/#person`,

  name: siteName,

  url: `${siteUrl}/`,

  image: `${siteUrl}/images/profile.webp`,

  description: siteDescription,

  jobTitle: 'M.Sc. Student in Artificial Intelligence',

  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Kashan',
  },

  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Yasouj University',
  },

  knowsAbout: [
    'Artificial Intelligence',
    'Vision-Language Models',
    'Multimodal Learning',
    'Computer Vision',
    'Large Language Models',
    'Natural Language Processing',
    'Deep Learning',
    'Machine Learning',
  ],

  sameAs: [
    'https://github.com/zahrahajizade',
    'https://www.linkedin.com/in/zahra-hajizadeh-67b819274/',
  ],
};

/* =========================================
   Website structured data
========================================= */

const websiteSchema = {
  '@context': 'https://schema.org',

  '@type': 'WebSite',

  '@id': `${siteUrl}/#website`,

  url: `${siteUrl}/`,

  name: siteName,

  description: siteDescription,

  inLanguage: 'en',

  publisher: {
    '@id': `${siteUrl}/#person`,
  },
};

/* =========================================
   Root layout
========================================= */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-[#fafbff]`}>

        {/* Person structured data */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(
              /</g,
              '\\u003c'
            ),
          }}
        />

        {/* Website structured data */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(
              /</g,
              '\\u003c'
            ),
          }}
        />

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
        >
          <div className="relative flex min-h-screen flex-col">

            <Navbar />

            <main className="flex-grow">
              {children}
            </main>

            <Footer />

          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
