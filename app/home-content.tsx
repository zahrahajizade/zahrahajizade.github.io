'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

import {
  BookOpen,
  FileText,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';

import { HeroSection } from '@/components/home/hero-section';

/* =========================================
   Research navigation
========================================= */

const researchItems = [
  {
    title: 'Research notes',
    description: 'Notes on papers I read.',
    href: '/research',
    icon: BookOpen,
  },
  {
    title: 'Articles',
    description: 'My papers and conference contributions.',
    href: '/articles',
    icon: FileText,
  },
];

/* =========================================
   Journey navigation
========================================= */

const journeyItems = [
  {
    title: 'Education',
    href: '/education',
  },
  {
    title: 'Projects',
    href: '/projects',
  },
  {
    title: 'Experience',
    href: '/experience',
  },
  {
    title: 'Skills',
    href: '/skills',
  },
];

/* =========================================
   Scroll reveal
========================================= */

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('zh-home-visible');
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -25px 0px',
      }
    );

    element.classList.add('zh-home-ready');

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`zh-home-reveal ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* =========================================
   Vision-language illustration
========================================= */

function VisionIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative mt-8 w-full
      max-w-[390px] select-none
      sm:mt-10 lg:max-w-[410px]"
    >
      {/* Soft background glow */}

      <div
        className="pointer-events-none absolute
        left-[8%] top-[15%]
        h-[75%] w-[50%]
        rounded-full bg-violet-200/30
        blur-3xl"
      />

      <svg
        viewBox="0 0 460 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-auto w-full"
      >
        <defs>
          {/* Eye gradient */}

          <linearGradient
            id="zhHomeEyeGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#a5b4fc"
            />

            <stop
              offset="48%"
              stopColor="#6366f1"
            />

            <stop
              offset="100%"
              stopColor="#a78bfa"
            />
          </linearGradient>

          {/* Iris gradient */}

          <radialGradient id="zhHomeIrisGradient">
            <stop
              offset="0%"
              stopColor="#6d28d9"
              stopOpacity="0.85"
            />

            <stop
              offset="45%"
              stopColor="#8b5cf6"
              stopOpacity="0.32"
            />

            <stop
              offset="100%"
              stopColor="#c4b5fd"
              stopOpacity="0.06"
            />
          </radialGradient>

          {/* Pupil gradient */}

          <radialGradient id="zhHomePupil">
            <stop
              offset="0%"
              stopColor="#6d28d9"
            />

            <stop
              offset="100%"
              stopColor="#7c3aed"
            />
          </radialGradient>

          {/* Soft glow */}

          <radialGradient id="zhHomeSoftGlow">
            <stop
              offset="0%"
              stopColor="#c4b5fd"
              stopOpacity="0.45"
            />

            <stop
              offset="100%"
              stopColor="#ffffff"
              stopOpacity="0"
            />
          </radialGradient>

          {/* Connection gradient */}

          <linearGradient
            id="zhHomeConnection"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop
              offset="0%"
              stopColor="#6366f1"
            />

            <stop
              offset="100%"
              stopColor="#c4b5fd"
            />
          </linearGradient>

          {/* Eye clipping */}

          <clipPath id="zhHomeEyeClip">
            <path
              d="M22 96
              Q135 -4 248 96
              Q135 196 22 96Z"
            />
          </clipPath>
        </defs>

        {/* Background illumination */}

        <ellipse
          cx="135"
          cy="96"
          rx="135"
          ry="90"
          fill="url(#zhHomeSoftGlow)"
        />

        {/* Outer neural curves */}

        {Array.from({ length: 10 }, (_, i) => (
          <path
            key={`outer-${i}`}
            d={`
              M22 96
              Q135 ${-58 + i * 6} 248 96
              Q135 ${250 - i * 6} 22 96
            `}
            stroke="url(#zhHomeEyeGradient)"
            strokeWidth="0.65"
            opacity={0.09 + i * 0.014}
          />
        ))}

        {/* Inner neural curves */}

        {Array.from({ length: 22 }, (_, i) => (
          <path
            key={`inner-${i}`}
            d={`
              M22 96
              Q${105 + i * 2} ${-4 + i * 4.7}
              248 96
              Q${165 - i * 2} ${196 - i * 4.7}
              22 96
            `}
            stroke="url(#zhHomeEyeGradient)"
            strokeWidth="0.6"
            opacity={0.16 + i * 0.004}
          />
        ))}

        {/* Main eye outline */}

        <path
          d="M22 96
          Q135 -4 248 96
          Q135 196 22 96Z"
          stroke="url(#zhHomeEyeGradient)"
          strokeWidth="1.15"
          fill="#f5f3ff"
          fillOpacity="0.32"
        />

        {/* Iris */}

        <g clipPath="url(#zhHomeEyeClip)">
          <circle
            cx="135"
            cy="96"
            r="43"
            fill="url(#zhHomeIrisGradient)"
            stroke="#a78bfa"
            strokeWidth="0.85"
          />

          {/* Fine iris details */}

          {Array.from({ length: 90 }, (_, i) => (
            <path
              key={`iris-detail-${i}`}
              d="M135 82
              Q144 71 135 54
              Q126 71 135 82"
              transform={`rotate(${i * 4} 135 96)`}
              stroke="#8b5cf6"
              strokeWidth="0.55"
              opacity="0.28"
              fill="none"
            />
          ))}

          {/* Iris circles */}

          {[18, 24, 30, 36, 40].map(
            (radius, index) => (
              <circle
                key={radius}
                cx="135"
                cy="96"
                r={radius}
                stroke="#8b5cf6"
                strokeWidth="0.65"
                opacity={0.24 + index * 0.035}
              />
            )
          )}

          {/* Pupil */}

          <circle
            cx="135"
            cy="96"
            r="13"
            fill="url(#zhHomePupil)"
            opacity="0.9"
          />

          {/* Reflection */}

          <circle
            cx="130"
            cy="90"
            r="3.1"
            fill="white"
            opacity="0.95"
          />
        </g>

        {/* Language connection */}

        <path
          d="M210 68
          C280 126 316 39 383 42"
          stroke="url(#zhHomeConnection)"
          strokeWidth="1.1"
          opacity="0.8"
        />

        {/* Image connection */}

        <path
          d="M210 124
          C280 66 316 148 383 146"
          stroke="url(#zhHomeConnection)"
          strokeWidth="1.1"
          opacity="0.8"
        />

        {/* Dotted connection */}

        <path
          d="M248 96 H351"
          stroke="#8b5cf6"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeDasharray="1 7"
          opacity="0.65"
        />

        {/* Neural nodes */}

        {[
          [22, 96],
          [78.5, 58.5],
          [135, 46],
          [191.5, 58.5],
          [248, 96],
          [191.5, 133.5],
          [135, 146],
          [78.5, 133.5],
        ].map(([x, y], i) => (
          <circle
            key={`node-${i}`}
            cx={x}
            cy={y}
            r={i % 2 === 0 ? 2.6 : 1.9}
            fill="#8b5cf6"
            stroke="white"
            strokeWidth="0.7"
          />
        ))}

        {/* Language icon background */}

        <rect
          x="383"
          y="21"
          width="49"
          height="42"
          rx="11"
          fill="#f5f3ff"
          stroke="#ede9fe"
          strokeWidth="0.8"
        />

        <text
          x="407.5"
          y="49"
          textAnchor="middle"
          fontSize="21"
          fontWeight="500"
          fontFamily="Arial, sans-serif"
          fill="#6d44cf"
        >
          Aa
        </text>

        {/* Image icon background */}

        <rect
          x="383"
          y="125"
          width="49"
          height="42"
          rx="11"
          fill="#f5f3ff"
          stroke="#ede9fe"
          strokeWidth="0.8"
        />

        {/* Image icon */}

        <g
          stroke="#6d44cf"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <rect
            x="395"
            y="135"
            width="25"
            height="22"
            rx="4"
          />

          <circle
            cx="402"
            cy="141.5"
            r="2.3"
          />

          <path
            d="M396 153
            L403 146
            L408 151
            L414 143.5
            L419 149"
          />
        </g>
      </svg>
    </div>
  );
}

/* =========================================
   Research section
========================================= */

function ResearchSection() {
  return (
    <section
      aria-labelledby="research-heading"
      className="relative isolate overflow-hidden
      bg-white
      py-16
      sm:py-20
      md:py-24
      lg:py-[105px]"
    >
      {/* Subtle background */}

      <div
        aria-hidden="true"
        className="pointer-events-none
        absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at 18% 72%, rgba(245,243,255,0.65), transparent 38%)',
        }}
      />

      <div
        className="mx-auto w-full max-w-6xl
        px-6 md:px-12"
      >
        <div
          className="grid items-center
          gap-10
          md:grid-cols-[0.95fr_1.05fr]
          md:gap-10
          lg:gap-20"
        >
          {/* Left column */}

          <div className="min-w-0">
            {/* Research label */}

            <Reveal>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-9
                  rounded-full
                  bg-gradient-to-r
                  from-indigo-600 to-violet-400"
                />

                <span
                  className="text-[10px]
                  font-semibold uppercase
                  tracking-[0.23em]
                  text-indigo-600
                  sm:text-[11px]"
                >
                  Research Focus
                </span>
              </div>
            </Reveal>

            {/* Heading */}

            <Reveal delay={100}>
              <h2
                id="research-heading"
                className="mt-5
                text-[clamp(29px,8.5vw,36px)]
                font-bold
                leading-[1.14]
                tracking-[-0.045em]
                text-[#101b43]
                sm:text-[40px]
                md:text-[34px]
                lg:text-[42px]
                xl:text-[46px]"
              >
                Where vision

                <br />

                meets{' '}

                <span
                  className="bg-gradient-to-r
                  from-indigo-700
                  via-indigo-600
                  to-violet-500
                  bg-clip-text
                  text-transparent"
                >
                  language.
                </span>
              </h2>
            </Reveal>

            {/* Eye illustration */}

            <Reveal delay={220}>
              <VisionIllustration />
            </Reveal>
          </div>

          {/* Right column */}

          <div className="min-w-0">
            <nav aria-label="Research and articles">
              <ul>
                {researchItems.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>
                      {/* Divider */}

                      {index > 0 && (
                        <div
                          aria-hidden="true"
                          className="h-px w-full
                          bg-gradient-to-r
                          from-indigo-100
                          via-violet-200
                          to-indigo-100"
                        />
                      )}

                      <Reveal delay={180 + index * 130}>
                        <Link
                          href={item.href}
                          prefetch={true}
                          className="group relative
                          flex w-full
                          items-center
                          gap-3
                          rounded-xl
                          py-7
                          sm:gap-4
                          sm:py-9
                          md:py-10
                          lg:gap-5
                          lg:py-12
                          focus-visible:outline-none
                          focus-visible:ring-2
                          focus-visible:ring-indigo-400
                          focus-visible:ring-offset-4"
                        >
                          {/* Icon */}

                          <div
                            className="flex
                            h-11 w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            bg-gradient-to-br
                            from-indigo-50
                            to-violet-50
                            text-indigo-600
                            transition-all
                            duration-300
                            ease-out
                            group-hover:from-indigo-100
                            group-hover:to-violet-100
                            group-hover:text-violet-600
                            motion-safe:group-hover:scale-105
                            sm:h-12 sm:w-12
                            lg:h-[54px] lg:w-[54px]
                            lg:rounded-2xl"
                          >
                            <Icon
                              size={27}
                              strokeWidth={1.45}
                              aria-hidden="true"
                              className="h-6 w-6
                              lg:h-[29px] lg:w-[29px]"
                            />
                          </div>

                          {/* Text */}

                          <div className="min-w-0 flex-1">
                            <h3
                              className="text-[18px]
                              font-semibold
                              leading-tight
                              tracking-[-0.035em]
                              text-[#101b43]
                              transition-colors
                              duration-300
                              group-hover:text-indigo-600
                              sm:text-[21px]
                              md:text-[19px]
                              lg:text-[23px]"
                            >
                              {item.title}
                            </h3>

                            <p
                              className="mt-1.5
                              text-[13px]
                              font-normal
                              leading-[1.7]
                              text-slate-600
                              sm:text-[14px]
                              lg:text-[15px]"
                            >
                              {item.description}
                            </p>
                          </div>

                          {/* Arrow */}

                          <ArrowRight
                            size={24}
                            strokeWidth={1.6}
                            aria-hidden="true"
                            className="h-5 w-5
                            shrink-0
                            text-indigo-500
                            transition-all
                            duration-300
                            ease-out
                            group-hover:text-violet-600
                            motion-safe:group-hover:translate-x-1
                            lg:h-6 lg:w-6"
                          />
                        </Link>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   Decorative journey waves
========================================= */

function JourneyWaves({
  side,
}: {
  side: 'left' | 'right';
}) {
  const isRight = side === 'right';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none
      absolute bottom-0 -z-10
      h-full w-[45%]
      select-none
      opacity-60
      sm:w-[38%]
      md:w-[32%]
      md:opacity-90
      lg:w-[30%]
      ${
        isRight
          ? 'right-0 scale-x-[-1]'
          : 'left-0'
      }`}
    >
      <svg
        viewBox="0 0 500 260"
        preserveAspectRatio="none"
        fill="none"
        className={`h-full w-full
        ${
          isRight
            ? 'zh-journey-wave-right'
            : 'zh-journey-wave-left'
        }`}
      >
        <defs>
          <linearGradient
            id={`zhJourneyWave-${side}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop
              offset="0%"
              stopColor="#a78bfa"
              stopOpacity="0.7"
            />

            <stop
              offset="45%"
              stopColor="#a5b4fc"
              stopOpacity="0.42"
            />

            <stop
              offset="100%"
              stopColor="#c4b5fd"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        {Array.from({ length: 28 }, (_, i) => (
          <path
            key={i}
            d={`
              M -50 ${35 + i * 5.2}
              C 65 ${30 + i * 3.2},
                105 ${210 - i * 1.9},
                220 ${220 - i * 1.6}
              S 390 ${182 + i * 2.4},
                530 ${206 + i * 1.2}
            `}
            stroke={`url(#zhJourneyWave-${side})`}
            strokeWidth="0.85"
            opacity={0.36}
          />
        ))}
      </svg>
    </div>
  );
}

