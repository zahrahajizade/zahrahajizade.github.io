'use client';

import Link from 'next/link';

import {
  Image as ImageIcon,
  Camera,
  MessageCircleMore,
  Layers3,
  GraduationCap,
  Code2,
  BriefcaseBusiness,
  Box,
  ArrowUpRight,
} from 'lucide-react';

import { HeroSection } from '@/components/home/hero-section';

const researchAreas = [
  {
    title: 'Vision-Language Models',
    description: 'Connecting visual and textual information',
    icon: ImageIcon,
  },
  {
    title: 'Computer Vision',
    description: 'Understanding objects and visual scenes',
    icon: Camera,
  },
  {
    title: 'Large Language Models',
    description: 'Exploring language understanding and reasoning',
    icon: MessageCircleMore,
  },
  {
    title: 'Multimodal Learning',
    description: 'Learning from multiple sources of information',
    icon: Layers3,
  },
];

const journeyItems = [
  {
    title: 'Education',
    href: '/education',
    icon: GraduationCap,
  },
  {
    title: 'Skills',
    href: '/skills',
    icon: Code2,
  },
  {
    title: 'Experience',
    href: '/experience',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Projects',
    href: '/projects',
    icon: Box,
  },
];

/* Custom vision-language illustration */

function VisionIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative mt-10 w-full
      max-w-[410px] select-none"
    >
      <svg
        viewBox="0 0 460 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
      >
        <defs>
          <linearGradient
            id="eyeGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="55%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>

          <radialGradient id="irisGradient">
            <stop
              offset="0%"
              stopColor="#4338ca"
              stopOpacity="0.85"
            />
            <stop
              offset="55%"
              stopColor="#818cf8"
              stopOpacity="0.35"
            />
            <stop
              offset="100%"
              stopColor="#c4b5fd"
              stopOpacity="0.08"
            />
          </radialGradient>

          <radialGradient id="softGlow">
            <stop
              offset="0%"
              stopColor="#c7d2fe"
              stopOpacity="0.45"
            />
            <stop
              offset="100%"
              stopColor="#ffffff"
              stopOpacity="0"
            />
          </radialGradient>

          <clipPath id="eyeClip">
            <path
              d="M22 96
              Q133 -4 246 96
              Q133 196 22 96Z"
            />
          </clipPath>
        </defs>

        {/* Soft background */}

        <ellipse
          cx="135"
          cy="96"
          rx="130"
          ry="85"
          fill="url(#softGlow)"
        />

        {/* Neural eye curves */}

        {Array.from({ length: 19 }).map((_, i) => (
          <path
            key={`curve-${i}`}
            d={`
              M22 96
              Q105 ${-40 + i * 7.5}
              246 96
              Q155 ${228 - i * 7.5}
              22 96
            `}
            stroke="url(#eyeGradient)"
            strokeWidth="0.65"
            opacity={0.12 + i * 0.009}
          />
        ))}

        {/* Eye outline */}

        <path
          d="M22 96
          Q133 -4 246 96
          Q133 196 22 96Z"
          stroke="url(#eyeGradient)"
          strokeWidth="1.3"
          fill="#eef2ff"
          fillOpacity="0.35"
        />

        {/* Iris */}

        <g clipPath="url(#eyeClip)">
          <circle
            cx="135"
            cy="96"
            r="42"
            fill="url(#irisGradient)"
            stroke="#818cf8"
            strokeWidth="0.9"
          />

          {Array.from({ length: 72 }).map((_, i) => {
            const angle = (i * Math.PI * 2) / 72;

            const innerRadius = 13;
            const outerRadius = 40;

            return (
              <line
                key={`iris-${i}`}
                x1={135 + Math.cos(angle) * innerRadius}
                y1={96 + Math.sin(angle) * innerRadius}
                x2={135 + Math.cos(angle) * outerRadius}
                y2={96 + Math.sin(angle) * outerRadius}
                stroke="#6366f1"
                strokeWidth="0.65"
                opacity="0.36"
              />
            );
          })}

          <circle
            cx="135"
            cy="96"
            r="32"
            stroke="#818cf8"
            strokeWidth="0.7"
            opacity="0.5"
          />

          <circle
            cx="135"
            cy="96"
            r="23"
            stroke="#6366f1"
            strokeWidth="0.7"
            opacity="0.5"
          />

          <circle
            cx="135"
            cy="96"
            r="13"
            fill="#4f46e5"
            opacity="0.9"
          />

          <circle
            cx="130"
            cy="90"
            r="3"
            fill="white"
            opacity="0.85"
          />
        </g>

        {/* Connection paths */}

        <path
          d="M205 66
          C280 130 313 38 386 42"
          stroke="url(#eyeGradient)"
          strokeWidth="1.1"
          opacity="0.65"
        />

        <path
          d="M205 126
          C282 65 321 149 386 144"
          stroke="url(#eyeGradient)"
          strokeWidth="1.1"
          opacity="0.65"
        />

        <path
          d="M246 96
          C296 93 323 91 354 94"
          stroke="#a5b4fc"
          strokeWidth="0.8"
          strokeDasharray="3 5"
          opacity="0.65"
        />

        {/* Neural nodes */}

        {[
          [22, 96],
          [78, 59],
          [135, 46],
          [205, 66],
          [246, 96],
          [205, 126],
          [135, 146],
          [78, 133],
          [301, 75],
          [302, 113],
        ].map(([x, y], i) => (
          <circle
            key={`node-${i}`}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 3 : 2}
            fill="#6366f1"
            stroke="white"
            strokeWidth="0.8"
          />
        ))}

        {/* Language symbol */}

        <rect
          x="383"
          y="21"
          width="49"
          height="42"
          rx="11"
          fill="#eef2ff"
          stroke="#e0e7ff"
        />

        <text
          x="407.5"
          y="49"
          textAnchor="middle"
          fontSize="21"
          fontWeight="500"
          fontFamily="Arial, sans-serif"
          fill="#4f46e5"
        >
          Aa
        </text>

        {/* Image symbol */}

        <rect
          x="383"
          y="123"
          width="49"
          height="42"
          rx="11"
          fill="#eef2ff"
          stroke="#e0e7ff"
        />

        <g
          stroke="#4f46e5"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {/* Image frame */}

          <rect
            x="395"
            y="133"
            width="25"
            height="22"
            rx="4"
          />

          {/* Sun */}

          <circle
            cx="402"
            cy="139.5"
            r="2.3"
          />

          {/* Mountains */}

          <path
            d="M396 151
            L403 144
            L408 149
            L414 141.5
            L419 147"
          />
        </g>
      </svg>
    </div>
  );
}

