'use client';

import { useEffect, useRef } from 'react';

import {
  Calendar,
  MapPin,
} from 'lucide-react';

/* Experience information */

const experiences = [
  {
    id: 'machine-learning-ta',

    title: 'Teaching Assistant',

    course:
      'Machine Learning and Pattern Recognition',

    organization: 'University of Kashan',

    type: 'Part-time',

    location: 'Kashan, Iran',

    date: 'Nov 2026 – Present',

    current: true,
  },

  {
    id: 'python-instructor',

    title: 'Python Instructor',

    course: '',

    organization: 'Cultural Center',

    type: 'Part-time',

    location: '',

    date: 'Jun 2025 – Oct 2025',

    current: false,
  },

  {
    id: 'programming-ta',

    title: 'Teaching Assistant',

    course: 'Introduction to Programming',

    organization: 'Yasouj University',

    type: 'Part-time',

    location: 'Yasuj, Iran',

    date: 'Feb 2023 – Jul 2023',

    current: false,
  },
];

/* Machine learning classification points */

const firstClass = [
  [152, 100],
  [170, 88],
  [191, 83],
  [210, 77],
  [145, 118],
  [164, 110],
  [181, 102],
  [201, 97],
  [219, 91],
  [159, 132],
  [180, 122],
  [198, 115],
  [142, 147],
  [164, 151],
  [181, 140],
  [155, 164],
];

const secondClass = [
  [198, 180],
  [218, 164],
  [235, 149],
  [253, 134],
  [272, 121],
  [219, 188],
  [240, 171],
  [260, 155],
  [275, 145],
  [243, 190],
  [263, 178],
  [280, 164],
  [272, 194],
];

/* Neural network nodes */

const inputNodes = [
  [339, 84],
  [339, 128],
  [339, 172],
];

const hiddenNodes = [
  [398, 62],
  [398, 106],
  [398, 150],
  [398, 194],
];

const outputNodes = [
  [457, 96],
  [457, 156],
];

/* Academic illustration */

