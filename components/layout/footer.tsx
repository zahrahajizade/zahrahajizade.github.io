'use client';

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
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      lang="en"
      dir="ltr"
      className="relative isolate overflow-hidden
      bg-[#fafaff] text-slate-700"
    >

      {/* Soft background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        inset-0 -z-10"
        style={{
          background:
            'linear-gradient(135deg, #ffffff 0%, #fafaff 50%, #f5f3ff 100%)',
        }}
      />

      {/* Soft purple glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        -bottom-48 right-[10%] -z-10
        h-[350px] w-[550px]
        rounded-full bg-violet-200/20
        blur-[100px]"
      />

      {/* Top border */}
      <div
        className="h-px w-full
        bg-gradient-to-r
        from-transparent via-indigo-200
        to-transparent"
      />

      {/* Decorative background waves */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute
        inset-x-0 top-0 -z-10
        h-[78%] w-full"
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient
            id="footerWaveGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop
              offset="0%"
              stopColor="#818cf8"
              stopOpacity="0.08"
            />

            <stop
              offset="35%"
              stopColor="#a78bfa"
              stopOpacity="0.22"
            />

            <stop
              offset="65%"
              stopColor="#818cf8"
              stopOpacity="0.25"
            />

            <stop
              offset="100%"
              stopColor="#c4b5fd"
              stopOpacity="0.12"
            />
          </linearGradient>
        </defs>

        {Array.from({ length: 16 }, (_, i) => (
          <path
            key={i}
            d={`
              M -100 ${110 + i * 5}
              C 120 ${10 + i * 8},
                310 ${280 - i * 4},
                540 ${155 + i * 3}
              S 820 ${-10 + i * 8},
                1040 ${120 + i * 4}
              S 1320 ${10 + i * 6},
                1540 ${95 + i * 3}
            `}
            stroke="url(#footerWaveGradient)"
            strokeWidth="1"
            opacity={0.65}
          />
        ))}
      </svg>

      {/* Footer container */}
      <div
        className="mx-auto w-full max-w-[1200px]
        px-7 sm:px-12 lg:px-16"
      >

        {/* Main footer content */}
        <div
          className="flex flex-col items-center
          justify-between gap-8
          py-10 md:flex-row md:py-12"
        >

          {/* Signature */}
          <div
            className="flex flex-col items-center
            md:items-start"
          >
            <div className="group relative inline-block">

              <span
                className={`${signatureFont.className}
                inline-block whitespace-nowrap
                -rotate-2
                bg-gradient-to-r
                from-[#16165c]
                via-[#27217d]
                to-[#4338ca]
                bg-clip-text
                px-2 pb-2
                text-[38px] leading-[1.35]
                text-transparent
                transition-transform
                duration-500 ease-out
                motion-safe:group-hover:-rotate-1
                motion-safe:group-hover:scale-105
                sm:text-[44px]`}
              >
                Zahra Hajizadeh
              </span>

              {/* Handwritten signature underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 280 30"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none
                absolute -bottom-1 left-0
                h-[24px] w-full"
              >
                <defs>
                  <linearGradient
                    id="footerSignatureGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop
                      offset="0%"
                      stopColor="#312e81"
                    />

                    <stop
                      offset="55%"
                      stopColor="#3730a3"
                    />

                    <stop
                      offset="100%"
                      stopColor="#6366f1"
                    />
                  </linearGradient>
                </defs>

                <path
                  d="
                    M 3 26
                    C 28 2, 95 1, 150 10
                    C 205 19, 245 14, 277 5
                  "
                  stroke="url(#footerSignatureGradient)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

            </div>

            {/* Academic field */}
            <p
              className="mt-4 text-center
              text-[11px] font-medium
              uppercase tracking-[0.23em]
              text-slate-500
              md:pl-2"
            >
              Artificial Intelligence
            </p>

          </div>

          {/* Social media buttons */}
          <div
            className="flex items-center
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
                  className="group flex
                  h-11 w-11 items-center
                  justify-center
                  rounded-full
                  border border-indigo-200
                  bg-white
                  text-indigo-800
                  shadow-sm shadow-indigo-200/60
                  transition-all
                  duration-300 ease-out
                  motion-safe:hover:-translate-y-1
                  motion-safe:hover:scale-110
                  hover:border-indigo-400
                  hover:bg-white
                  hover:text-indigo-600
                  hover:shadow-lg
                  hover:shadow-indigo-200/60
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-indigo-400
                  focus-visible:ring-offset-2
                  sm:h-12 sm:w-12"
                >
                  <Icon
                    size={21}
                    strokeWidth={1.8}
                  />
                </a>
              );
            })}

            {/* Vertical divider */}
            <div
              aria-hidden="true"
              className="mx-1 h-8 w-px
              bg-indigo-200"
            />

            {/* Scroll to top button */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="group flex
              h-11 w-11 items-center
              justify-center rounded-full
              border border-indigo-100
              bg-gradient-to-br
              from-indigo-100 to-violet-200
              text-indigo-800
              shadow-sm shadow-indigo-200/70
              transition-all duration-300
              ease-out
              motion-safe:hover:scale-110
              hover:shadow-lg
              hover:shadow-indigo-200/70
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-indigo-400
              sm:h-12 sm:w-12"
            >
              <ArrowUp
                size={23}
                strokeWidth={2}
                className="transition-transform
                duration-300 ease-out
                motion-safe:group-hover:-translate-y-1"
              />
            </button>

          </div>
        </div>

        {/* Horizontal divider */}
        <div
          aria-hidden="true"
          className="h-px w-full
          bg-gradient-to-r
          from-indigo-200
          via-violet-300
          to-indigo-200"
        />

        {/* Copyright and design credit */}
        <div
          className="flex flex-col items-center
          justify-between gap-3
          py-6 sm:flex-row"
        >

          {/* Copyright */}
          <p
            className="text-center
            text-[13px] leading-6
            text-slate-500"
          >
            © {currentYear}{' '}
            <span className="font-medium text-slate-600">
              Zahra Hajizadeh.
            </span>
            {' '}All rights reserved.
          </p>

          {/* Designed by GPT */}
          <div
            className="group flex items-center
            gap-2 text-[13px]
            text-slate-500"
          >
            <Sparkles
              size={17}
              strokeWidth={1.8}
              className="text-violet-500
              transition-transform
              duration-500 ease-out
              motion-safe:group-hover:rotate-12
              motion-safe:group-hover:scale-110"
            />

            <span>
              Designed by{' '}
              <span
                className="bg-gradient-to-r
                from-indigo-900
                to-indigo-600
                bg-clip-text
                font-bold text-transparent"
              >
                GPT
              </span>
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
