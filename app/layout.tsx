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

export const metadata: Metadata = {
  title: 'Zahra Hajizadeh | Artificial Intelligence',
  description:
    'Academic portfolio of Zahra Hajizadeh, M.Sc. Student in Artificial Intelligence at the University of Kashan.',
  icons: {
    icon: '/favicon.ico',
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

            <main className="flex-grow pt-16">
              {children}
            </main>

            <Footer />

          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
