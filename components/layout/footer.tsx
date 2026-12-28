
'use client';

import Link from 'next/link';
import { Allura } from 'next/font/google';

import {
  Linkedin,
  Github,
  Mail,
  ArrowUp,
  Sparkles,
} from 'lucide-react';

const signatureFont = Allura({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/zahra-hajizadeh-67b819274/',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/zahrahajizade',
    icon: Github,
  },
  {
    label: 'Email',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=zahra.hajizadeh79ce@gmail.com',
    icon: Mail,
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
        ? 'auto'
        : 'smooth',
    });
  };

  return (
    <footer
      lang="en"
      dir="ltr"
      className="relative isolate w-full
      overflow-hidden border-t border-indigo-100
      bg-gradient-to-br from-white
      via-[#fafaff] to-[#f3f1ff]"
    >
      {/* Decorative background waves */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute
        inset-x-0 top-0 -z-10
        h-[170px] w-full"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="footerWaveGradient">
            <stop
              offset="0%"
              stopColor="#c7d2fe"
              stopOpacity="0.15"
            />

            <stop
              offset="50%"
              stopColor="#818cf8"
              stopOpacity="0.35"
            />

            <stop
              offset="100%"
              stopColor="#c4b5fd"
              stopOpacity="0.15"
            />
          </linearGradient>
        </defs>

        {Array.from({ length: 16 }, (_, i) => (
          <path
            key={i}
            d={`M -100 ${110 + i * 4}
            C 180 ${30 + i * 6},
              300 ${240 - i * 2},
              550 ${160 + i * 2}
            S 750 ${-40 + i * 7},
              1000 ${100 + i * 4}
            S 1300 ${220 - i * 4},
              1540 ${70 + i * 5}`}
            stroke="url(#footerWaveGradient)"
            strokeWidth="0.8"
            opacity="0.65"
          />
        ))}
      </svg>

      {/* Main footer container */}
      <div
        className="relative mx-auto w-full
        max-w-[1200px] px-6 sm:px-12 lg:px-16"
      >
        {/* Signature and social links */}
        <div
          className="flex flex-col items-center
          justify-between gap-6 py-6
          md:flex-row md:py-8"
        >
          {/* Personal signature */}
          <Link
            href="/"
            aria-label="Zahra Hajizadeh — Home"
            className="group inline-flex flex-col
            items-center md:items-start"
          >
            <div className="relative inline-block">
              <span
                className={`${signatureFont.className}
                block whitespace-nowrap
                text-[34px] leading-[1.35]
                text-[#29236f]
                transition-colors duration-300
                group-hover:text-indigo-600
                sm:text-[38px]`}
              >
                Zahra Hajizadeh
              </span>

              {/* Signature underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 24"
                preserveAspectRatio="none"
                className="absolute -bottom-2
                left-0 h-[17px] w-full"
                fill="none"
              >
                <path
                  d="M 2 22 C 70 -14,
                  155 26, 298 4"
                  stroke="#4338ca"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Academic field */}
            <span
              className="mt-3 text-center
              text-[9px] font-medium uppercase
              tracking-[0.24em] text-slate-500
              sm:text-[10px]"
            >
              Artificial Intelligence
            </span>
          </Link>

          {/* Social media buttons */}
          <div
            className="flex flex-wrap items-center
            justify-center gap-3 sm:gap-4"
          >
            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex h-12 w-12
                  items-center justify-center
                  rounded-full border border-indigo-200
                  bg-white text-indigo-700
                  shadow-sm shadow-indigo-100/50
                  transition-all duration-300
                  ease-out
                  motion-safe:hover:-translate-y-1
                  motion-safe:hover:scale-105
                  hover:border-indigo-400
                  hover:shadow-md
                  hover:shadow-indigo-200/50
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-indigo-500
                  focus-visible:ring-offset-2
                  sm:h-14 sm:w-14"
                >
                  <Icon
                    size={20}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </a>
              );
            })}

            {/* Vertical divider */}
            <div
              aria-hidden="true"
              className="mx-1 h-9 w-px
              bg-indigo-200 sm:mx-2"
            />

            {/* Back to top */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="inline-flex h-12 w-12
              items-center justify-center
              rounded-full
              bg-gradient-to-br
              from-indigo-100 to-violet-200
              text-indigo-800
              shadow-sm
              transition-all duration-300
              ease-out
              motion-safe:hover:-translate-y-1
              motion-safe:hover:scale-105
              hover:shadow-md
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-indigo-500
              focus-visible:ring-offset-2
              sm:h-14 sm:w-14"
            >
              <ArrowUp
                size={21}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Horizontal divider */}
        <div
          aria-hidden="true"
          className="h-px w-full
          bg-gradient-to-r
          from-indigo-200 via-violet-300
          to-indigo-200"
        />

        {/* Copyright and design credit */}
        <div
          className="flex flex-col items-center
          justify-between gap-3
          py-4 sm:flex-row"
        >
          <p
            className="text-center text-[11px]
            leading-relaxed text-slate-500
            sm:text-left sm:text-[12px]"
          >
            © {currentYear}{' '}

            <span className="font-medium text-slate-600">
              Zahra Hajizadeh.
            </span>

            {' '}All rights reserved.
          </p>

          <div
            className="flex items-center gap-2
            text-[11px] text-slate-500
            sm:text-[12px]"
          >
            <Sparkles
              size={16}
              strokeWidth={1.6}
              className="text-violet-500"
              aria-hidden="true"
            />

            <span>
              Designed by{' '}

              <span className="font-semibold text-indigo-700">
                GPT
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
