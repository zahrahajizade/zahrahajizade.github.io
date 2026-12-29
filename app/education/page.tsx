import {
  GraduationCap,
  MapPin,
  Award,
  Check,
  Camera,
  MessageCircleMore,
  Layers3,
} from 'lucide-react';

const courses = [
  {
    title: 'Computer Vision',
    icon: Camera,
  },
  {
    title: 'Large Language Models',
    icon: MessageCircleMore,
  },
  {
    title: 'Research Seminar',
    icon: Layers3,
  },
];

/* Background waves */

function AcademicWaves() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 240"
      preserveAspectRatio="none"
      fill="none"
      className="edu-waves pointer-events-none
      absolute bottom-0 left-[-5%]
      h-[85px] w-[110%]
      sm:h-[110px] md:h-[140px]"
    >
      <defs>
        <linearGradient id="eduWaveGradient">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="50%" stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>

      {Array.from({ length: 34 }, (_, i) => (
        <path
          key={i}
          d={`M -100 ${110 + i * 2.4}
          C 180 ${245 - i * 2.5},
            390 ${15 + i * 3.2},
            680 ${115 + i * 1.8}
          S 1100 ${210 - i * 3.2},
            1540 ${45 + i * 3.5}`}
          stroke="url(#eduWaveGradient)"
          strokeWidth="0.8"
          opacity="0.22"
        />
      ))}
    </svg>
  );
}

/* Academic architecture illustration */

function UniversityIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 540 240"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="edu-architecture
      h-auto w-full max-w-[500px]"
    >
      <defs>
        <linearGradient
          id="eduBuildingGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>

        <linearGradient
          id="eduBuildingFill"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor="#e0e7ff"
            stopOpacity="0.65"
          />

          <stop
            offset="100%"
            stopColor="#ffffff"
            stopOpacity="0.15"
          />
        </linearGradient>

        {/* Cypress tree */}

        <g id="eduCypress">
          <path
            d="M 0 0
            C -4 15 -7 32 -9 49
            C -13 69 -12 87 -6 99
            Q 0 109 6 99
            C 12 87 13 69 9 49
            C 7 32 4 15 0 0Z"
            fill="#eef2ff"
            stroke="#818cf8"
            strokeWidth="0.9"
          />

          <path
            d="M 0 14 L 0 115"
            stroke="#818cf8"
            strokeWidth="0.8"
          />

          {Array.from({ length: 16 }, (_, i) => {
            const y = 24 + i * 5;
            const width = Math.min(9, 2 + i * 0.65);

            return (
              <g
                key={i}
                stroke="#818cf8"
                strokeWidth="0.65"
                opacity="0.8"
              >
                <path
                  d={`M 0 ${y}
                  Q ${-width / 2} ${y - 4}
                  ${-width} ${y - 10}`}
                />

                <path
                  d={`M 0 ${y}
                  Q ${width / 2} ${y - 4}
                  ${width} ${y - 10}`}
                />
              </g>
            );
          })}
        </g>

        {/* Small ornamental tree */}

        <g id="eduSmallTree">
          <path
            d="M 0 0
            C -12 -7 -28 6 -23 18
            C -36 32 -20 46 -8 42
            C 0 54 15 46 18 42
            C 33 37 31 21 24 16
            C 26 2 10 -6 0 0Z"
            fill="#eef2ff"
            stroke="#a5b4fc"
            strokeWidth="1"
          />

          <path
            d="M 0 60 L 0 12
            M 0 34 L -15 20
            M 0 40 L 15 24
            M 0 26 L 8 15
            M -8 27 L -8 17
            M 9 30 L 18 29"
            stroke="#818cf8"
            strokeWidth="1"
          />

          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              d={`M ${-19 + i * 5} 35
              Q ${-22 + i * 5} 25
              ${-16 + i * 5} 12`}
              stroke="#a5b4fc"
              strokeWidth="0.5"
              opacity="0.55"
            />
          ))}
        </g>
      </defs>

      {/* Ground perspective */}

      <g
        className="edu-sketch"
        stroke="#a5b4fc"
        strokeWidth="0.8"
        opacity="0.65"
      >
        <path d="M 18 191 H 522" pathLength="1" />
        <path d="M 42 195 H 500" pathLength="1" />
        <path d="M 115 199 H 430" pathLength="1" />

        {Array.from({ length: 15 }, (_, i) => (
          <path
            key={i}
            pathLength="1"
            d={`M ${200 + i * 10} 195
            L ${100 + i * 24} 229`}
          />
        ))}

        <path
          d="M 161 207 H 380"
          pathLength="1"
        />

        <path
          d="M 130 217 H 412"
          pathLength="1"
        />
      </g>

      {/* Trees on the left */}

      <g className="edu-trees">
        <use
          href="#eduCypress"
          transform="translate(68 43) scale(1.28)"
        />

        <use
          href="#eduCypress"
          transform="translate(99 66) scale(1.08)"
        />

        <use
          href="#eduCypress"
          transform="translate(120 93) scale(.85)"
        />

        <use
          href="#eduSmallTree"
          transform="translate(34 145) scale(.75)"
        />

        <use
          href="#eduSmallTree"
          transform="translate(92 150) scale(.66)"
        />

        <use
          href="#eduSmallTree"
          transform="translate(139 144) scale(.77)"
        />
      </g>

      {/* Trees on the right */}

      <g className="edu-trees">
        <use
          href="#eduCypress"
          transform="translate(465 39) scale(1.32)"
        />

        <use
          href="#eduCypress"
          transform="translate(436 65) scale(1.09)"
        />

        <use
          href="#eduCypress"
          transform="translate(413 91) scale(.87)"
        />

        <use
          href="#eduSmallTree"
          transform="translate(503 145) scale(.75)"
        />

        <use
          href="#eduSmallTree"
          transform="translate(449 151) scale(.65)"
        />

        <use
          href="#eduSmallTree"
          transform="translate(399 143) scale(.78)"
        />
      </g>

      {/* Building fills */}

      <g
        className="edu-building-fill"
        fill="url(#eduBuildingFill)"
      >
        <path d="M 147 190 V 82 L 218 73 V 190Z" />
        <path d="M 322 190 V 73 L 393 82 V 190Z" />
        <path d="M 217 190 V 46 L 305 31 L 323 42 V 190Z" />
      </g>

      {/* Architectural structure */}

      <g
        className="edu-sketch"
        stroke="url(#eduBuildingGradient)"
        strokeWidth="1.25"
      >
        {/* Left wing */}

        <path
          pathLength="1"
          d="M 147 190 V 82 L 218 73"
        />

        <path
          pathLength="1"
          d="M 147 82 L 157 89 L 218 81"
        />

        <path
          pathLength="1"
          d="M 157 89 V 190"
        />

        <path
          pathLength="1"
          d="M 166 190 V 144
          Q 166 119 188 104
          Q 210 119 210 144
          V 190"
        />

        <path
          pathLength="1"
          d="M 172 190 V 145
          Q 172 124 188 112
          Q 204 124 204 145
          V 190"
        />

        <path
          pathLength="1"
          d="M 178 190 V 148
          Q 178 132 188 123
          Q 198 132 198 148
          V 190"
        />

        {/* Right wing */}

        <path
          pathLength="1"
          d="M 322 73 L 393 82 V 190"
        />

        <path
          pathLength="1"
          d="M 322 81 L 383 89 L 393 82"
        />

        <path
          pathLength="1"
          d="M 383 89 V 190"
        />

        <path
          pathLength="1"
          d="M 330 190 V 144
          Q 330 119 352 104
          Q 374 119 374 144
          V 190"
        />

        <path
          pathLength="1"
          d="M 336 190 V 145
          Q 336 124 352 112
          Q 368 124 368 145
          V 190"
        />

        <path
          pathLength="1"
          d="M 342 190 V 148
          Q 342 132 352 123
          Q 362 132 362 148
          V 190"
        />

        {/* Main entrance */}

        <path
          pathLength="1"
          d="M 217 190 V 46
          L 305 31 L 323 42
          V 190"
        />

        <path
          pathLength="1"
          d="M 217 46 L 230 54
          L 323 42"
        />

        <path
          pathLength="1"
          d="M 230 54 V 190"
        />

        <path
          pathLength="1"
          d="M 305 31 V 44"
        />

        <path
          pathLength="1"
          d="M 237 190 V 130
          Q 237 96 276 70
          Q 315 96 315 130
          V 190"
        />

        <path
          pathLength="1"
          d="M 244 190 V 131
          Q 244 102 276 79
          Q 308 102 308 131
          V 190"
        />

        <path
          pathLength="1"
          d="M 251 190 V 133
          Q 251 109 276 89
          Q 301 109 301 133
          V 190"
        />

        <path
          pathLength="1"
          d="M 258 190 V 136
          Q 258 118 276 100
          Q 294 118 294 136
          V 190"
        />

        {/* Base */}

        <path
          pathLength="1"
          d="M 140 190 H 400 L 407 195 H 133Z"
        />

        <path
          pathLength="1"
          d="M 211 195 L 202 201 H 340 L 330 195"
        />
      </g>

      {/* Fine architectural details */}

      <g
        className="edu-sketch"
        stroke="#a5b4fc"
        strokeWidth="0.55"
        opacity="0.8"
      >
        {Array.from({ length: 18 }, (_, i) => (
          <path
            key={i}
            pathLength="1"
            d={`M 218 ${52 + i * 7.5}
            L 229 ${59 + i * 7.5}`}
          />
        ))}

        {Array.from({ length: 14 }, (_, i) => (
          <g key={i}>
            <path
              pathLength="1"
              d={`M 148 ${88 + i * 7}
              L 156 ${94 + i * 7}`}
            />

            <path
              pathLength="1"
              d={`M 384 ${94 + i * 7}
              L 392 ${88 + i * 7}`}
            />
          </g>
        ))}

        {Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            pathLength="1"
            d={`M ${233 + i * 5} ${58 - i * 0.7}
            L ${233 + i * 5} ${68 - i * 0.7}`}
          />
        ))}

        {/* Decorative central motif */}

        <path
          pathLength="1"
          d="M 276 53 L 280 59
          L 276 65 L 272 59Z"
        />

        <path
          pathLength="1"
          d="M 262 59 H 270
          M 282 59 H 290"
        />
      </g>
    </svg>
  );
}

