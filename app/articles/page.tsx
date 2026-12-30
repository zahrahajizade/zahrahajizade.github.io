
import Image from 'next/image';
import type { Metadata } from 'next';

import {
  ArrowUpRight,
  Calendar,
  Landmark,
  Lock,
  MapPin,
  Mic,
} from 'lucide-react';

/* =========================================
   Page SEO
========================================= */

const title = 'Articles — Zahra Hajizadeh';

const description =
  'Conference papers and academic contributions by Zahra Hajizadeh on Vision-Language Models, Artificial Intelligence, and model reliability, including research presented at MVIP 2026.';

export const metadata: Metadata = {
  title: {
    absolute: title,
  },

  description,

  alternates: {
    canonical: '/articles/',
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Zahra Hajizadeh',
    title,
    description,
    url: '/articles/',
    images: [
      {
        url: '/images/social-preview.png',
        alt: 'Zahra Hajizadeh — Academic Portfolio',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/social-preview.png'],
  },
};

/* =========================================
   Paper URL
========================================= */

const paperUrl = '';

function PaperLink({ url }: { url: string }) {
  try {
    const link = new URL(url.trim());

    if (link.protocol === 'https:') {
      return (
        <a
          className="za-link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          View paper
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      );
    }
  } catch {
    // No public URL yet.
  }

  return (
    <button
      className="za-link"
      type="button"
      disabled
    >
      <Lock size={16} aria-hidden="true" />
      Link not yet available
    </button>
  );
}

/* =========================================
   Vision illustration
========================================= */

function VisionArt() {
  const paths = [
    'M639 170 Q720 175 829 305 T1029 375',
    'M519 360 C695 321 770 470 1029 375',
    'M605 540 C740 510 898 414 1029 375',
    'M1029 375 L1091 313 L1196 297 L1271 343 L1225 464 L1113 476 Z',
    'M1470 385 H1860',
  ];

  return (
    <div className="za-slot" aria-hidden="true">
      <div className="za-art">

        <Image
          src="/images/articles-eye.webp"
          alt=""
          width={1450}
          height={527}
          unoptimized
          priority
        />

        <svg viewBox="0 0 2080 756" fill="none">

          {paths.map((d, i) => (
            <path
              key={d}
              d={d}
              pathLength="1"
              className="za-beam"
              style={{
                animationDelay:
                  [550, 670, 780, 1150, 1680][i] + 'ms',
              }}
            />
          ))}

          {[
            [1029, 375],
            [1091, 313],
            [1196, 297],
            [1271, 343],
            [1225, 464],
            [1113, 476],
          ].map(([x, y], i) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r="18"
              className="za-node"
              style={{
                animationDelay: 1060 + i * 95 + 'ms',
              }}
            />
          ))}

        </svg>
      </div>
    </div>
  );
}

/* =========================================
   Articles page
========================================= */

export default function ArticlesPage() {
  return (
    <div className="za" lang="en" dir="ltr">

      <div className="za-wrap">

        {/* Page header */}

        <header className="za-top">

          <div className="za-intro">
            <small>Academic portfolio</small>

            <h1>
              Articles<span>.</span>
            </h1>
          </div>

          <VisionArt />

          {/* Decorative waves */}

          <svg
            className="za-wave"
            aria-hidden="true"
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
          >
            {Array.from({ length: 16 }, (_, i) => (
              <path
                key={i}
                fill="none"
                stroke="#9984f9"
                strokeOpacity=".19"
                strokeWidth=".8"
                d={`M-50 ${40 + i * 2}
                  Q110 ${-23 + i * 6} 298 ${48 + i}
                  T625 ${48 - i}
                  T960 ${40 + i}
                  T1280 ${47 - i}
                  T1590 ${40 + i}`}
              />
            ))}
          </svg>

        </header>

        {/* Conference paper */}

        <article aria-labelledby="mvip-paper">

          <div className="za-row">

            <small>
              <Mic size={20} aria-hidden="true" />
              Conference paper
            </small>

            <span className="za-status">
              Presented
            </span>

          </div>

          {/* Paper title */}

          <h2 id="mvip-paper">
            Effect of Random Camera Reduction on Accuracy and Overconfidence in Vision-Language Driving Models
          </h2>

          {/* Authors */}

          <p>
            <strong>Zahra Hajizadeh</strong>,
            {' '}Hossein Ebrahimpour-Komleh
          </p>

          {/* Conference details */}

          <div className="za-details">

            <span>
              <Landmark aria-hidden="true" />
              MVIP 2026
            </span>

            <span>
              <MapPin aria-hidden="true" />
              University of Kashan, Iran
            </span>

            <span>
              <Calendar aria-hidden="true" />
              11–12 November 2026
            </span>

            <PaperLink url={paperUrl} />

          </div>

        </article>

      </div>

      <style>{styles}</style>

    </div>
  );
}

/* =========================================
   Page styles
========================================= */

const styles = `

/* Main background */

.za {
  color: #161939;
  overflow: clip;

  background:
    radial-gradient(
      ellipse at 86% 0%,
      #ecebff,
      transparent 36%
    ),
    linear-gradient(
      #fafbff,
      #fff 40%
    );
}

/* Main container */

.za-wrap {
  width: min(1040px, 90%);
  margin: auto;
  padding: 118px 0 58px;
}

/* Header */

.za-top {
  position: relative;
  mix-blend-mode: multiply;
  display: grid;
  grid-template-columns: 44% 56%;
  align-items: center;
  padding: 0 2% 54px;
}

.za-intro {
  padding-bottom: 3.3em;
  font-size: 17px;
}

/* Section labels */

.za small {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #5441cc;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.6;
  letter-spacing: .15em;
  text-transform: uppercase;
}

.za-intro small {
  gap: 14px;
  letter-spacing: .21em;
}

.za-intro small::before {
  content: '';
  width: 36px;
  height: 2px;
  background: #6553ed;
}

/* Headings */

.za h1,
.za h2 {
  font-weight: 650;
  letter-spacing: -.043em;
  line-height: 1.15;
}

.za h1 {
  font-size: clamp(42px, 5.3vw, 64px);
  margin: 18px 0 14px;
}

.za h1 span {
  color: #583bea;
}

/* Vision illustration */

.za-slot {
  width: 100%;
  max-width: 490px;
  aspect-ratio: 500 / 288;
  justify-self: end;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.za-art {
  position: relative;
  flex: none;
  width: 117%;
  mix-blend-mode: multiply;
}

.za-art img {
  display: block;
  width: 100%;
  height: auto;
}

.za-art svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* Neural animation */

.za-node,
.za-beam {
  opacity: 0;
  filter: drop-shadow(0 0 10px #855aff);
}

.za-node {
  fill: white;
}

.za-beam {
  stroke: #ad88ff;
  stroke-width: 6;
  stroke-linecap: round;
  stroke-dasharray: .14 1.1;
}

/* Decorative waves */

.za-wave {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100vw;
  height: 95px;
  pointer-events: none;
  z-index: -1;
}

/* Article card */

.za article {
  margin-top: 25px;
  padding: clamp(22px, 3.2vw, 38px);
  border: 1px solid #dcd7ff;
  border-radius: 26px;

  background:
    linear-gradient(
      115deg,
      #fcfbff,
      #fff 54%,
      #faf9ff
    );

  box-shadow: 0 12px 36px #4638b008;
}

/* Article layout */

.za-row,
.za-status,
.za-details span,
.za-link {
  display: flex;
  align-items: center;
  gap: 8px;
}

.za-row {
  justify-content: space-between;
  flex-wrap: wrap;
}

/* Presented badge */

.za-status {
  font-size: 12px;
  color: #39299b;
  background: #efebff;
  border-radius: 30px;
  padding: 6px 12px;
  font-weight: 500;
}

.za-status::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #6944e9;
}

/* Paper title */

.za h2 {
  font-size: clamp(19px, 2vw, 23px);
  line-height: 1.4;
  letter-spacing: -.035em;
  margin: 20px 0 10px;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

/* Authors */

.za p {
  font-size: 14px;
  line-height: 1.65;
  color: #565e76;
  margin: 0;
}

.za strong {
  font-weight: 550;
  color: #4935c9;
}

/* Conference information */

.za-details {
  display: grid;
  grid-template-columns: repeat(4, auto);
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  border-top: 1px solid #e3dffd;
  padding-top: 18px;
  margin-top: 20px;
  font-size: 14px;
  color: #333d59;
}

.za-details span svg {
  color: #493eb6;
  width: 19px;
  height: 19px;
  stroke-width: 1.6;
  flex: none;
}

/* Paper link */

.za .za-link {
  min-height: 44px;
  justify-content: center;
  padding: 10px 14px;
  border-radius: 11px;
  border: 1px solid #c7d2fe;
  color: #4338ca;
  background: white;
  font-weight: 550;
  font-size: 14px;
  text-decoration: none;
}

.za .za-link:disabled {
  color: #535d72;
  background: #eff1f5;
  border-color: #cdd3de;
  cursor: not-allowed;
  font-size: 13px;
}

.za a.za-link:hover {
  border-color: #818cf8;
  box-shadow: 0 5px 16px #473ab91c;
}

.za a:focus-visible {
  outline: 2px solid #5946cd;
  outline-offset: 4px;
}

/* Tablet layout */

@media (max-width: 1050px) {

  .za-details {
    grid-template-columns: 1fr 1.2fr;
  }

  .za-link {
    justify-self: start;
  }

}

@media (max-width: 850px) {

  .za-intro {
    font-size: 15px;
  }

  .za-art {
    width: 105%;
  }

}

/* Mobile layout */

@media (max-width: 650px) {

  .za-wrap {
    padding: 94px 0 38px;
  }

  .za-top {
    grid-template-columns: 1fr;
    padding-bottom: 30px;
  }

  .za-intro {
    padding-bottom: 0;
  }

  .za small {
    font-size: 10px;
    letter-spacing: .1em;
  }

  .za-slot {
    max-width: 460px;
    justify-self: center;
    margin-top: 6px;
    aspect-ratio: auto;
  }

  .za-art {
    width: 100%;
    margin-bottom: 16px;
  }

  .za-wave {
    height: 56px;
  }

  .za article {
    padding: 20px 16px;
    border-radius: 20px;
  }

  .za-status {
    font-size: 11px;
    padding: 5px 9px;
  }

  .za-details {
    grid-template-columns: 1fr;
    font-size: 13px;
  }

  .za-link {
    justify-self: stretch;
  }

}

/* Motion-safe animations */

@media (prefers-reduced-motion: no-preference) {

  .za-top {
    animation:
      zaIn .55s ease-out backwards;
  }

  .za h1 {
    animation:
      zaIn .55s .14s ease-out backwards;
  }

  .za-art {
    animation:
      zaIn .55s .24s ease-out backwards;
  }

  .za article {
    animation:
      zaIn .55s .32s ease-out backwards;
  }

  .za-beam {
    animation:
      zaSignal .84s ease-in-out;
  }

  .za-node {
    animation:
      zaGlow .85s ease-in-out;
  }

  .za-wave {
    animation:
      zaFlow 15s ease-in-out infinite alternate;
  }

  .za a.za-link {
    transition:
      transform .25s,
      box-shadow .25s,
      border-color .25s;
  }

  .za a.za-link:hover {
    transform: translateY(-2px);
  }

  @keyframes zaIn {

    from {
      opacity: 0;
      transform: translateY(10px);
    }

  }

  @keyframes zaSignal {

    0% {
      stroke-dashoffset: .15;
      opacity: 0;
    }

    35%,
    70% {
      opacity: 1;
    }

    100% {
      stroke-dashoffset: -1;
      opacity: 0;
    }

  }

  @keyframes zaGlow {

    0%,
    100% {
      opacity: 0;
    }

    50% {
      opacity: .93;
    }

  }

  @keyframes zaFlow {

    to {
      transform: translate(-49%, 4px);
    }

  }

}

`;
