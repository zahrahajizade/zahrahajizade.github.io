'use client';

import { useEffect, useRef, useState } from 'react';

import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
} from 'lucide-react';

/* Research papers */

const papers = [
  {
    name: 'CLIP',
    topic: 'Image–text matching',
    author: 'Radford et al. · 2021',
    link: 'https://arxiv.org/abs/2103.00020',
    question: 'Which caption best matches the image?',
    notes: [
      'CLIP learns to align images and text in a shared embedding space, where semantically related images and descriptions are close to each other.',
      'CLIP can perform zero-shot classification and image–text retrieval without additional task-specific training.',
      'CLIP uses separate image and text encoders to generate embeddings. Through contrastive learning, it uses cosine similarity and symmetric cross-entropy loss to bring matching pairs closer and push non-matching pairs apart.',
      'What I find interesting about CLIP is its flexibility to recognize new categories through natural language. However, it cannot generate captions on its own and relies on image–text similarity to select the best match.',
    ],
  },
  {
    name: 'Flamingo',
    topic: 'Vision-language generation',
    author: 'Alayrac et al. · 2022',
    link: 'https://arxiv.org/abs/2204.14198',
    question: 'Can a model generate an answer about this image?',
    notes: [
      'Flamingo connects visual and language models to generate natural language descriptions and answers based on images and videos.',
      'Flamingo can perform image captioning, visual question answering, and other multimodal tasks using few-shot in-context learning without updating its model weights at inference time.',
      'A vision encoder extracts visual features, and a Perceiver Resampler converts them into 64 visual tokens. Gated cross-attention layers let a frozen language model use these tokens as it generates text through next-token prediction.',
      'I find Flamingo interesting because it goes beyond matching images with existing text, allowing a model to generate its own descriptions and answers by combining visual information with language generation.',
    ],
  },
];

const headings = [
  'Main Idea',
  'Key Takeaways',
  'How It Works',
  'My Thoughts',
];

/* Animated research notebook */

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
          d="M7 68 45 39 61 51
          84 23 117 58V81H7Z"
          fill="#e1dfff"
        />

        <path
          d="M46 63 84 23 75 43
          90 38 107 65 M7 71 Q56 50 117 70"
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

      {/* Book pages */}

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
  // Flamingo photo source: https://www.behance.net/gallery/149360849/Flamant-rose-Camargue
  const imageSrc = clip
    ? photo
    : 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/ed49fe149360849.62e6581651126.jpg';

  return (
    <div className="rn-demo">
      <img
        src={imageSrc}
        alt={
          clip
            ? 'Golden retriever running through a grassy field'
            : 'Pink flamingo standing in shallow water'
        }
        width={156}
        height={156}
      />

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

      <div className="rn-options">
        {clip ? (
          <>
            <div className="rn-highlight rn-match">
              <span>A dog running</span>
              <Check size={17} aria-hidden="true" />
            </div>
            <div>A cat sleeping</div>
            <span className="rn-result" aria-hidden="true">
              Correct match
            </span>
          </>
        ) : (
          <>
            <div>
              <small>Question</small>
              What is the bird doing?
            </div>
            <div className="rn-highlight">
              <small>Answer</small>
              Standing in shallow water.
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

        {/* Research papers */}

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
                    {String(i + 1).padStart(2, '0')}
                    {'　/　'}
                    {paper.topic}
                  </small>

                  <h3>{paper.name}</h3>

                  <p className="rn-author">
                    {paper.author}
                  </p>

                  <p>{paper.question}</p>

                  {/* Paper buttons */}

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

                {/* Visual illustration */}

                <Example clip={paper.name === 'CLIP'} />

              </div>

              {/* Expandable research notes */}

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

/* Page styles */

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

  /* Paper buttons */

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
    display: block;

    width: 100%;
    height: auto;

    aspect-ratio: 1 / 1;
    object-fit: cover;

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

  /* Expandable research notes */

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

  /* Mobile layout */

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

    .rn-grid {
      grid-template-columns: minmax(0, 1fr);
      row-gap: 0;
    }

    .rn-info {
      display: contents;
    }

    /* Image below paper description */

    .rn-grid > .rn-demo {
      order: 1;

      width: min(100%, 480px);

      margin: 20px auto 0;

      grid-template-columns: 39% 9% 52%;
    }

    .rn-demo img {
      border-radius: 13px;
    }

    .rn-options {
      gap: 10px;
    }

    .rn-options > div {
      font-size: 12px;
      padding: 9px;
    }

    .rn-result {
      position: static;

      margin: -5px 0 0 3px;

      font-size: 11px;
      line-height: 1.4;
    }

    /* Buttons below photograph */

    .rn-grid .rn-actions {
      order: 2;

      display: flex;

      align-items: center;
      justify-content: flex-start;

      flex-wrap: wrap;

      gap: 14px 10px;

      margin-top: 20px;
      margin-bottom: 0;
    }

    .rn-actions > * {
      font-size: 13px;
    }

    .rn-actions button {
      padding: 10px;
    }

  }

  /* Entrance animations */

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

    /* Caption animation */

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

    /* Notes animation */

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

    /* Animated notebook */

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

  /* Mobile animations */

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

/* Embedded photograph — keep this section */

const photo = 'data:image/webp;base64,' + `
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
`.replace(/\s/g, '');
