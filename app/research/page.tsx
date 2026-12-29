'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
} from 'lucide-react';

const papers = [
  {
    name: 'CLIP',
    topic: 'Image–text matching',
    author: 'Radford et al. · 2021',
    link: 'https://arxiv.org/abs/2103.00020',
    question: 'Which caption best matches the image?',
    notes: [
      'CLIP learns to match photographs with descriptions by comparing many image–text pairs.',

      'Two encoders map images and text into a shared space. Contrastive training favors matching pairs over other pairings in the batch.',

      'At prediction time, CLIP can rank new captions by cosine similarity to the image. A label can be a phrase the model never saw as a fixed class.',

      'The two captions here differ in both the animal and the action. What changes if we keep the dog and replace “running” with “sleeping”?',
    ],
  },

  {
    name: 'Flamingo',
    topic: 'Visual question answering',
    author: 'Alayrac et al. · 2022',
    link: 'https://arxiv.org/abs/2204.14198',
    question: 'Can a model answer a question about this image?',
    notes: [
      'Flamingo generates text from prompts that can mix images, video and text. A few examples can demonstrate the task.',

      'A resampler condenses visual features into a fixed number of tokens. Gated cross-attention layers let a frozen language model use those tokens as it writes.',

      'The prompt can demonstrate a new answer format without updating the model weights. Here the answer describes a location instead of ranking captions.',

      'Would the answer still describe the grass if the prompt included several examples of dogs running on beaches?',
    ],
  },
];

const headings = [
  'Main Idea',
  'How It Works',
  'Key Takeaways',
  'My Thoughts',
];

/* Research notebook illustration */