/* =========================================
   Explore my journey
========================================= */

function JourneySection() {
  return (
    <section
      aria-labelledby="journey-heading"
      className="relative isolate
      overflow-hidden
      border-t border-indigo-100/40
      bg-[#f8f7ff]
      py-10
      sm:py-12
      md:py-14
      lg:py-16"
    >
      {/* Glass background */}

      <div
        aria-hidden="true"
        className="pointer-events-none
        absolute inset-0 -z-20"
        style={{
          background:
            'linear-gradient(115deg, #f7f6ff 0%, #fbfaff 48%, #f6f4ff 100%)',
        }}
      />

      {/* Animated side waves */}

      <JourneyWaves side="left" />

      <JourneyWaves side="right" />

      <div
        className="relative mx-auto
        w-full max-w-6xl
        px-5 sm:px-8 md:px-12"
      >
        {/* Centered heading */}

        <Reveal>
          <div
            className="flex items-center
            justify-center
            gap-4 sm:gap-6"
          >
            <span
              aria-hidden="true"
              className="h-px
              w-10 sm:w-16 lg:w-20
              bg-gradient-to-r
              from-transparent
              to-indigo-400"
            />

            <h2
              id="journey-heading"
              className="whitespace-nowrap
              text-center
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.22em]
              text-indigo-600
              sm:text-[11px]
              sm:tracking-[0.25em]
              lg:text-[12px]"
            >
              Explore My Journey
            </h2>

            <span
              aria-hidden="true"
              className="h-px
              w-10 sm:w-16 lg:w-20
              bg-gradient-to-r
              from-indigo-400
              to-transparent"
            />
          </div>
        </Reveal>

        {/* Journey links */}

        <nav
          aria-label="Explore my journey"
          className="mx-auto mt-7
          max-w-[920px]
          sm:mt-8
          lg:mt-10"
        >
          <ul
            className="grid grid-cols-2
            items-center
            gap-y-3
            md:grid-cols-4
            md:gap-y-0"
          >
            {journeyItems.map((item, index) => (
              <li
                key={item.href}
                className="relative min-w-0"
              >
                {/* Vertical divider */}

                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={`absolute
                    left-0 top-1/2
                    h-6 w-px
                    -translate-y-1/2
                    bg-gradient-to-b
                    from-indigo-200/50
                    via-indigo-300/80
                    to-indigo-200/50
                    md:h-7
                    ${
                      index % 2 === 0
                        ? 'hidden md:block'
                        : 'block'
                    }`}
                  />
                )}

                <Reveal delay={100 + index * 85}>
                  <Link
                    href={item.href}
                    prefetch={true}
                    className="group
                    mx-auto flex
                    min-h-[48px]
                    w-fit max-w-full
                    items-center
                    justify-center
                    gap-1.5
                    rounded-lg
                    px-2 py-2
                    text-[14px]
                    font-semibold
                    tracking-[-0.025em]
                    text-[#101b43]
                    transition-colors
                    duration-300
                    hover:text-indigo-600
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-indigo-400
                    focus-visible:ring-offset-4
                    sm:gap-2
                    sm:text-[17px]
                    md:text-[16px]
                    lg:text-[19px]"
                  >
                    <span className="relative">
                      {item.title}

                      {/* Hover underline */}

                      <span
                        aria-hidden="true"
                        className="absolute
                        -bottom-1
                        left-0
                        h-px w-full
                        origin-left
                        scale-x-0
                        rounded-full
                        bg-gradient-to-r
                        from-indigo-500
                        to-violet-400
                        transition-transform
                        duration-300
                        ease-out
                        group-hover:scale-x-100"
                      />
                    </span>

                    {/* Small diagonal arrow */}

                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="h-4 w-4
                      shrink-0
                      text-indigo-500
                      transition-all
                      duration-300
                      ease-out
                      group-hover:text-violet-600
                      motion-safe:group-hover:-translate-y-0.5
                      motion-safe:group-hover:translate-x-0.5
                      lg:h-[19px] lg:w-[19px]"
                    />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

/* =========================================
   Home page
========================================= */

export default function Home() {
  return (
    <>
      {/* Existing hero section */}

      <HeroSection />

      {/* New homepage content */}

      <div
        lang="en"
        dir="ltr"
        className="zh-home-content bg-white"
      >
        <ResearchSection />

        <JourneySection />
      </div>

      {/* Animation styles */}

      <style>{`
        /* Smooth scroll entrance */

        .zh-home-reveal {
          opacity: 1;
          transform: none;
        }

        .zh-home-reveal.zh-home-ready {
          opacity: 0;
          transform: translateY(18px);

          transition-property:
            opacity,
            transform;

          transition-duration: 0.75s;

          transition-timing-function:
            cubic-bezier(0.22, 1, 0.36, 1);
        }

        .zh-home-reveal.zh-home-ready.zh-home-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .zh-home-reveal:focus-within {
          opacity: 1 !important;
          transform: none !important;
          transition-delay: 0ms !important;
        }

        /* Left wave motion */

        @keyframes zhJourneyWaveLeft {
          0% {
            transform: translate3d(-2%, 0, 0);
          }

          50% {
            transform: translate3d(2%, 4px, 0);
          }

          100% {
            transform: translate3d(-2%, 0, 0);
          }
        }

        .zh-journey-wave-left {
          animation:
            zhJourneyWaveLeft
            18s
            ease-in-out
            infinite;
        }

        /* Right wave motion */

        @keyframes zhJourneyWaveRight {
          0% {
            transform: translate3d(2%, 2px, 0);
          }

          50% {
            transform: translate3d(-2%, -3px, 0);
          }

          100% {
            transform: translate3d(2%, 2px, 0);
          }
        }

        .zh-journey-wave-right {
          animation:
            zhJourneyWaveRight
            22s
            ease-in-out
            infinite;
        }

        /* Mobile optimization */

        @media (max-width: 767px) {
          .zh-home-reveal.zh-home-ready {
            transform: translateY(12px);
            transition-duration: 0.65s;
          }

          .zh-home-reveal.zh-home-ready.zh-home-visible {
            transform: translateY(0);
          }

          .zh-journey-wave-left {
            animation-duration: 24s;
          }

          .zh-journey-wave-right {
            animation-duration: 28s;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .zh-home-content *,
          .zh-home-content *::before,
          .zh-home-content *::after {
            animation: none !important;
            transition: none !important;
          }

          .zh-home-reveal {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </>
  );
}
