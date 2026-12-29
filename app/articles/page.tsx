import Image from 'next/image';

import {
  ArrowUpRight,
  Calendar,
  Landmark,
  Lock,
  MapPin,
} from 'lucide-react';

export const metadata = {
  title: 'Articles — Zahra Hajizadeh',
  description:
    'Scientific articles and conference papers by Zahra Hajizadeh in Artificial Intelligence and Vision-Language Models.',
};

// Add the IEEE link here when available.
const paperUrl = '';

function PaperLink({ url }: { url: string }) {
  const href = url.trim();

  if (!href.startsWith('https://')) {
    return (
      <button
        type="button"
        disabled
        className="za-paper-button"
        title="Paper link not yet available"
      >
        <Lock size={16} strokeWidth={1.7} />
        View paper
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="za-paper-button"
    >
      View paper

      <ArrowUpRight
        size={16}
        strokeWidth={1.7}
      />
    </a>
  );
}

/* Animated VLM illustration */

function VisionIllustration() {
  return (
    <div
      className="za-art"
      aria-hidden="true"
    >
      <Image
        src="/images/articles-vlm.webp"
        alt=""
        width={1450}
        height={527}
        priority
        unoptimized
        className="za-art-image"
      />

      <svg
        viewBox="0 0 2080 756"
        fill="none"
        className="za-art-animation"
      >
        {/* Visual information paths */}

        {[
          'M639 170 Q720 175 829 305 T1029 375',
          'M519 360 C695 321 770 470 1029 375',
          'M605 540 C740 510 898 414 1029 375',
          'M1029 375 L1091 313 L1196 297 L1271 343 L1225 464 L1113 476 Z',
          'M1470 385 H1860',
        ].map((path, index) => (
          <path
            key={index}
            d={path}
            pathLength="1"
            className="za-beam"
            style={{
              animationDelay: `${
                [0.55, 0.67, 0.78, 1.15, 1.68][index]
              }s`,
            }}
          />
        ))}

        {/* Neural network nodes */}

        {[
          [1029, 375],
          [1091, 313],
          [1196, 297],
          [1271, 343],
          [1225, 464],
          [1113, 476],
        ].map(([x, y], index) => (
          <circle
            key={index}
            cx={x}
            cy={y}
            r="18"
            className="za-node"
            style={{
              animationDelay:
                `${1.06 + index * 0.095}s`,
            }}
          />
        ))}
      </svg>
    </div>
  );
}

/* Decorative waves */

function ArticleWaves() {
  return (
    <svg
      className="za-waves"
      aria-hidden="true"
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="articleWaveGradient">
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

      {Array.from({ length: 22 }, (_, i) => (
        <path
          key={i}
          d={`M -50 ${40 + i * 2}
          Q 110 ${-23 + i * 6}
          298 ${48 + i}
          T 625 ${48 - i}
          T 960 ${40 + i}
          T 1280 ${47 - i}
          T 1590 ${40 + i}`}
          stroke="url(#articleWaveGradient)"
          strokeOpacity="0.2"
          strokeWidth="0.7"
        />
      ))}
    </svg>
  );
}

/* Articles page */

export default function ArticlesPage() {
  return (
    <div
      className="za"
      lang="en"
      dir="ltr"
    >
      <div className="za-wrap">

        {/* Page header */}

        <header className="za-hero">
          <div className="za-intro">

            <small>
              Academic Portfolio
            </small>

            <h1>
              Articles<span>.</span>
            </h1>

          </div>

          {/* VLM illustration */}

          <VisionIllustration />

          {/* Animated waves */}

          <ArticleWaves />
        </header>

        {/* Conference paper */}

        <article
          className="za-card"
          aria-labelledby="mvip-paper"
        >
          {/* Card header */}

          <div className="za-card-header">

            <div className="za-paper-type">

              <svg
                aria-hidden="true"
                width="25"
                height="25"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.45"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <path
                  d="M3 8h18v4H3z
                  M6 12l1 9h10l1-9
                  M5 21h14
                  M11 8V5l4-2"
                />

                <circle
                  cx="16"
                  cy="3"
                  r="1.3"
                />
              </svg>

              <small>
                Conference Paper
              </small>

            </div>

            {/* Publication status */}

            <span className="za-status">
              <span className="za-status-dot" />
              Presented
            </span>

          </div>

          {/* Article title */}

          <h2 id="mvip-paper">
            Effect of Random Camera Reduction on
            Accuracy and Overconfidence in
            Vision-Language Driving Models
          </h2>

          {/* Authors */}

          <p className="za-authors">
            <strong>Zahra Hajizadeh</strong>,
            {' '}Hossein Ebrahimpour-Komleh
          </p>

          {/* Divider */}

          <div
            className="za-divider"
            aria-hidden="true"
          />

          {/* Conference information */}

          <div className="za-details">

            <div className="za-detail">
              <Landmark
                size={19}
                strokeWidth={1.6}
                aria-hidden="true"
              />

              <span>MVIP 2026</span>
            </div>

            <div
              className="za-vertical-line"
              aria-hidden="true"
            />

            <div className="za-detail">
              <MapPin
                size={19}
                strokeWidth={1.6}
                aria-hidden="true"
              />

              <span>
                University of Kashan, Iran
              </span>
            </div>

            <div
              className="za-vertical-line"
              aria-hidden="true"
            />

            <div className="za-detail">
              <Calendar
                size={19}
                strokeWidth={1.6}
                aria-hidden="true"
              />

              <span>
                11–12 November 2026
              </span>
            </div>

            {/* Paper link */}

            <PaperLink url={paperUrl} />

          </div>
        </article>

      </div>

      {/* Page styles */}

      <style>{`
        .za {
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

        .za-wrap {
          width: min(1040px, 90%);
          margin: auto;
          padding: 118px 0 70px;
        }

        /* Header */

        .za-hero {
          position: relative;

          display: grid;
          grid-template-columns: 31% 69%;
          align-items: center;

          padding: 0 2% 54px;
        }

        /* Same typography as Research */

        .za small {
          display: block;

          color: #5441cc;

          text-transform: uppercase;
          letter-spacing: 0.15em;

          font-size: 11px;
          font-weight: 600;
          line-height: 1.6;
        }

        .za-intro small {
          display: flex;
          align-items: center;
          gap: 14px;

          letter-spacing: 0.21em;
        }

        .za-intro small::before {
          content: '';

          width: 36px;
          height: 2px;

          border-radius: 999px;
          background: #6553ed;

          transform-origin: left center;
        }

        /* Main title */

        .za h1 {
          font-size: clamp(42px, 5.3vw, 64px);
          font-weight: 650;

          line-height: 1.15;
          letter-spacing: -0.043em;

          color: #161939;

          margin: 18px 0 14px;
        }

        .za h1 span {
          color: #583bea;
        }

        /* Illustration */

        .za-art {
          position: relative;
          width: 100%;

          mix-blend-mode: multiply;
        }

        .za-art-image {
          display: block;

          width: 100%;
          height: auto;
        }

        .za-art-animation {
          position: absolute;
          inset: 0;

          width: 100%;
          height: 100%;

          pointer-events: none;
        }

        .za-beam,
        .za-node {
          opacity: 0;

          filter:
            drop-shadow(
              0 0 10px #855aff
            );
        }

        .za-beam {
          stroke: #ad88ff;
          stroke-width: 6;
          stroke-linecap: round;

          stroke-dasharray: 0.14 1.1;
        }

        .za-node {
          fill: white;
        }

        /* Background waves */

        .za-waves {
          position: absolute;

          bottom: 0;
          left: 50%;

          width: 110vw;
          height: 95px;

          transform: translateX(-50%);

          pointer-events: none;
          z-index: -1;
        }

        /* Article card */

        .za-card {
          position: relative;

          margin-top: 32px;

          padding:
            clamp(24px, 3.2vw, 38px);

          border:
            1px solid #dcd7ff;

          border-radius: 26px;

          background:
            linear-gradient(
              115deg,
              #fcfbff,
              #ffffff 54%,
              #faf9ff
            );

          box-shadow:
            0 8px 26px #4641ab08;

          transition:
            border-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .za-card:hover {
          border-color: #c7c3fa;

          box-shadow:
            0 12px 35px
            rgba(79, 70, 229, 0.07);
        }

        /* Card header */

        .za-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;

          flex-wrap: wrap;
          gap: 12px;
        }

        .za-paper-type {
          display: flex;
          align-items: center;
          gap: 12px;

          color: #4338b9;
        }

        /* Presented badge */

        .za-status {
          display: inline-flex;
          align-items: center;

          gap: 8px;
          padding: 6px 13px;

          border-radius: 999px;

          background: #efebff;
          color: #39299b;

          font-size: 12px;
          font-weight: 500;
        }

        .za-status-dot {
          width: 7px;
          height: 7px;

          border-radius: 50%;
          background: #6944e9;
        }

        /* Article title */

        .za-card h2 {
          margin: 21px 0 10px;

          font-size: clamp(20px, 2vw, 24px);
          font-weight: 650;

          letter-spacing: -0.035em;
          line-height: 1.4;

          color: #161939;

          text-wrap: balance;
          overflow-wrap: anywhere;
        }

        /* Authors */

        .za-authors {
          margin: 0;

          font-size: 14px;
          line-height: 1.65;
          font-weight: 400;

          color: #656b82;
        }

        .za-authors strong {
          font-weight: 550;
          color: #4338b9;
        }

        /* Card divider */

        .za-divider {
          width: 100%;
          height: 1px;

          margin: 22px 0 18px;

          background:
            linear-gradient(
              90deg,
              #ddd6fe,
              #c7d2fe,
              #ede9fe
            );

          transform-origin: left center;
        }

        /* Conference details */

        .za-details {
          display: flex;
          align-items: center;
          justify-content: space-between;

          flex-wrap: wrap;
          gap: 16px;
        }

        .za-detail {
          display: inline-flex;
          align-items: center;

          gap: 9px;

          font-size: 13px;
          font-weight: 450;
          line-height: 1.6;

          color: #414966;
        }

        .za-detail svg {
          flex-shrink: 0;
          color: #5441cc;
        }

        .za-vertical-line {
          width: 1px;
          height: 16px;

          background: #ddd6fe;
        }

        /* Paper button */

        .za-paper-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          gap: 9px;

          min-height: 44px;
          padding: 10px 17px;

          border: 1px solid #beb6fa;
          border-radius: 12px;

          background: white;
          color: #4338b9;

          font-size: 14px;
          font-weight: 550;

          text-decoration: none;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            border-color 0.3s ease;
        }

        /* Disabled state */

        .za-paper-button:disabled {
          cursor: not-allowed;

          background: #eff1f5;
          border-color: #cdd3de;
          color: #626b7e;

          box-shadow: none;
        }

        /* Active state */

        .za a.za-paper-button:hover {
          border-color: #7162e9;

          box-shadow:
            0 4px 14px #5148b717;

          transform: translateY(-2px);
        }

        .za-paper-button:focus-visible {
          outline: 2px solid #5747cb;
          outline-offset: 4px;
        }

        /* Tablet */

        @media (max-width: 950px) {
          .za-hero {
            grid-template-columns: 35% 65%;
          }

          .za-details {
            display: grid;

            grid-template-columns:
              1fr 1.25fr;

            gap: 18px;
          }

          .za-vertical-line {
            display: none;
          }

          .za-paper-button {
            justify-self: start;
          }
        }

        /* Mobile */

        @media (max-width: 650px) {
          .za-wrap {
            padding: 94px 0 42px;
          }

          .za-hero {
            grid-template-columns: 1fr;
            gap: 12px;

            padding-bottom: 36px;
          }

          .za small {
            font-size: 10px;
            letter-spacing: 0.1em;
          }

          .za-art {
            width: 100%;
            max-width: 460px;

            margin: auto;
          }

          .za-waves {
            height: 56px;
          }

          .za-card {
            padding: 21px 17px;

            margin-top: 18px;
            border-radius: 20px;
          }

          .za-paper-type {
            gap: 7px;
          }

          .za-paper-type svg {
            width: 20px;
            height: 20px;
          }

          .za-status {
            font-size: 11px;
            padding: 5px 9px;
            gap: 6px;
          }

          .za-card h2 {
            font-size: 19px;

            margin: 18px 0 10px;
            line-height: 1.4;
          }

          .za-authors {
            font-size: 13px;
          }

          .za-details {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .za-detail {
            font-size: 13px;
          }

          .za-paper-button {
            justify-self: stretch;

            margin-top: 4px;
            font-size: 13px;
          }
        }

        /* Animations */

        @media (prefers-reduced-motion: no-preference) {

          .za-intro small::before {
            animation:
              zaDrawLine 0.55s
              ease-out backwards;
          }

          .za-intro small {
            animation:
              zaEnter 0.55s
              ease-out 0.1s backwards;
          }

          .za-intro h1 {
            animation:
              zaEnter 0.55s
              ease-out 0.24s backwards;
          }

          .za-art {
            animation:
              zaReveal 1.65s
              ease-in-out 0.1s backwards;
          }

          .za-beam {
            animation-name: zaSignal;
            animation-duration: 0.84s;
            animation-timing-function: ease-in-out;
          }

          .za-node {
            animation-name: zaGlow;
            animation-duration: 0.85s;
            animation-timing-function: ease-in-out;
          }

          .za-card {
            animation:
              zaEnter 0.7s
              cubic-bezier(0.22, 1, 0.36, 1)
              0.6s backwards;
          }

          .za-divider {
            animation:
              zaDrawLine 0.8s
              ease-out 0.95s backwards;
          }

          .za-details {
            animation:
              zaEnter 0.55s
              ease-out 1s backwards;
          }

          .za-waves {
            animation:
              zaWaveFlow 18s
              ease-in-out infinite alternate;
          }

          @keyframes zaEnter {
            from {
              opacity: 0;
              transform: translateY(12px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes zaDrawLine {
            from {
              transform: scaleX(0);
              opacity: 0;
            }

            to {
              transform: scaleX(1);
              opacity: 1;
            }
          }

          @keyframes zaReveal {
            from {
              clip-path: inset(0 100% 0 0);
              opacity: 0;
            }

            to {
              clip-path: inset(0);
              opacity: 1;
            }
          }

          @keyframes zaSignal {
            0% {
              stroke-dashoffset: 0.15;
              opacity: 0;
            }

            35%, 70% {
              opacity: 1;
            }

            100% {
              stroke-dashoffset: -1;
              opacity: 0;
            }
          }

          @keyframes zaGlow {
            0%, 100% {
              opacity: 0;
            }

            50% {
              opacity: 0.93;
            }
          }

          @keyframes zaWaveFlow {
            from {
              transform: translate(-52%, 0);
            }

            to {
              transform: translate(-48%, 4px);
            }
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .za *,
          .za *::before,
          .za *::after {
            animation: none !important;
            transition: none !important;
          }

          .za a.za-paper-button:hover {
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