function TeachingIllustration() {
  return (
    <div
      className="ze-illustration"
      aria-hidden="true"
    >
      <div className="ze-glow" />

      <svg
        viewBox="0 0 600 360"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ze-art"
      >
        <defs>

          {/* Whiteboard gradient */}

          <linearGradient
            id="ze-board-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#ffffff"
            />

            <stop
              offset="100%"
              stopColor="#f3f1ff"
            />
          </linearGradient>

          {/* Frame gradient */}

          <linearGradient
            id="ze-frame-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#f5f3ff"
            />

            <stop
              offset="50%"
              stopColor="#ddd6fe"
            />

            <stop
              offset="100%"
              stopColor="#c4b5fd"
            />
          </linearGradient>

          {/* Neural node gradient */}

          <radialGradient
            id="ze-node-gradient"
            cx="32%"
            cy="28%"
            r="75%"
          >
            <stop
              offset="0%"
              stopColor="#ffffff"
            />

            <stop
              offset="55%"
              stopColor="#e0e7ff"
            />

            <stop
              offset="100%"
              stopColor="#a5a0f1"
            />
          </radialGradient>

          {/* Book gradient */}

          <linearGradient
            id="ze-book-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#ede9fe"
            />

            <stop
              offset="100%"
              stopColor="#c4b5fd"
            />
          </linearGradient>

          {/* Ground shadow */}

          <radialGradient id="ze-shadow">
            <stop
              offset="0%"
              stopColor="#8b5cf6"
              stopOpacity="0.15"
            />

            <stop
              offset="100%"
              stopColor="#8b5cf6"
              stopOpacity="0"
            />
          </radialGradient>

        </defs>

        {/* Soft ground shadow */}

        <ellipse
          cx="307"
          cy="301"
          rx="267"
          ry="35"
          fill="url(#ze-shadow)"
        />

        {/* Decorative orbit */}

        <g className="ze-orbit">
          <path
            d="M75 199
            C-10 145 70 87 164 93
            M463 93
            C590 105 608 174 507 207"
            stroke="#a78bfa"
            strokeWidth="1.15"
            strokeDasharray="3 6"
            opacity="0.7"
          />

          <circle
            cx="52"
            cy="126"
            r="4"
            fill="white"
            stroke="#8b5cf6"
          />

          <circle
            cx="551"
            cy="179"
            r="4"
            fill="white"
            stroke="#8b5cf6"
          />

          <circle
            cx="95"
            cy="97"
            r="2.5"
            fill="#a78bfa"
          />

          <circle
            cx="530"
            cy="112"
            r="2.5"
            fill="#818cf8"
          />
        </g>

        {/* Decorative stars */}

        {[
          [89, 49],
          [536, 76],
          [46, 247],
          [515, 304],
        ].map(([x, y], i) => (
          <g
            key={i}
            transform={`translate(${x} ${y})`}
          >
            <path
              className="ze-star"
              d="M0 -10
              Q0 0 8 0
              Q0 0 0 10
              Q0 0 -8 0
              Q0 0 0 -10Z"
              fill="#8b5cf6"
              style={{
                animationDelay:
                  `${1.2 + i * 0.35}s`,
              }}
            />
          </g>
        ))}

        {/* Whiteboard stand */}

        <g
          stroke="#6255b0"
          strokeWidth="1.5"
        >
          <path
            d="M143 211
            L112 299
            L125 299
            L157 211Z"
            fill="url(#ze-frame-gradient)"
          />

          <path
            d="M461 205
            L440 300
            L453 300
            L475 205Z"
            fill="url(#ze-frame-gradient)"
          />

          <path
            d="M481 190
            L518 280
            L529 279
            L493 183Z"
            fill="#e0e7ff"
          />

          <path
            d="M447 277 L513 257"
            stroke="#a5a0dd"
            strokeWidth="2"
          />

          <path
            d="M123 289 L148 219"
            stroke="#a5a0dd"
            strokeWidth="1"
          />

          <path
            d="M448 289 L466 216"
            stroke="#a5a0dd"
            strokeWidth="1"
          />
        </g>

        {/* Whiteboard body */}

        <g className="ze-board">

          <rect
            x="105"
            y="28"
            width="402"
            height="223"
            rx="12"
            fill="url(#ze-frame-gradient)"
            stroke="#6255b0"
            strokeWidth="2"
          />

          <rect
            x="110"
            y="33"
            width="392"
            height="213"
            rx="9"
            fill="#ffffff"
            stroke="#a5a0dd"
            strokeWidth="1.2"
          />

          <rect
            x="115"
            y="38"
            width="382"
            height="203"
            rx="7"
            fill="url(#ze-board-gradient)"
            stroke="#8b83d0"
            strokeWidth="1"
          />

          {/* Fine architectural texture */}

          {Array.from(
            { length: 28 },
            (_, i) => (
              <path
                key={i}
                d={`M${120 + i * 13}
                239
                l11 -8`}
                stroke="#c4b5fd"
                strokeWidth="0.65"
                opacity="0.65"
              />
            )
          )}

          {/* Board corners */}

          <path
            d="M106 47 V39
            Q106 28 118 28
            H136"
            stroke="#7264c8"
            strokeWidth="4"
          />

          <path
            d="M478 28 H494
            Q506 28 506 40
            V48"
            stroke="#7264c8"
            strokeWidth="4"
          />

          <path
            d="M106 230 V239
            Q106 250 118 250
            H136"
            stroke="#7264c8"
            strokeWidth="4"
          />

          <path
            d="M478 250 H494
            Q506 250 506 238
            V230"
            stroke="#7264c8"
            strokeWidth="4"
          />

          {/* Vertical divider */}

          <path
            className="ze-draw"
            pathLength="1"
            d="M305 58 V218"
            stroke="#a5a0dd"
            strokeWidth="1"
          />

          {/* Classification axes */}

          <g
            stroke="#5145a7"
            strokeWidth="1.6"
          >
            <path
              className="ze-draw"
              pathLength="1"
              d="M133 210 V65"
            />

            <path
              className="ze-draw"
              pathLength="1"
              d="M130 208 H288"
            />

            <path
              d="M128 72 L133 63 L138 72"
            />

            <path
              d="M280 203 L289 208 L280 213"
            />
          </g>

          {/* Axis ticks */}

          {Array.from(
            { length: 6 },
            (_, i) => (
              <g
                key={i}
                stroke="#9388d9"
                strokeWidth="0.8"
              >
                <path
                  d={`M${151 + i * 23}
                  206 v5`}
                />

                <path
                  d={`M130 ${85 + i * 21}
                  h6`}
                />
              </g>
            )
          )}

          {/* First classification group */}

          {firstClass.map(([x, y], i) => (
            <circle
              key={i}
              className="ze-point"
              cx={x}
              cy={y}
              r="4"
              fill="#7662dc"
              stroke="#7161c6"
              strokeWidth="0.8"
              style={{
                animationDelay:
                  `${0.65 + i * 0.035}s`,
              }}
            />
          ))}

          {/* Second classification group */}

          {secondClass.map(([x, y], i) => (
            <circle
              key={i}
              className="ze-point"
              cx={x}
              cy={y}
              r="4.3"
              fill="#ffffff"
              stroke="#7662dc"
              strokeWidth="1.5"
              style={{
                animationDelay:
                  `${0.8 + i * 0.035}s`,
              }}
            />
          ))}

          {/* Animated decision boundary */}

          <path
            className="ze-boundary"
            pathLength="1"
            d="M145 193
            C196 187 198 139 228 121
            C254 106 265 94 280 66"
            stroke="#8b5cf6"
            strokeWidth="2"
          />

          {/* Neural network connections */}

          <g
            stroke="#7565cc"
            strokeWidth="1.1"
            opacity="0.85"
          >
            {inputNodes.map(
              ([x1, y1], i) =>
                hiddenNodes.map(
                  ([x2, y2], j) => (
                    <path
                      key={`input-${i}-${j}`}
                      className="ze-network-line"
                      pathLength="1"
                      d={`M${x1} ${y1}
                      L${x2} ${y2}`}
                      style={{
                        animationDelay:
                          `${1.1 + (i + j) * 0.07}s`,
                      }}
                    />
                  )
                )
            )}

            {hiddenNodes.map(
              ([x1, y1], i) =>
                outputNodes.map(
                  ([x2, y2], j) => (
                    <path
                      key={`output-${i}-${j}`}
                      className="ze-network-line"
                      pathLength="1"
                      d={`M${x1} ${y1}
                      L${x2} ${y2}`}
                      style={{
                        animationDelay:
                          `${1.45 + (i + j) * 0.07}s`,
                      }}
                    />
                  )
                )
            )}
          </g>

          {/* Neural network nodes */}

          {[
            ...inputNodes,
            ...hiddenNodes,
            ...outputNodes,
          ].map(([x, y], i) => (
            <g key={i}>
              <circle
                className="ze-network-node"
                cx={x}
                cy={y}
                r="9.5"
                fill="url(#ze-node-gradient)"
                stroke="#6456b8"
                strokeWidth="1.3"
                style={{
                  animationDelay:
                    `${0.95 + i * 0.09}s`,
                }}
              />
            </g>
          ))}

          {/* Programming symbol */}

          <g
            className="ze-code-symbol"
            stroke="#6255bf"
            strokeWidth="3"
          >
            <path
              d="M377 207
              L366 215 L377 223"
            />

            <path
              d="M399 204 L391 226"
            />

            <path
              d="M413 207
              L424 215 L413 223"
            />
          </g>

          {/* Marker holder */}

          <rect
            x="276"
            y="244"
            width="130"
            height="9"
            rx="4"
            fill="#e0e7ff"
            stroke="#786ac9"
            strokeWidth="1"
          />

          <rect
            x="319"
            y="242"
            width="60"
            height="7"
            rx="3"
            fill="#a5a0dd"
            stroke="#6255b0"
            strokeWidth="1"
          />

        </g>

        {/* Academic books */}

        <g className="ze-books">

          {/* Bottom book */}

          <path
            d="M66 281
            L197 257
            L289 274
            L289 306
            L164 331
            L66 312
            Q52 299 66 281Z"
            fill="url(#ze-book-gradient)"
            stroke="#6558ba"
            strokeWidth="1.6"
          />

          <path
            d="M164 301
            L286 277
            L286 303
            L164 327Z"
            fill="#ffffff"
            stroke="#8b83d0"
            strokeWidth="1"
          />

          <path
            d="M66 281
            L164 301
            L289 274
            L194 256Z"
            fill="#f3f1ff"
            stroke="#7668c7"
            strokeWidth="1.5"
          />

          <path
            d="M66 281
            Q54 297 66 312
            L164 331
            Q154 316 164 301Z"
            fill="#bcb5f5"
            stroke="#6255b0"
            strokeWidth="1.2"
          />

          {Array.from(
            { length: 8 },
            (_, i) => (
              <path
                key={i}
                d={`M166 ${304 + i * 2.7}
                L284 ${280 + i * 2.7}`}
                stroke="#b3abe4"
                strokeWidth="0.65"
              />
            )
          )}

          {Array.from(
            { length: 18 },
            (_, i) => (
              <path
                key={i}
                d={`M${68 + i * 5}
                ${285 + i}
                l-3 23`}
                stroke="#8b83d0"
                strokeWidth="0.7"
                opacity="0.6"
              />
            )
          )}

          {/* Top book */}

          <path
            d="M77 250
            L200 228
            L279 243
            L279 271
            L164 294
            L77 278
            Q64 264 77 250Z"
            fill="#ede9fe"
            stroke="#6558ba"
            strokeWidth="1.6"
          />

          <path
            d="M164 269
            L276 246
            L276 268
            L164 290Z"
            fill="#ffffff"
            stroke="#8b83d0"
            strokeWidth="1"
          />

          <path
            d="M77 250
            L164 269
            L279 243
            L200 228Z"
            fill="#f8f7ff"
            stroke="#7668c7"
            strokeWidth="1.5"
          />

          <path
            d="M77 250
            Q65 264 77 278
            L164 294
            Q154 280 164 269Z"
            fill="url(#ze-book-gradient)"
            stroke="#6255b0"
            strokeWidth="1.2"
          />

          {Array.from(
            { length: 7 },
            (_, i) => (
              <path
                key={i}
                d={`M166 ${272 + i * 2.6}
                L274 ${249 + i * 2.6}`}
                stroke="#b3abe4"
                strokeWidth="0.65"
              />
            )
          )}

          {/* Pen */}

          <g
            transform="rotate(-12 172 239)"
            stroke="#6255b0"
          >
            <rect
              x="114"
              y="232"
              width="113"
              height="10"
              rx="5"
              fill="#c4b5fd"
              strokeWidth="1.3"
            />

            <rect
              x="121"
              y="232"
              width="40"
              height="10"
              rx="4"
              fill="#e0e7ff"
              strokeWidth="1"
            />

            <path
              d="M227 232
              L243 237 L227 242Z"
              fill="#ede9fe"
              strokeWidth="1"
            />

            <path
              d="M128 230 H157"
              strokeWidth="2"
            />

            <path
              d="M164 232 V242"
              strokeWidth="1.3"
            />

            <path
              d="M170 234 H220"
              stroke="#ffffff"
              strokeWidth="1"
            />
          </g>
        </g>

        {/* Ground details */}

        <g
          stroke="#a5a0dd"
          strokeWidth="0.8"
          opacity="0.5"
        >
          <path d="M296 298 H535" />
          <path d="M316 304 H509" />
          <path d="M333 310 H472" />

          <path d="M49 323 L135 340" />
          <path d="M63 331 L115 342" />
        </g>
      </svg>
    </div>
  );
}

