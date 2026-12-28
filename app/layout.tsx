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

export const metadata: Metadata = {
  title: 'Zahra Hajizadeh — Artificial Intelligence',

  description:
    'Academic portfolio of Zahra Hajizadeh, M.Sc. Student in Artificial Intelligence at the University of Kashan.',

  icons: {
    icon: [
      {
        url: favicon,
        type: 'image/svg+xml',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-[#fafbff]`}>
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