function Notebook() {
  return (
    <svg
      className="rn-art"
      viewBox="0 0 500 288"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse
        cx="250"
        cy="142"
        rx="226"
        ry="60"
        transform="rotate(-9 250 142)"
        opacity=".42"
      />

      <path
        d="M248 240 Q205 3 98 99
        T250 227 Q330 3 412 39 T284 232"
        strokeDasharray="1 6"
        strokeWidth="2"
      />

      {/* Image illustration */}

      <g
        transform="translate(82 44) rotate(-11 62 44)"
        fill="white"
      >
        <rect width="124" height="88" rx="4" />

        <rect
          x="7"
          y="7"
          width="110"
          height="74"
          fill="#f3f2ff"
        />

        <circle
          cx="37"
          cy="28"
          r="10"
          fill="#dfdcff"
        />

        <path
          d="M7 68 45 39 61 51 84 23
          117 58V81H7Z"
          fill="#e1dfff"
        />

        <path
          d="M46 63 84 23 75 43 90 38
          107 65 M7 71 Q56 50 117 70"
        />

        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            opacity=".35"
            d={`M${51 + i * 3} 63 l12 -16
                M${9 + i * 4} 77 l12 -13`}
          />
        ))}
      </g>

      {/* Language illustration */}

      <g transform="translate(319 68) rotate(12 48 36)">
        <rect
          width="95"
          height="72"
          rx="7"
          fill="#fff"
        />

        <text
          x="15"
          y="52"
          fontFamily="Georgia, serif"
          fontSize="48"
          stroke="none"
          fill="#493fa9"
        >
          Aa
        </text>
      </g>

      {/* Decorative stars */}

      {[
        [45, 102],
        [258, 35],
        [427, 149],
        [296, 108],
        [205, 155],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={`translate(${x} ${y})`}
          d="M0 -9 Q0 0 7 0
          Q0 0 0 9
          Q0 0 -7 0
          Q0 0 0 -9"
          fill="#8881fa"
        />
      ))}

      {/* Animated book */}

      {[0, 1].map((side) => (
        <g
          key={side}
          transform={
            side
              ? 'translate(500 0) scale(-1 1)'
              : undefined
          }
        >
          <path
            d="M250 269 H13
            L100 184 Q203 161 250 246Z"
            fill="#e5e3ff"
            strokeWidth="2"
          />

          <path
            d="M250 266 Q170 241 20 265
            L98 175 Q205 155 250 240Z"
            fill="white"
          />

          {Array.from({ length: 19 }, (_, i) => (
            <path
              key={i}
              className="rn-line"
              pathLength="1"
              opacity={0.28 + i * 0.025}
              d={`M${23 + i * 3.9} ${263 - i * 4.85}
                  Q${166 + i * 2.7}
                  ${237 - i * 5.6}
                  250 ${266 - i * 1.1}`}
            />
          ))}

          <path
            className="rn-line"
            pathLength="1"
            d="M250 246 Q221 127 101 170
            L53 229 Q188 201 250 262Z"
            fill="#fbfaff"
          />

          {Array.from({ length: 11 }, (_, i) => (
            <path
              key={i}
              opacity=".4"
              className="rn-line"
              pathLength="1"
              d={`M${67 + i * 4} ${222 - i * 4.7}
                  Q${186 + i * 3}
                  ${194 - i * 5}
                  248 ${258 - i * 1.3}`}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

/* Paper visual examples */

function Example({ clip }: { clip: boolean }) {
  return (
    <div className="rn-demo">

      {/* Dog photograph */}

      <Image
        src="/images/research-dog.webp"
        alt="Golden retriever running through a grassy field"
        unoptimized
        width={440}
        height={440}
      />

      {/* Connecting lines */}

      <svg
        viewBox="0 0 64 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          pathLength="1"
          d="M0 80 C32 80 28 36 64 36
          M0 80 C32 80 28 124 64 124"
          stroke="#9584ee"
          fill="none"
        />
      </svg>

      {/* Captions and answers */}

      <div className="rn-options">
        {clip ? (
          <>
            <div className="rn-highlight rn-match">
              <span>
                A dog running

                <span className="sr-only">
                  {' '}(correct match)
                </span>
              </span>

              <Check
                size={17}
                aria-hidden="true"
              />
            </div>

            <div>A cat sleeping</div>

            <span
              className="rn-result"
              aria-hidden="true"
            >
              Correct match
            </span>
          </>
        ) : (
          <>
            <div>
              <small>Question</small>
              Where is the dog running?
            </div>

            <div className="rn-highlight">
              <small>Answer</small>
              In a grassy field.
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* Research page */

export default function ResearchPage() {
  const root = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (
      !root.current ||
      !('IntersectionObserver' in window) ||
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      return;
    }

    const cards =
      root.current.querySelectorAll('article');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('rn-visible');

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0,
      }
    );

    cards.forEach((card) => {
      card.classList.add('rn-watch');
      observer.observe(card);
    });

    return () => {
      observer.disconnect();

      cards.forEach((card) =>
        card.classList.remove(
          'rn-watch',
          'rn-visible'
        )
      );
    };
  }, []);

  return (
    <div
      ref={root}
      className="rn"
      lang="en"
      dir="ltr"
    >
      <div className="rn-wrap">

        {/* Page header */}

        <header className="rn-hero">
          <div>
            <small>Research notebook</small>

            <h1>
              Research<span>.</span>
            </h1>

            <p>
              Notes on how machines connect images
              and language.
            </p>
          </div>

          <Notebook />

          {/* Background waves */}

          <svg
            className="rn-waves"
            aria-hidden="true"
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
          >
            {Array.from({ length: 18 }, (_, i) => (
              <path
                key={i}
                d={`M0 ${35 + i * 2}
                    C230 ${-45 + i * 6}
                    310 ${142 - i * 6}
                    540 ${55 + i}
                    S820 ${-15 + i * 5}
                    1000 ${55 - i}`}
                fill="none"
                stroke="#998cf8"
                strokeOpacity=".16"
                strokeWidth=".7"
              />
            ))}
          </svg>
        </header>

        {/* Paper notes */}

        <h2>Paper notes</h2>

        {papers.map((paper, i) => {
          const active = open === paper.name;

          const Arrow = active
            ? ArrowUp
            : ArrowDown;

          return (
            <article key={paper.name}>

              <div className="rn-grid">

                {/* Paper information */}

                <div className="rn-info">

                  <small>
                    0{i + 1}　/　{paper.topic}
                  </small>

                  <h3>{paper.name}</h3>

                  <p className="rn-author">
                    {paper.author}
                  </p>

                  <p>{paper.question}</p>

                  {/* Paper actions */}

                  <div className="rn-actions">
                    <button
                      type="button"
                      aria-expanded={active}
                      aria-controls={paper.name}
                      aria-label={`${
                        active
                          ? 'Close notes'
                          : 'Read my notes'
                      } for ${paper.name}`}
                      onClick={() =>
                        setOpen(
                          active ? null : paper.name
                        )
                      }
                    >
                      {active
                        ? 'Close notes'
                        : 'Read my notes'}

                      <Arrow
                        size={16}
                        aria-hidden="true"
                      />
                    </button>

                    <a
                      href={paper.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${paper.name} paper in a new tab`}
                    >
                      Paper

                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>

                {/* Paper image */}

                <Example
                  clip={paper.name === 'CLIP'}
                />
              </div>

              {/* Expandable notes */}

              <div
                id={paper.name}
                aria-hidden={!active}
                className="rn-panel"
              >
                <div>
                  <div className="rn-notes">

                    {paper.notes.map(
                      (note, index) => (
                        <div key={index}>
                          <h4>{headings[index]}</h4>

                          <p>{note}</p>
                        </div>
                      )
                    )}

                  </div>
                </div>
              </div>
            </article>
          );
        })}

        <p className="rn-caption">
          Illustrative examples with preset answers.
        </p>

      </div>

      <style>{styles}</style>
    </div>
  );
}

/* Styles */

const styles = `

  .rn {
    color: #161939;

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

    overflow: clip;
  }

  .rn-wrap {
    width: min(1040px, 90%);
    margin: auto;
    padding: 118px 0 58px;
  }

  /* Header */

  .rn-hero,
  .rn-grid {
    display: grid;
    grid-template-columns: 44% 56%;
    align-items: center;
  }

  .rn-hero {
    position: relative;
    padding: 0 2% 54px;
  }

  .rn small {
    display: block;

    color: #5441cc;

    text-transform: uppercase;
    letter-spacing: .15em;

    font-size: 11px;
    font-weight: 600;
    line-height: 1.6;
  }

  .rn-hero small {
    display: flex;
    align-items: center;

    gap: 14px;

    letter-spacing: .21em;
  }

  .rn-hero small::before {
    content: '';

    height: 2px;
    width: 36px;

    background: #6553ed;
  }

  .rn h1,
  .rn h2,
  .rn h3 {
    letter-spacing: -.043em;
    font-weight: 650;
    line-height: 1.15;
  }

  .rn h1 {
    font-size: clamp(42px, 5.3vw, 64px);
    margin: 18px 0 14px;
  }

  .rn h1 span {
    color: #583bea;
  }

  .rn p {
    color: #525972;
    line-height: 1.65;
    font-size: 15px;
    margin: 0;
  }

  .rn-hero p {
    max-width: 355px;
    font-size: 17px;
  }

  /* Notebook illustration */

  .rn-art {
    width: 100%;
    max-width: 490px;

    justify-self: end;

    color: #6053be;
  }

  /* Waves */

  .rn-waves {
    position: absolute;

    bottom: 0;
    left: 50%;

    transform: translateX(-50%);

    width: 100vw;
    height: 95px;

    pointer-events: none;
  }

  /* Paper cards */

  .rn h2 {
    font-size: clamp(26px, 3vw, 34px);
    margin: 25px 0;
  }

  .rn article {
    border: 1px solid #dcd7ff;
    border-radius: 26px;

    background:
      linear-gradient(
        115deg,
        #fcfbff,
        #f7f6ff
      );

    padding: clamp(22px, 3.2vw, 38px);

    margin-bottom: 24px;

    box-shadow:
      0 8px 26px #4641ab08;
  }

  .rn-info {
    padding-right: 24px;
    min-width: 0;
  }

  .rn h3 {
    font-size: clamp(30px, 3.5vw, 39px);
    margin: 14px 0 3px;
  }

  .rn .rn-author {
    color: #656b82;
    font-size: 14px;
    margin-bottom: 12px;
  }

  /* Buttons */

  .rn-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;

    gap: 20px;

    margin-top: 22px;
  }

  .rn button,
  .rn a {
    cursor: pointer;

    min-height: 44px;

    color: #4338b9;

    transition:
      box-shadow .25s,
      background .25s,
      border-color .25s;
  }

  .rn button {
    background: white;

    border: 1px solid #beb6fa;
    border-radius: 12px;

    font-weight: 550;

    padding: 10px 15px;
  }

  .rn-actions > * {
    display: inline-flex;
    align-items: center;

    gap: 7px;

    font-size: 14px;
  }

  .rn-actions a {
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  .rn button:hover {
    border-color: #7162e9;

    box-shadow:
      0 4px 14px #5148b717;
  }

  .rn button:focus-visible,
  .rn a:focus-visible {
    outline: 2px solid #5747cb;
    outline-offset: 3px;
  }

  /* Visual examples */

  .rn-demo {
    display: grid;

    grid-template-columns: 39% 13% 48%;

    align-items: center;

    min-width: 0;
  }

  .rn-demo img {
    width: 100%;
    height: auto;

    border-radius: 20px;
  }

  .rn-demo > svg {
    width: 100%;
    height: 100%;

    max-height: 172px;
  }

  .rn-options {
    display: grid;

    gap: 20px;

    position: relative;

    min-width: 0;
  }

  .rn-options > div {
    background: #fff;

    border: 1px solid #d4cbff;
    border-radius: 14px;

    padding: 13px;

    text-align: left;
    line-height: 1.45;

    color: #242342;
    font-size: 14px;
  }

  .rn-options .rn-match {
    display: flex;

    gap: 4px;

    align-items: center;
    justify-content: space-between;
  }

  .rn-match svg {
    flex-shrink: 0;
  }

  .rn-options small {
    font-size: 10px;
    margin-bottom: 3px;
  }

  .rn-options .rn-highlight {
    font-weight: 550;

    background: #eae7ff;

    border-color: #9384fc;

    color: #4033b0;
  }

  .rn-result {
    position: absolute;

    top: calc(100% + 6px);
    left: 3px;

    color: #5d5a82;
    font-size: 12px;
  }

  /* Expandable notes */

  .rn-panel {
    display: grid;

    grid-template-rows: 0fr;

    opacity: 0;

    transition:
      grid-template-rows .36s ease,
      opacity .28s;
  }

  .rn-panel[aria-hidden=false] {
    grid-template-rows: 1fr;
    opacity: 1;
  }

  .rn-panel > div {
    min-height: 0;
    overflow: hidden;
  }

  .rn-notes {
    margin-top: 28px;

    border-top: 1px solid #dedbf7;

    padding-top: 24px;

    display: grid;

    grid-template-columns: 1fr 1fr;

    gap: 22px 40px;
  }

  .rn h4 {
    font-size: 15px;
    font-weight: 600;

    margin: 0 0 6px;

    color: #4338b9;
  }

  .rn-notes p {
    font-size: 14px;
    line-height: 1.75;
  }

  .rn .rn-caption {
    font-size: 12px;
    text-align: center;
    color: #646982;
  }

  /* Tablet */

  @media (max-width: 850px) {

    .rn-grid {
      grid-template-columns: 1fr;
      gap: 26px;
    }

    .rn-info {
      padding-right: 0;
    }

    .rn-demo {
      width: min(100%, 480px);
      margin: 0 auto 13px;
    }

    .rn-hero p {
      font-size: 15px;
    }

  }

  /* Mobile */

  @media (max-width: 650px) {

    .rn-wrap {
      padding: 94px 0 38px;
    }

    .rn-hero,
    .rn-notes {
      grid-template-columns: 1fr;
    }

    .rn-hero {
      padding-bottom: 30px;
    }

    .rn-art {
      justify-self: center;
      max-width: 310px;

      margin-top: 6px;
    }

    .rn-waves {
      height: 56px;
    }

    .rn small {
      font-size: 10px;
      letter-spacing: .1em;
    }

    .rn article {
      border-radius: 20px;
      padding: 20px 16px;
    }

    /* Mobile card layout */

    .rn-grid {
      grid-template-columns: minmax(0, 1fr);

      row-gap: 0;
    }

    .rn-info {
      display: contents;
    }

    /* Image below the question */

    .rn-grid > .rn-demo {
      order: 1;

      width: min(100%, 480px);

      margin: 20px auto 0;

      grid-template-columns: 39% 9% 52%;
    }

    .rn-demo img {
      border-radius: 13px;
    }

    /* Visual captions */

    .rn-options {
      gap: 10px;
    }

    .rn-options > div {
      font-size: 12px;
      padding: 9px;
    }

    .rn-options small {
      font-size: 9px;
    }

    .rn-result {
      position: static;

      margin: -5px 0 0 3px;

      font-size: 11px;
      line-height: 1.4;
    }

    /* Buttons below the image */

    .rn-grid .rn-actions {
      order: 2;

      display: flex;

      align-items: center;
      justify-content: flex-start;

      flex-wrap: wrap;

      gap: 12px;

      margin-top: 20px;
      margin-bottom: 0;
    }

    .rn-actions > * {
      font-size: 13px;
    }

    .rn-actions button {
      padding: 10px 13px;
    }

  }

  /* Animations */

  @media (prefers-reduced-motion: no-preference) {

    .rn-hero {
      animation:
        rnEnter .55s
        ease-out backwards;
    }

    .rn-hero h1 {
      animation:
        rnEnter .55s
        .14s backwards;
    }

    .rn-hero p {
      animation:
        rnEnter .55s
        .24s backwards;
    }

    .rn-waves {
      animation:
        rnFlow 15s
        ease-in-out infinite alternate;
    }

    @keyframes rnFlow {
      to {
        transform: translate(-49%, 4px);
      }
    }

    /* Card entrance */

    .rn article.rn-watch:not(.rn-visible):not(:focus-within)
    .rn-grid {
      opacity: 0;
    }

    .rn article.rn-visible .rn-info,
    .rn article.rn-visible .rn-demo img {
      animation:
        rnEnter .6s
        ease-out backwards;
    }

    /* Animated connecting lines */

    .rn-visible .rn-demo > svg path {
      stroke-dasharray: 1;

      animation:
        rnDraw .85s .25s
        ease-out backwards;
    }

    /* Caption entrance */

    .rn-visible .rn-options > div {
      animation:
        rnEnter .42s .48s
        ease-out backwards;
    }

    .rn-visible .rn-options > div:nth-child(2) {
      animation-delay: .7s;
    }

    .rn-visible .rn-match svg,
    .rn-visible .rn-result {
      animation:
        rnEnter .32s .92s
        ease-out backwards;
    }

    /* Notes entrance */

    .rn-panel[aria-hidden=false]
    .rn-notes > div {
      animation:
        rnEnter .36s .08s backwards;
    }

    .rn-panel[aria-hidden=false]
    .rn-notes > div:nth-child(even) {
      animation-delay: .14s;
    }

    /* Hover effects */

    .rn-demo img,
    .rn-actions svg {
      transition: transform .35s ease;
    }

    .rn-demo img:hover {
      transform: scale(1.035);
    }

    .rn-actions a:hover svg {
      transform: translate(2px, -2px);
    }

    /* Notebook drawing */

    .rn-line {
      stroke-dasharray: 1;

      animation:
        rnDraw 1.4s
        ease-out backwards;
    }

    @keyframes rnEnter {
      from {
        transform: translateY(10px);
        opacity: 0;
      }
    }

    @keyframes rnDraw {
      from {
        stroke-dashoffset: 1;
      }
    }

  }

  /* Mobile entrance animation */

  @media (max-width: 650px)
  and (prefers-reduced-motion: no-preference) {

    .rn article.rn-visible .rn-info > small,
    .rn article.rn-visible .rn-info > h3,
    .rn article.rn-visible .rn-info > p {
      animation:
        rnEnter .55s
        ease-out backwards;
    }

    .rn article.rn-visible .rn-actions {
      animation:
        rnEnter .5s .25s
        ease-out backwards;
    }

  }

  /* Accessibility */

  @media (prefers-reduced-motion: reduce) {

    .rn *,
    .rn *::before,
    .rn *::after {
      animation: none !important;
      transition: none !important;
    }

  }

`;