/* Education page */

export default function EducationPage() {
  return (
    <div
      lang="en"
      dir="ltr"
      className="edu-page relative isolate
      overflow-hidden bg-white text-slate-800"
    >
      {/* Soft glass background */}

      <div
        aria-hidden="true"
        className="edu-background
        pointer-events-none absolute
        inset-0 -z-10"
      />

      <div
        className="relative mx-auto
        w-full max-w-[1100px]
        px-6 sm:px-10 lg:px-14"
      >
        {/* Page heading */}

        <header
          className="relative grid
          items-center gap-2
          pt-[105px] pb-5
          sm:pt-[120px]
          md:grid-cols-[0.85fr_1.15fr]
          md:gap-8 md:pt-[132px]
          md:pb-7"
        >
          <div className="relative z-10">

            {/* Small heading */}

            <div
              className="mb-4 flex
              items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="edu-heading-line
                h-[2px] w-8 rounded-full
                bg-indigo-500"
              />

              <span
                className="edu-reveal
                text-[10px] font-semibold
                uppercase tracking-[0.22em]
                text-indigo-600
                sm:text-[11px]"
                style={{ animationDelay: '0.32s' }}
              >
                Academic Background
              </span>
            </div>

            {/* Main title */}

            <h1
              className="edu-reveal
              text-[36px] font-semibold
              leading-[1.12]
              tracking-[-0.045em]
              text-[#17213d]
              sm:text-[42px]
              lg:text-[48px]"
              style={{ animationDelay: '0.42s' }}
            >
              Education
              <span className="text-indigo-600">
                .
              </span>
            </h1>
          </div>

          {/* University illustration */}

          <div
            className="relative z-10
            mx-auto flex w-full
            max-w-[340px] justify-center
            sm:max-w-[400px]
            md:max-w-none
            md:justify-end"
          >
            <UniversityIllustration />
          </div>

          {/* Decorative waves */}

          <div
            aria-hidden="true"
            className="pointer-events-none
            absolute bottom-0 left-1/2
            -z-10 h-full w-screen
            -translate-x-1/2"
          >
            <AcademicWaves />
          </div>
        </header>

        {/* Academic qualifications */}

        <section
          aria-label="Academic qualifications"
          className="relative z-10
          pb-16 pt-6
          sm:pb-20 sm:pt-8
          md:pb-24 md:pt-10"
        >

          {/* Master's degree */}

          <article
            className="edu-reveal
            group relative
            flex items-start
            gap-4 sm:gap-6
            md:gap-7"
            style={{ animationDelay: '0.75s' }}
          >
            {/* Degree icon */}

            <div
              className="edu-degree-icon
              flex h-12 w-12
              shrink-0 items-center
              justify-center
              rounded-[16px]
              bg-indigo-50 text-indigo-600
              sm:h-[60px] sm:w-[60px]
              sm:rounded-[19px]"
            >
              <GraduationCap
                aria-hidden="true"
                strokeWidth={1.45}
                className="h-6 w-6
                sm:h-[30px] sm:w-[30px]"
              />
            </div>

            <div className="min-w-0 flex-1">

              {/* Degree and status */}

              <div
                className="flex flex-col
                items-start gap-2
                sm:flex-row
                sm:items-center
                sm:justify-between
                sm:gap-5"
              >
                <h2
                  className="text-[18px]
                  font-semibold
                  leading-snug
                  tracking-[-0.035em]
                  text-[#17213d]
                  sm:text-[21px]
                  lg:text-[23px]"
                >
                  M.Sc. in Artificial Intelligence
                </h2>

                <span
                  className="inline-flex
                  shrink-0 items-center
                  gap-2 rounded-full
                  border border-indigo-100
                  bg-indigo-50/90
                  px-3 py-1.5
                  text-[11px] font-medium
                  text-indigo-700"
                >
                  <span
                    aria-hidden="true"
                    className="edu-status-dot
                    h-1.5 w-1.5 rounded-full
                    bg-indigo-500"
                  />

                  In progress
                </span>
              </div>

              {/* University */}

              <div
                className="mt-2 flex
                flex-wrap items-center
                gap-x-3 gap-y-1
                text-[13px]
                sm:text-[14px]"
              >
                <div
                  className="inline-flex
                  items-center gap-1.5
                  font-medium text-indigo-600"
                >
                  <MapPin
                    size={15}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  University of Kashan
                </div>

                <span
                  aria-hidden="true"
                  className="hidden h-3.5
                  w-px bg-indigo-200
                  sm:block"
                />

                <span className="text-slate-500">
                  Kashan, Iran
                </span>
              </div>

              {/* Academic details */}

              <div
                className="relative mt-6
                space-y-5 pl-5
                sm:pl-6"
              >
                {/* Vertical timeline */}

                <div
                  aria-hidden="true"
                  className="edu-timeline
                  absolute bottom-1 left-0
                  top-2 w-px
                  bg-gradient-to-b
                  from-indigo-400
                  to-indigo-200"
                />

                {/* Research interests */}

                <div
                  className="edu-reveal relative"
                  style={{ animationDelay: '1.05s' }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute
                    -left-[23px] top-[7px]
                    h-[7px] w-[7px]
                    rounded-full bg-indigo-500
                    ring-[3px] ring-white
                    sm:-left-[27px]"
                  />

                  <h3
                    className="text-[13px]
                    font-semibold
                    tracking-[-0.015em]
                    text-slate-800
                    sm:text-[14px]"
                  >
                    Research interests
                  </h3>

                  <p
                    className="mt-1
                    text-[13px] leading-6
                    text-slate-600
                    sm:text-[14px]"
                  >
                    Vision-language models and
                    multimodal learning
                  </p>
                </div>

                {/* Selected coursework */}

                <div
                  className="edu-reveal relative"
                  style={{ animationDelay: '1.18s' }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute
                    -left-[23px] top-[7px]
                    h-[7px] w-[7px]
                    rounded-full bg-indigo-500
                    ring-[3px] ring-white
                    sm:-left-[27px]"
                  />

                  <h3
                    className="text-[13px]
                    font-semibold
                    tracking-[-0.015em]
                    text-slate-800
                    sm:text-[14px]"
                  >
                    Selected coursework
                  </h3>

                  <ul
                    className="mt-3 flex
                    flex-col gap-3
                    sm:flex-row
                    sm:flex-wrap
                    sm:items-center
                    sm:gap-x-6
                    sm:gap-y-4"
                  >
                    {courses.map((course, index) => {
                      const Icon = course.icon;

                      return (
                        <li
                          key={course.title}
                          className="edu-reveal"
                          style={{
                            animationDelay:
                              `${1.28 + index * 0.1}s`,
                          }}
                        >
                          <div
                            className="edu-course
                            flex items-center
                            gap-2.5 text-[12px]
                            font-normal
                            text-slate-600
                            sm:text-[13px]"
                          >
                            <Icon
                              size={19}
                              strokeWidth={1.5}
                              aria-hidden="true"
                              className="shrink-0
                              text-indigo-500"
                            />

                            <span>
                              {course.title}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </article>

          {/* Elegant separator */}

          <div
            aria-hidden="true"
            className="edu-separator
            my-9 h-px w-full
            bg-gradient-to-r
            from-indigo-200
            via-indigo-300/70
            to-indigo-100
            sm:my-11"
          />

          {/* Bachelor's degree */}

          <article
            className="edu-reveal
            group relative flex
            items-start gap-4
            sm:gap-6 md:gap-7"
            style={{ animationDelay: '1.4s' }}
          >
            {/* Degree icon */}

            <div
              className="edu-degree-icon
              flex h-12 w-12
              shrink-0 items-center
              justify-center
              rounded-[16px]
              bg-indigo-50 text-indigo-600
              sm:h-[60px] sm:w-[60px]
              sm:rounded-[19px]"
            >
              <GraduationCap
                aria-hidden="true"
                strokeWidth={1.45}
                className="h-6 w-6
                sm:h-[30px] sm:w-[30px]"
              />
            </div>

            <div className="min-w-0 flex-1">

              {/* Degree and status */}

              <div
                className="flex flex-col
                items-start gap-2
                sm:flex-row
                sm:items-center
                sm:justify-between
                sm:gap-5"
              >
                <h2
                  className="text-[18px]
                  font-semibold
                  leading-snug
                  tracking-[-0.035em]
                  text-[#17213d]
                  sm:text-[21px]
                  lg:text-[23px]"
                >
                  B.Sc. in Computer Engineering
                </h2>

                <span
                  className="inline-flex
                  shrink-0 items-center
                  gap-1.5 rounded-full
                  border border-indigo-100
                  bg-indigo-50/90
                  px-3 py-1.5
                  text-[11px] font-medium
                  text-indigo-700"
                >
                  <Check
                    size={13}
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />

                  Completed
                </span>
              </div>

              {/* University */}

              <div
                className="mt-2 flex
                flex-wrap items-center
                gap-x-3 gap-y-1
                text-[13px]
                sm:text-[14px]"
              >
                <div
                  className="inline-flex
                  items-center gap-1.5
                  font-medium text-indigo-600"
                >
                  <MapPin
                    size={15}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  Yasouj University
                </div>

                <span
                  aria-hidden="true"
                  className="hidden h-3.5
                  w-px bg-indigo-200
                  sm:block"
                />

                <span className="text-slate-500">
                  Yasouj, Iran
                </span>
              </div>

              {/* GPA */}

              <div
                className="edu-reveal
                mt-5 flex flex-wrap
                items-center gap-2
                border-l border-indigo-200
                py-1 pl-5
                text-[13px] text-slate-600
                sm:pl-6 sm:text-[14px]"
                style={{ animationDelay: '1.65s' }}
              >
                <Award
                  size={19}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="text-indigo-500"
                />

                <span>GPA</span>

                <span
                  className="font-semibold
                  tabular-nums text-indigo-700"
                  title="Original GPA: 16.48 out of 20"
                >
                  3.30 / 4.00
                </span>

                <span
                  className="text-[11px]
                  text-slate-500"
                >
                  (linear estimate)
                </span>
              </div>
            </div>
          </article>

        </section>
      </div>

      {/* Bottom decorative waves */}

      <div
        aria-hidden="true"
        className="pointer-events-none
        absolute inset-x-0 bottom-0
        -z-10 h-[100px]
        opacity-70"
      >
        <AcademicWaves />
      </div>

      {/* Animation styles */}

      <style>{`
        .edu-page {
          --edu-ease: cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* Glass background */

        .edu-background {
          background:
            radial-gradient(
              ellipse at 85% 12%,
              rgba(224, 231, 255, 0.36),
              transparent 42%
            ),
            radial-gradient(
              ellipse at 8% 68%,
              rgba(238, 242, 255, 0.4),
              transparent 38%
            ),
            linear-gradient(
              180deg,
              #fafbff 0%,
              #ffffff 48%,
              #fdfdff 100%
            );

          animation:
            eduGlassDown 0.7s
            var(--edu-ease) both;
        }

        @keyframes eduGlassDown {
          from {
            opacity: 0;
            clip-path: inset(0 0 100% 0);
          }

          to {
            opacity: 1;
            clip-path: inset(0);
          }
        }

        /* Smooth entrance */

        .edu-reveal {
          animation:
            eduReveal 0.65s
            var(--edu-ease) both;
        }

        @keyframes eduReveal {
          from {
            opacity: 0;
            transform: translateY(14px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Heading line */

        .edu-heading-line {
          transform-origin: left center;

          animation:
            eduDrawLine 0.55s
            var(--edu-ease)
            0.2s both;
        }

        @keyframes eduDrawLine {
          from {
            opacity: 0;
            transform: scaleX(0);
          }

          to {
            opacity: 1;
            transform: scaleX(1);
          }
        }

        /* University illustration */

        .edu-architecture {
          overflow: visible;

          animation:
            eduArchitectureEntrance 0.8s
            var(--edu-ease)
            0.4s both;
        }

        @keyframes eduArchitectureEntrance {
          from {
            opacity: 0;
            transform: translateY(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Architectural drawing */

        .edu-sketch path {
          stroke-dasharray: 1;
          stroke-dashoffset: 0;

          animation:
            eduSketchDraw 1.65s
            cubic-bezier(0.45, 0, 0.2, 1)
            0.45s both;
        }

        .edu-sketch path:nth-child(3n) {
          animation-delay: 0.6s;
        }

        .edu-sketch path:nth-child(4n) {
          animation-delay: 0.72s;
        }

        .edu-sketch path:nth-child(5n) {
          animation-delay: 0.82s;
        }

        @keyframes eduSketchDraw {
          from {
            stroke-dashoffset: 1;
          }

          to {
            stroke-dashoffset: 0;
          }
        }

        /* Trees and architecture fill */

        .edu-trees {
          animation:
            eduFade 0.9s
            ease-out 1s both;
        }

        .edu-building-fill {
          animation:
            eduFade 0.9s
            ease-out 1.15s both;
        }

        @keyframes eduFade {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        /* Vertical timeline */

        .edu-timeline {
          transform-origin: top center;

          animation:
            eduTimeline 0.85s
            var(--edu-ease)
            0.95s both;
        }

        @keyframes eduTimeline {
          from {
            opacity: 0;
            transform: scaleY(0);
          }

          to {
            opacity: 1;
            transform: scaleY(1);
          }
        }

        /* Degree separator */

        .edu-separator {
          transform-origin: left center;

          animation:
            eduDrawLine 0.9s
            var(--edu-ease)
            1.2s both;
        }

        /* Degree icon */

        .edu-degree-icon {
          transition:
            transform 0.4s var(--edu-ease),
            background-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        /* Course icons */

        .edu-course {
          transition: color 0.3s ease;
        }

        .edu-course svg {
          transition:
            transform 0.35s var(--edu-ease);
        }

        @media (hover: hover) {
          .edu-degree-icon:hover {
            transform: translateY(-3px)
              scale(1.07);

            background-color: #e0e7ff;

            box-shadow:
              0 8px 20px
              rgba(99, 102, 241, 0.12);
          }

          .edu-course:hover {
            color: #4338ca;
          }

          .edu-course:hover svg {
            transform: translateY(-2px)
              scale(1.12);
          }
        }

        /* Active degree indicator */

        .edu-status-dot {
          animation:
            eduPulse 3s ease-in-out
            2s infinite;
        }

        @keyframes eduPulse {
          0%, 100% {
            box-shadow:
              0 0 0 0
              rgba(99, 102, 241, 0);
          }

          50% {
            box-shadow:
              0 0 0 4px
              rgba(99, 102, 241, 0.13);
          }
        }

        /* Soft wave movement */

        .edu-waves {
          animation:
            eduWaveFlow 18s
            ease-in-out infinite;
        }

        @keyframes eduWaveFlow {
          0%, 100% {
            transform:
              translate3d(-2%, 0, 0);
          }

          50% {
            transform:
              translate3d(2%, 4px, 0);
          }
        }

        /* Mobile optimization */

        @media (max-width: 767px) {
          .edu-waves {
            animation-duration: 25s;
          }

          .edu-sketch path {
            animation-duration: 1.3s;
          }

          .edu-reveal {
            animation-duration: 0.5s;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .edu-page *,
          .edu-page *::before,
          .edu-page *::after {
            animation: none !important;
            transition: none !important;
          }

          .edu-sketch path {
            stroke-dashoffset: 0;
          }

          .edu-degree-icon:hover,
          .edu-course:hover svg {
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