/* Research interests */

function ResearchSection() {
  return (
    <section
      aria-labelledby="research-heading"
      className="relative overflow-hidden
      bg-white
      pt-20 pb-10
      md:pt-24 md:pb-12
      lg:pt-28 lg:pb-14"
    >
      <div
        className="mx-auto w-full max-w-6xl
        px-6 md:px-12"
      >
        <div
          className="grid items-center
          gap-12 md:grid-cols-2
          md:gap-16 lg:gap-24"
        >
          {/* Left column */}

          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span
                className="h-[2px] w-9
                rounded-full bg-indigo-500"
              />

              <span
                className="text-[11px] font-semibold
                uppercase tracking-[0.22em]
                text-indigo-600"
              >
                About My Research
              </span>
            </div>

            <h2
              id="research-heading"
              className="mt-6 text-[36px]
              font-bold leading-[1.16]
              tracking-[-0.045em]
              text-[#101b43]
              sm:text-[40px]
              lg:text-[46px]"
            >
              Where vision
              <br />

              meets{' '}

              <span
                className="bg-gradient-to-r
                from-indigo-600 to-violet-600
                bg-clip-text text-transparent"
              >
                language.
              </span>
            </h2>

            <VisionIllustration />
          </div>

          {/* Right column */}

          <div className="min-w-0">
            <ul className="divide-y divide-indigo-100/80">
              {researchAreas.map((area) => {
                const Icon = area.icon;

                return (
                  <li
                    key={area.title}
                    className="group flex
                    items-center gap-5 py-6
                    first:pt-0 last:pb-0"
                  >
                    <div
                      className="flex h-11 w-11
                      shrink-0 items-center
                      justify-center rounded-xl
                      text-indigo-600
                      transition-all duration-300
                      group-hover:bg-indigo-50
                      motion-safe:group-hover:scale-105"
                    >
                      <Icon
                        size={29}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3
                        className="text-[17px]
                        font-semibold tracking-tight
                        text-[#101b43]
                        transition-colors duration-300
                        group-hover:text-indigo-600
                        lg:text-[19px]"
                      >
                        {area.title}
                      </h3>

                      <p
                        className="mt-1.5
                        text-[14px] leading-6
                        text-slate-600"
                      >
                        {area.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Quick navigation */

function JourneySection() {
  return (
    <section
      aria-labelledby="journey-heading"
      className="relative isolate overflow-hidden
      border-y border-indigo-100/50
      bg-[#f7f8ff]
      py-10 md:py-12 lg:py-14"
    >
      {/* Soft background */}

      <div
        aria-hidden="true"
        className="pointer-events-none
        absolute inset-0 -z-10
        bg-gradient-to-br
        from-[#f8faff]
        via-[#f5f6ff]
        to-[#f6f3ff]"
      />

      <div
        className="mx-auto w-full max-w-6xl
        px-6 md:px-12"
      >
        {/* Section title */}

        <div
          className="mb-4 h-[2px] w-10
          rounded-full bg-indigo-500"
        />

        <h2
          id="journey-heading"
          className="text-[30px] font-bold
          leading-tight tracking-[-0.04em]
          text-[#101b43]
          md:text-[36px] lg:text-[40px]"
        >
          Explore My{' '}

          <span
            className="bg-gradient-to-r
            from-indigo-600 to-violet-600
            bg-clip-text text-transparent"
          >
            Journey
          </span>
        </h2>

        {/* Navigation cards */}

        <nav
          aria-label="Explore my portfolio"
          className="mt-7 grid grid-cols-2
          gap-3 sm:gap-4
          lg:grid-cols-4 lg:gap-5"
        >
          {journeyItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group relative flex
                min-h-[116px] min-w-0 flex-col
                justify-center overflow-hidden
                rounded-2xl
                border border-indigo-200/70
                bg-white p-4
                shadow-[0_3px_12px_rgba(79,70,229,0.035)]
                transition-all duration-300
                ease-out
                hover:border-indigo-400
                hover:shadow-[0_10px_25px_rgba(79,70,229,0.10)]
                motion-safe:hover:-translate-y-1
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-indigo-500
                sm:min-h-[136px]
                sm:p-5 lg:px-6"
              >
                {/* Arrow */}

                <div
                  className="absolute right-3 top-3
                  flex h-7 w-7 items-center
                  justify-center rounded-full
                  text-indigo-400
                  transition-all duration-300
                  group-hover:bg-indigo-50
                  group-hover:text-indigo-700
                  sm:right-4 sm:top-4"
                >
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="transition-transform
                    duration-300
                    motion-safe:group-hover:-translate-y-0.5
                    motion-safe:group-hover:translate-x-0.5"
                  />
                </div>

                {/* Icon */}

                <div
                  className="mb-3 flex h-10 w-10
                  items-center justify-center
                  rounded-xl
                  bg-gradient-to-br
                  from-indigo-50 to-violet-50
                  text-indigo-600
                  transition-all duration-300
                  group-hover:from-indigo-100
                  group-hover:to-violet-100
                  motion-safe:group-hover:scale-105
                  sm:h-12 sm:w-12"
                >
                  <Icon
                    size={27}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                {/* Card title */}

                <span
                  className="text-[15px]
                  font-semibold tracking-tight
                  text-[#101b43]
                  transition-colors duration-300
                  group-hover:text-indigo-600
                  sm:text-[18px]"
                >
                  {item.title}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
}

/* Home page */

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafbff]">
      <HeroSection />

      <ResearchSection />

      <JourneySection />
    </main>
  );
}
