import ContactLink from '../contact-link';
import Link from 'next/link';
import { Caveat } from 'next/font/google';

import {
  Linkedin,
  Github,
  Mail,
  ArrowUp,
  Sparkles,
} from 'lucide-react';

const signatureFont = Caveat({
  weight: '600',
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
    href: 'mailto:zahra.hajizadeh79ce@gmail.com',
    icon: Mail,
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();


  return (
    <footer
      lang="en"
      dir="ltr"
      className="zh-footer relative isolate
      w-full overflow-hidden
      border-t border-indigo-100/80"
      style={{
        background:
          'linear-gradient(115deg, #ffffff 0%, #fbfbff 45%, #f5f3ff 100%)',
      }}
    >
      {/* Soft background glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        -right-20 -top-32 -z-10
        h-[300px] w-[400px]
        rounded-full bg-indigo-100/25
        blur-3xl"
      />

      {/* Animated background waves */}

      <svg
        aria-hidden="true"
        className="zh-footer-waves
        pointer-events-none absolute
        left-[-5%] top-0 -z-10
        h-[115px] w-[110%]
        md:h-[82px]"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="zhFooterWaveGradient">
            <stop
              offset="0%"
              stopColor="#c7d2fe"
              stopOpacity="0.08"
            />

            <stop
              offset="23%"
              stopColor="#a5b4fc"
              stopOpacity="0.22"
            />

            <stop
              offset="50%"
              stopColor="#a78bfa"
              stopOpacity="0.42"
            />

            <stop
              offset="78%"
              stopColor="#818cf8"
              stopOpacity="0.28"
            />

            <stop
              offset="100%"
              stopColor="#c4b5fd"
              stopOpacity="0.12"
            />
          </linearGradient>
        </defs>

        {Array.from({ length: 20 }, (_, i) => (
          <path
            key={i}
            d={`M -100 ${110 + i * 1.8}
                C 140 ${145 - i * 3},
                  260 ${35 + i * 3},
                  420 ${85 + i * 1.5}
                S 610 ${155 - i * 4},
                  760 ${88 - i * 1.2}
                S 950 ${20 + i * 4},
                  1100 ${90 + i * 1.5}
                S 1320 ${145 - i * 3},
                  1540 ${45 + i * 2}`}
            stroke="url(#zhFooterWaveGradient)"
            strokeWidth="0.8"
            opacity="0.65"
          />
        ))}
      </svg>

      {/* Main footer container */}

      <div
        className="relative mx-auto
        w-full max-w-[1200px]
        px-6 sm:px-12 lg:px-16"
      >
        {/* Signature and social links */}

        <div
          className="flex flex-col
          items-center justify-between
          gap-3 py-4
          md:flex-row md:gap-6
          md:py-[14px]"
        >
          {/* Personal signature */}

          <Link
            href="/"
            aria-label="Zahra Hajizadeh — Home"
            className="group inline-flex
            flex-col items-center
            rounded-md
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-indigo-400
            focus-visible:ring-offset-4
            md:items-start"
          >
            <span
              className={`${signatureFont.className}
              block text-center
              text-[30px] leading-[1.12]
              text-[#19234d]
              transition-colors duration-300
              group-hover:text-indigo-700
              sm:text-[33px]`}
            >
              Zahra Hajizadeh
            </span>

            {/* Academic field */}

            <span
              className="mt-1
              text-center
              text-[9px] font-medium
              uppercase leading-[1.4]
              tracking-[0.23em]
              text-[#59648a]
              sm:text-[10px]"
            >
              Artificial Intelligence
            </span>
          </Link>

          {/* Social media buttons */}

          <div
            className="flex items-center
            justify-center gap-2.5 flex-wrap
            sm:gap-3"
          >
            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <ContactLink
                  key={item.label}
                  href={item.href}
                  target={item.label === 'Email' ? undefined : '_blank'}
                  rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
                  aria-label={
                    item.label === 'Email'
                      ? 'Send an email to Zahra Hajizadeh'
                      : `${item.label} (opens in a new tab)`
                  }
                  title={item.label}
                  className="group
                  inline-flex h-[44px] w-[44px]
                  shrink-0 items-center
                  justify-center
                  rounded-full
                  border border-indigo-200
                  bg-white/90
                  text-indigo-700
                  shadow-sm shadow-indigo-100/40
                  transition-all duration-300
                  ease-out
                  hover:border-indigo-400
                  hover:bg-indigo-50
                  hover:text-indigo-800
                  hover:shadow-md
                  hover:shadow-indigo-100/70
                  motion-safe:hover:-translate-y-1
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-indigo-500
                  focus-visible:ring-offset-2"
                >
                  <Icon
                    size={17}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="transition-transform
                    duration-300
                    motion-safe:group-hover:scale-110"
                  />
                </ContactLink>
              );
            })}

            {/* Vertical divider */}

            <div
              aria-hidden="true"
              className="mx-1
              h-[28px] w-px
              bg-indigo-200
              sm:mx-2"
            />

            {/* Back to top */}

            <a
              href="#"
              aria-label="Back to top"
              title="Back to top"
              className="group
              inline-flex h-[44px] w-[44px]
              shrink-0 items-center
              justify-center
              rounded-full
              border border-indigo-100
              bg-gradient-to-br
              from-indigo-100 to-violet-200
              text-indigo-800
              shadow-sm shadow-indigo-100/50
              transition-all duration-300
              ease-out
              hover:from-indigo-200
              hover:to-violet-200
              hover:shadow-md
              hover:shadow-indigo-200/50
              motion-safe:hover:-translate-y-1
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-indigo-500
              focus-visible:ring-offset-2"
            >
              <ArrowUp
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform
                duration-300
                motion-safe:group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        {/* Horizontal divider */}

        <div
          aria-hidden="true"
          className="h-px w-full
          bg-gradient-to-r
          from-indigo-200
          via-violet-300/80
          to-indigo-200"
        />

        {/* Copyright and design credit */}

        <div
          className="flex flex-wrap
          items-center justify-between
          zh-footer-credit gap-x-3 gap-y-1
          py-[10px]
          md:py-[11px]"
        >
          <p
            className="text-[10px]
            font-normal
            leading-[1.5]
            text-slate-600
            sm:text-[12px]"
          >
            © {currentYear} All rights reserved.
          </p>

          {/* Designed by GPT */}

          <div
            className="flex items-center
            gap-1.5 whitespace-nowrap
            text-[10px]
            font-normal
            leading-[1.5]
            text-slate-600
            sm:text-[12px]"
          >
            <Sparkles
              size={14}
              strokeWidth={1.7}
              className="zh-footer-sparkle
              text-violet-500"
              aria-hidden="true"
            />

            <span>
              Designed by{' '}

              <span
                className="font-semibold
                text-indigo-700"
              >
                GPT
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Footer animations */}

      <style>{`
        @keyframes zhFooterWaveFlow {
          0% {
            transform: translate3d(-2%, 0, 0);
          }

          50% {
            transform: translate3d(2%, 3px, 0);
          }

          100% {
            transform: translate3d(-2%, 0, 0);
          }
        }

        .zh-footer-waves {
          animation:
            zhFooterWaveFlow 22s
            ease-in-out infinite;
        }

        @keyframes zhFooterSparkle {
          0%, 100% {
            opacity: 0.75;
            transform: scale(1);
          }

          50% {
            opacity: 1;
            transform: scale(1.12);
          }
        }

        .zh-footer-sparkle {
          animation:
            zhFooterSparkle 4s
            ease-in-out infinite;
        }

        /* Mobile */

        @media (max-width: 767px) {
          .zh-footer-waves {
            animation-duration: 28s;
            opacity: 0.75;
          }
        }

        @media (max-width: 340px) {
          .zh-footer .zh-footer-credit {
            justify-content: center;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .zh-footer *,
          .zh-footer *::before,
          .zh-footer *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </footer>
  );
}