/* Decorative waves */

function ExperienceWaves() {
  return (
    <svg
      className="ze-waves"
      aria-hidden="true"
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="ze-wave-gradient">
          <stop
            offset="0%"
            stopColor="#818cf8"
          />

          <stop
            offset="50%"
            stopColor="#c4b5fd"
          />

          <stop
            offset="100%"
            stopColor="#6366f1"
          />
        </linearGradient>
      </defs>

      {Array.from(
        { length: 22 },
        (_, i) => (
          <path
            key={i}
            d={`M -50 ${40 + i * 2}
            Q 110 ${-23 + i * 6}
            298 ${48 + i}
            T 625 ${48 - i}
            T 960 ${40 + i}
            T 1280 ${47 - i}
            T 1590 ${40 + i}`}
            stroke="url(#ze-wave-gradient)"
            strokeOpacity="0.19"
            strokeWidth="0.7"
          />
        )
      )}
    </svg>
  );
}

/* Experience page */

export default function ExperiencePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const reducedMotion =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

    if (
      reducedMotion ||
      !('IntersectionObserver' in window)
    ) {
      return;
    }

    const items =
      page.querySelectorAll('.ze-item');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              'ze-visible'
            );

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    items.forEach((item) => {
      item.classList.add('ze-watch');
      observer.observe(item);
    });

    return () => {
      observer.disconnect();

      items.forEach((item) => {
        item.classList.remove(
          'ze-watch',
          'ze-visible'
        );
      });
    };
  }, []);

  return (
    <div
      ref={pageRef}
      className="ze"
      lang="en"
      dir="ltr"
    >
      <div className="ze-wrap">

        {/* Page header */}

        <header className="ze-hero">

          <div className="ze-intro">

            <small>
              Teaching &amp; Mentoring
            </small>

            <h1>
              Experience<span>.</span>
            </h1>

          </div>

          {/* Teaching illustration */}

          <div className="ze-art-slot">
            <TeachingIllustration />
          </div>

          {/* Background waves */}

          <ExperienceWaves />

        </header>

        {/* Experience timeline */}

        <section
          className="ze-experiences"
          aria-label="Teaching experience"
        >
          <ol className="ze-timeline">

            {experiences.map((item, index) => (
              <li
                key={item.id}
                className="ze-item"
                style={{
                  animationDelay:
                    `${index * 0.12}s`,
                }}
              >

                {/* Timeline marker */}

                <div
                  className="ze-marker"
                  aria-hidden="true"
                >
                  <span
                    className={
                      item.current
                        ? 'ze-dot ze-current-dot'
                        : 'ze-dot'
                    }
                  />
                </div>

                {/* Experience content */}

                <article className="ze-entry">

                  <div className="ze-entry-main">

                    {/* Position title */}

                    <div className="ze-role-row">

                      <h2>
                        {item.title}
                      </h2>

                      {item.current && (
                        <span className="ze-badge">
                          Current
                        </span>
                      )}

                    </div>

                    {/* Course name */}

                    {item.course && (
                      <p className="ze-course">
                        {item.course}
                      </p>
                    )}

                    {/* Organization */}

                    <div className="ze-organization">

                      <span className="ze-company">
                        {item.organization}
                      </span>

                      <span
                        className="ze-separator"
                        aria-hidden="true"
                      >
                        ·
                      </span>

                      <span className="ze-type">
                        {item.type}
                      </span>

                    </div>

                    {/* Location */}

                    {item.location && (
                      <div className="ze-location">

                        <MapPin
                          size={15}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />

                        <span>
                          {item.location}
                        </span>

                      </div>
                    )}

                  </div>

                  {/* Date */}

                  <div className="ze-date">

                    <Calendar
                      size={17}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />

                    <span>
                      {item.date}
                    </span>

                  </div>

                </article>

              </li>
            ))}

          </ol>
        </section>

      </div>

      {/* Page styles */}

      <style>{`
        .ze {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          color: #161939;

          background:
            radial-gradient(
              ellipse at 86% 0%,
              #ecebff,
              transparent 36%
            ),
            linear-gradient(
              #fafbff,
              #ffffff 40%
            );
        }

        /* Same container as Research */

        .ze-wrap {
          width: min(1040px, 90%);
          margin: auto;
          padding: 118px 0 58px;
        }

        /* Same header dimensions */

        .ze-hero {
          position: relative;

          display: grid;

          grid-template-columns:
            44% 56%;

          align-items: center;

          padding: 0 2% 54px;
        }

        .ze-intro {
          position: relative;
          z-index: 2;

          min-width: 0;
        }

        /* Match Research subtitle height */

        .ze-intro::after {
          content: 'Notes on how machines connect images and language.';

          display: block;

          visibility: hidden;
          pointer-events: none;
          user-select: none;

          max-width: 355px;

          font-size: 17px;
          font-weight: 400;
          line-height: 1.65;
        }

        /* Header typography */

        .ze small {
          display: block;

          color: #5441cc;

          text-transform: uppercase;
          letter-spacing: 0.15em;

          font-size: 11px;
          font-weight: 600;
          line-height: 1.6;
        }

        .ze-intro small {
          display: flex;

          align-items: center;
          gap: 14px;

          letter-spacing: 0.21em;
        }

        .ze-intro small::before {
          content: '';

          width: 36px;
          height: 2px;

          flex-shrink: 0;

          background: #6553ed;

          transform-origin: left center;
        }

        /* Experience title */

        .ze h1 {
          font-size: clamp(42px, 5.3vw, 64px);
          font-weight: 650;

          line-height: 1.15;
          letter-spacing: -0.043em;

          color: #161939;

          margin: 18px 0 14px;
        }

        .ze h1 span {
          color: #583bea;
        }

        /* Illustration alignment */

        .ze-art-slot {
          position: relative;

          justify-self: end;

          width: 100%;
          max-width: 490px;

          aspect-ratio: 500 / 288;
        }

        .ze-illustration {
          position: absolute;

          width: 100%;
          height: 100%;

          inset: 0;

          pointer-events: none;
        }

        .ze-art {
          position: relative;

          display: block;

          width: 100%;
          height: 100%;

          overflow: visible;

          z-index: 1;
        }

        .ze-glow {
          position: absolute;

          width: 76%;
          height: 80%;

          left: 12%;
          top: 10%;

          border-radius: 50%;

          background:
            radial-gradient(
              ellipse,
              rgba(167, 139, 250, 0.12),
              transparent 72%
            );

          filter: blur(28px);
        }

        .ze-wave-container {
          pointer-events: none;
        }

        /* Decorative waves */

        .ze-waves {
          position: absolute;

          bottom: 0;
          left: 50%;

          width: 110vw;
          height: 95px;

          transform: translateX(-50%);

          pointer-events: none;
          z-index: -1;
        }

        /* Timeline layout */

        .ze-experiences {
          margin-top: 24px;
        }

        .ze-timeline {
          position: relative;

          margin: 0;
          padding: 0;

          list-style: none;
        }

        .ze-item {
          position: relative;

          display: grid;

          grid-template-columns:
            34px minmax(0, 1fr);

          gap: 24px;
        }

        /* Timeline marker */

        .ze-marker {
          position: relative;

          display: flex;
          justify-content: center;
        }

        .ze-marker::after {
          content: '';

          position: absolute;

          width: 1px;

          top: 16px;
          bottom: -16px;

          background:
            linear-gradient(
              180deg,
              #a5a0f5,
              #c7d2fe
            );

          transform-origin: top center;
        }

        .ze-item:last-child
        .ze-marker::after {
          display: none;
        }

        .ze-dot {
          position: relative;

          display: block;

          width: 13px;
          height: 13px;

          margin-top: 8px;

          border-radius: 50%;

          border: 1.5px solid #7662dc;

          background: white;

          z-index: 2;
        }

        .ze-current-dot {
          background: #6346e9;

          border-color: #6346e9;

          box-shadow:
            0 0 0 5px #ede9fe,
            0 0 0 9px #f7f5ff;
        }

        /* Experience content */

        .ze-entry {
          display: flex;

          align-items: flex-start;
          justify-content: space-between;

          gap: 32px;

          padding-bottom: 28px;
          margin-bottom: 28px;

          border-bottom:
            1px solid #e0e3f2;
        }

        .ze-item:last-child .ze-entry {
          margin-bottom: 0;
          padding-bottom: 0;
          border-bottom: none;
        }

        .ze-entry-main {
          flex: 1;
          min-width: 0;
        }

        .ze-role-row {
          display: flex;

          align-items: center;
          flex-wrap: wrap;

          gap: 13px;
        }

        /* Position title */

        .ze-entry h2 {
          margin: 0;

          font-size: clamp(19px, 2vw, 23px);
          font-weight: 650;

          letter-spacing: -0.035em;
          line-height: 1.35;

          color: #161939;

          transition:
            color 0.3s ease;
        }

        .ze-entry:hover h2 {
          color: #4338b9;
        }

        /* Current status */

        .ze-badge {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          padding: 4px 12px;

          border-radius: 999px;

          background: #efebff;
          color: #4935c9;

          font-size: 11px;
          font-weight: 550;
          line-height: 1.5;
        }

        /* Course */

        .ze-course {
          margin: 6px 0 0;

          font-size: 16px;
          font-weight: 450;
          line-height: 1.6;

          color: #414966;
        }

        /* Organization */

        .ze-organization {
          display: flex;

          align-items: center;
          flex-wrap: wrap;

          gap: 8px;

          margin-top: 6px;

          font-size: 15px;
          line-height: 1.6;
        }

        .ze-company {
          color: #4935c9;
          font-weight: 500;
        }

        .ze-separator {
          color: #a5a0dd;
        }

        .ze-type {
          color: #656b82;
          font-weight: 400;
        }

        /* Location */

        .ze-location {
          display: flex;

          align-items: center;
          gap: 6px;

          margin-top: 6px;

          color: #656b82;

          font-size: 13px;
          font-weight: 400;
          line-height: 1.6;
        }

        .ze-location svg {
          color: #7161c6;
          flex-shrink: 0;
        }

        /* Date */

        .ze-date {
          display: inline-flex;

          align-items: center;
          gap: 9px;

          margin-top: 5px;

          white-space: nowrap;

          color: #414966;

          font-size: 14px;
          font-weight: 450;
          line-height: 1.6;
        }

        .ze-date svg {
          color: #5441cc;
          flex-shrink: 0;
        }

        /* Tablet */

        @media (max-width: 850px) {

          .ze-intro::after {
            font-size: 15px;
          }

          .ze-item {
            gap: 16px;
          }

          .ze-entry {
            gap: 18px;
          }

          .ze-entry h2 {
            font-size: 20px;
          }

          .ze-course {
            font-size: 14px;
          }

          .ze-organization {
            font-size: 14px;
          }

          .ze-date {
            font-size: 13px;
          }
        }

        /* Mobile */

        @media (max-width: 650px) {

          .ze-wrap {
            width: min(1040px, 90%);
            padding: 94px 0 38px;
          }

          .ze-hero {
            grid-template-columns: 1fr;
            padding-bottom: 30px;
          }

          .ze-intro::after {
            display: none;
          }

          .ze small {
            font-size: 10px;
            letter-spacing: 0.1em;
          }

          .ze h1 {
            font-size:
              clamp(34px, 10.5vw, 42px);
          }

          .ze-art-slot {
            justify-self: center;

            width: 100%;
            max-width: 310px;

            margin-top: 6px;
          }

          .ze-waves {
            height: 56px;
          }

          .ze-experiences {
            margin-top: 18px;
          }

          .ze-item {
            grid-template-columns:
              20px minmax(0, 1fr);

            gap: 13px;
          }

          .ze-entry {
            flex-direction: column;

            align-items: flex-start;

            gap: 10px;

            padding-bottom: 23px;
            margin-bottom: 23px;
          }

          .ze-entry h2 {
            font-size: 19px;
          }

          .ze-role-row {
            gap: 9px;
          }

          .ze-badge {
            padding: 3px 9px;
            font-size: 10px;
          }

          .ze-course {
            font-size: 14px;
            line-height: 1.6;
          }

          .ze-organization {
            font-size: 13px;
            gap: 6px;
          }

          .ze-location {
            font-size: 12px;
          }

          .ze-date {
            margin-top: 2px;
            font-size: 12px;
          }

          .ze-date svg {
            width: 15px;
            height: 15px;
          }

          .ze-dot {
            width: 11px;
            height: 11px;
            margin-top: 7px;
          }

          .ze-current-dot {
            box-shadow:
              0 0 0 4px #ede9fe,
              0 0 0 7px #f7f5ff;
          }
        }

        /* Animations */

        @media (prefers-reduced-motion: no-preference) {

          /* Header entrance */

          .ze-intro small {
            animation:
              zeEnter 0.55s
              ease-out 0.1s backwards;
          }

          .ze-intro small::before {
            animation:
              zeDrawLine 0.55s
              ease-out backwards;
          }

          .ze-intro h1 {
            animation:
              zeEnter 0.55s
              ease-out 0.24s backwards;
          }

          /* Illustration entrance */

          .ze-illustration {
            animation:
              zeEnter 0.8s
              cubic-bezier(0.22, 1, 0.36, 1)
              0.25s backwards;
          }

          /* Classification points */

          .ze-point {
            transform-box: fill-box;
            transform-origin: center;

            animation-name: zePointAppear;
            animation-duration: 0.4s;
            animation-timing-function: ease-out;
            animation-fill-mode: backwards;
          }

          @keyframes zePointAppear {
            from {
              opacity: 0;
              transform: scale(0.2);
            }

            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          /* Animated axes */

          .ze-draw {
            stroke-dasharray: 1;

            animation:
              zeDrawPath 0.85s
              ease-out 0.4s backwards;
          }

          /* Decision boundary */

          .ze-boundary {
            stroke-dasharray: 1;

            animation:
              zeDrawPath 1.15s
              cubic-bezier(0.45, 0, 0.2, 1)
              1.25s backwards;
          }

          /* Neural network connections */

          .ze-network-line {
            stroke-dasharray: 1;

            animation-name: zeDrawPath;
            animation-duration: 0.85s;
            animation-timing-function: ease-out;
            animation-fill-mode: backwards;
          }

          @keyframes zeDrawPath {
            from {
              stroke-dashoffset: 1;
            }

            to {
              stroke-dashoffset: 0;
            }
          }

          /* Neural network nodes */

          .ze-network-node {
            transform-box: fill-box;
            transform-origin: center;

            animation-name: zePointAppear;
            animation-duration: 0.45s;
            animation-timing-function: ease-out;
            animation-fill-mode: backwards;
          }

          /* Programming symbol */

          .ze-code-symbol {
            animation:
              zeFade 0.65s
              ease-out 1.65s backwards;
          }

          /* Book entrance */

          .ze-books {
            animation:
              zeEnter 0.75s
              cubic-bezier(0.22, 1, 0.36, 1)
              0.45s backwards;
          }

          /* Decorative orbit */

          .ze-orbit {
            animation:
              zeFade 0.8s
              ease-out 0.85s backwards;
          }

          /* Decorative stars */

          .ze-star {
            animation-name: zeTwinkle;
            animation-duration: 4s;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;

            transform-origin: center;
            transform-box: fill-box;
          }

          @keyframes zeTwinkle {
            0%, 100% {
              opacity: 0.35;
              transform: scale(0.8);
            }

            50% {
              opacity: 0.9;
              transform: scale(1.05);
            }
          }

          /* Scroll-triggered timeline */

          .ze-item.ze-watch:not(.ze-visible) {
            opacity: 0;
          }

          .ze-item.ze-visible {
            animation-name: zeEnter;
            animation-duration: 0.65s;

            animation-timing-function:
              cubic-bezier(0.22, 1, 0.36, 1);

            animation-fill-mode: backwards;
          }

          .ze-item.ze-visible
          .ze-marker::after {
            animation:
              zeTimelineDraw 0.85s
              cubic-bezier(0.22, 1, 0.36, 1)
              backwards;
          }

          @keyframes zeTimelineDraw {
            from {
              transform: scaleY(0);
            }

            to {
              transform: scaleY(1);
            }
          }

          /* Current position indicator */

          .ze-current-dot {
            animation:
              zePulse 3s
              ease-in-out infinite;
          }

          @keyframes zePulse {
            0%, 100% {
              box-shadow:
                0 0 0 5px #ede9fe,
                0 0 0 9px #f7f5ff;
            }

            50% {
              box-shadow:
                0 0 0 7px #ede9fe,
                0 0 0 12px #f7f5ff;
            }
          }

          /* Gentle wave movement */

          .ze-waves {
            animation:
              zeWaveFlow 18s
              ease-in-out infinite alternate;
          }

          @keyframes zeWaveFlow {
            from {
              transform: translateX(-52%);
            }

            to {
              transform: translateX(-48%);
            }
          }

          /* General animations */

          @keyframes zeEnter {
            from {
              opacity: 0;
              transform: translateY(12px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes zeDrawLine {
            from {
              opacity: 0;
              transform: scaleX(0);
            }

            to {
              opacity: 1;
              transform: scaleX(1);
            }
          }

          @keyframes zeFade {
            from {
              opacity: 0;
            }

            to {
              opacity: 1;
            }
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {

          .ze *,
          .ze *::before,
          .ze *::after {
            animation: none !important;
            transition: none !important;
          }

          .ze-item {
            opacity: 1 !important;
          }
        }
      `}</style>
    </div>
  );
}
