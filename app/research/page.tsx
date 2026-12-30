
'use client';

import { useEffect, useRef, useState } from 'react';

import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check, Maximize2, Minus, Plus, X,
} from 'lucide-react';

/* Research papers */

const papers = [
  {
    name: 'BLIP',
    paperTitle: 'BLIP: Bootstrapping Language-Image Pre-training for Unified Vision-Language Understanding and Generation',
    questionNo: '03',
    topic: 'Vision-language understanding and generation',
    author: 'Li et al. · 2022',
    link: 'https://arxiv.org/abs/2201.12086',
    question: 'Can a model describe this image?',
    architectureImage: '/images/blip-architecture.webp',
    architectureAlt: 'BLIP architecture: image and text processing, ITC, ITM and LM training objectives, and CapFilt data cleaning.',
    notes: [
      'BLIP is a unified vision-language model designed to understand images and text while also generating natural language descriptions and answers. It combines image-text understanding and text generation within a single framework.',
      'BLIP supports image-text matching, image-text understanding, image captioning, and visual question answering. It also introduces CapFilt, a method that improves noisy web datasets by generating synthetic captions and filtering out irrelevant image-text pairs.',
      'BLIP uses a Vision Transformer (ViT) as its image encoder and a multimodal mixture of encoder-decoder (MED) for text processing. ITC aligns image and text representations using contrastive learning, ITM uses cross-attention to determine whether an image and text match, and LM generates text by predicting the next token based on visual information.',
      'What I find interesting about BLIP is that it combines image-text understanding and language generation in one framework. Unlike CLIP, which mainly matches images with existing text, BLIP can also generate captions and answer questions about images. I also find CapFilt particularly interesting because it improves training data quality by combining caption generation with filtering.',
    ],
  },
  {
    name: 'Flamingo',
    paperTitle: 'Flamingo: a Visual Language Model for Few-Shot Learning',
    questionNo: '02',
    topic: 'Vision-language generation',
    author: 'Alayrac et al. · 2022',
    link: 'https://arxiv.org/abs/2204.14198',
    question: 'Can a model generate an answer about this image?',
    architectureImage: '/images/flamingo-architecture.webp',
    architectureAlt: 'Flamingo architecture: a vision encoder, Perceiver Resampler, gated cross-attention, and a language model.',
    notes: [
      'Flamingo connects visual and language models to generate natural language descriptions and answers based on images and videos.',
      'Flamingo can perform image captioning, visual question answering, and other multimodal tasks using few-shot in-context learning without updating its model weights at inference time.',
      'A vision encoder extracts visual features, and a Perceiver Resampler converts them into 64 visual tokens. Gated cross-attention layers let a frozen language model use these tokens as it generates text through next-token prediction.',
      'I find Flamingo interesting because it goes beyond matching images with existing text, allowing a model to generate its own descriptions and answers by combining visual information with language generation.',
    ],
  },
  {
    name: 'CLIP',
    paperTitle: 'Learning Transferable Visual Models From Natural Language Supervision',
    questionNo: '01',
    topic: 'Image–text matching',
    author: 'Radford et al. · 2021',
    link: 'https://arxiv.org/abs/2103.00020',
    question: 'Which caption best matches the image?',
    architectureImage: '/images/clip-architecture.webp',
    architectureAlt: 'CLIP architecture: separate image and text encoders map inputs into a shared embedding space, trained with contrastive learning.',
    notes: [
      'CLIP learns to align images and text in a shared embedding space, where semantically related images and descriptions are close to each other.',
      'CLIP can perform zero-shot classification and image–text retrieval without additional task-specific training.',
      'CLIP uses separate image and text encoders to generate embeddings. Through contrastive learning, it uses cosine similarity and symmetric cross-entropy loss to bring matching pairs closer and push non-matching pairs apart.',
      'What I find interesting about CLIP is its flexibility to recognize new categories through natural language. However, it cannot generate captions on its own and relies on image–text similarity to select the best match.',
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

function Example({ paperName }: { paperName: string }) {
  const isClip = paperName === 'CLIP';
  const isFlamingo = paperName === 'Flamingo';

  const imageSrc = isClip
    ? '/images/clip-dog.webp'
    : isFlamingo
      ? '/images/flamingo-cartoon.webp'
      : '/images/blip-landscape.webp';

  const imageAlt = isClip
    ? 'Golden retriever running through a grassy field'
    : isFlamingo
      ? 'Pink flamingo standing in shallow water'
      : 'Cartoon illustration of a mountain lake surrounded by pine trees';

  return (
    <div className="rn-demo">
      <img
        src={imageSrc}
        alt={imageAlt}
        width={900}
        height={900}
        loading={isClip ? 'lazy' : 'eager'}
        decoding="async"
        fetchPriority={isClip ? 'auto' : 'high'}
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
        {isClip ? (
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
              {isFlamingo
                ? 'What is the bird doing?'
                : 'What can you see in this image?'}
            </div>
            <div className="rn-highlight">
              <small>Answer</small>
              {isFlamingo
                ? 'Standing in shallow water.'
                : 'A lake surrounded by mountains.'}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ArchitectureDiagram({
  paper, active,
}: {
  paper: (typeof papers)[number];
  active: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);

  function show() {
    const modal = dialog.current;
    if (!modal || modal.open) return;
    setZoom(1);
    modal.showModal();
    viewport.current?.scrollTo(0, 0);
  }

  function resize(value: number) {
    const box = viewport.current;
    if (!box) return;
    const x = (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth;
    const y = (box.scrollTop + box.clientHeight / 2) / box.scrollHeight;
    setZoom(value);
    requestAnimationFrame(() => {
      box.scrollLeft = x * box.scrollWidth - box.clientWidth / 2;
      box.scrollTop = y * box.scrollHeight - box.clientHeight / 2;
    });
  }

  return (
    <>
      <button
        type="button"
        className="rn-preview"
        aria-haspopup="dialog"
        aria-label={`Enlarge ${paper.name} architecture diagram`}
        disabled={!active}
        onClick={show}
      >
        <img
          src={paper.architectureImage}
          alt={paper.architectureAlt}
          width={1400}
          height={700}
          loading="lazy"
          decoding="async"
        />
        <span><Maximize2 size={16} aria-hidden="true" /> Enlarge diagram</span>
      </button>

      <dialog ref={dialog} className="rn-viewer"
        aria-label={`${paper.name} architecture diagram`}
        onClick={event => {
          if (event.target === viewport.current || event.target === dialog.current)
            dialog.current?.close();
        }}
      >
        <div className="rn-tools">
          <strong>{paper.name}</strong>
          <button type="button" aria-label="Zoom out" disabled={zoom <= 1}
            onClick={() => resize(zoom - 0.5)}><Minus size={18} /></button>
          <button type="button" aria-label="Reset zoom" title="Reset zoom"
            onClick={() => resize(1)}><output>{zoom * 100}%</output></button>
          <button type="button" aria-label="Zoom in" disabled={zoom >= 5}
            onClick={() => resize(zoom + 0.5)}><Plus size={18} /></button>
          <button type="button" aria-label="Close diagram"
            onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        <div className="rn-canvas" ref={viewport} tabIndex={0}
          role="region" aria-label="Scrollable diagram">
          <img
            src={paper.architectureImage}
            alt={paper.architectureAlt}
            loading="lazy"
            style={{ width: `min(${zoom * 100}cqw, ${zoom * 198}cqh)` }}
          />
        </div>
      </dialog>
    </>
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

        {papers.map((paper) => {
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
                    {paper.questionNo}
                    {'　/　'}
                    {paper.topic}
                  </small>

                  <h3>{paper.name}</h3>

                  {/* Official original paper title */}

                  <p className="rn-paper-title">
                    {paper.paperTitle}
                  </p>

                  <p className="rn-author">
                    {paper.author}
                  </p>

                  <p>{paper.question}</p>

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

                <Example paperName={paper.name} />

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

                  {/* Architecture image */}

                  <section
                    className="rn-architecture"
                    aria-label={`${paper.name} model architecture`}
                  >
                    <h4>Model Architecture</h4>

                    <p>
                      {`A visual overview of how ${paper.name} processes and connects visual and textual information.`}
                    </p>

                    <ArchitectureDiagram paper={paper} active={active} />
                  </section>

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

const styles = `.rn{color:#161939;background:radial-gradient(ellipse at 86% 0%,#ecebff,transparent 36%),linear-gradient(#fafbff,#fff 40%);overflow:clip;}.rn-wrap{width:min(1040px,90%);margin:auto;padding:118px 0 58px;}.rn-hero,.rn-grid{display:grid;grid-template-columns:44% 56%;align-items:center;}.rn-hero{position:relative;padding:0 2% 54px;}.rn small{display:block;color:#5441cc;text-transform:uppercase;letter-spacing:.15em;font-size:11px;font-weight:600;line-height:1.6;}.rn-hero small{display:flex;align-items:center;gap:14px;letter-spacing:.21em;}.rn-hero small::before{content:'';height:2px;width:36px;background:#6553ed;}.rn h1,.rn h2,.rn h3{letter-spacing:-.043em;font-weight:650;line-height:1.15;}.rn h1{font-size:clamp(42px,5.3vw,64px);margin:18px 0 14px;}.rn h1 span{color:#583bea;}.rn p{color:#525972;line-height:1.65;font-size:15px;margin:0;}.rn-hero p{max-width:355px;font-size:17px;}.rn-art{width:100%;max-width:490px;justify-self:end;color:#6053be;}.rn-waves{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:100vw;height:95px;pointer-events:none;}.rn h2{font-size:clamp(26px,3vw,34px);margin:25px 0;}.rn article{border:1px solid #dcd7ff;border-radius:26px;background:linear-gradient(115deg,#fcfbff,#f7f6ff);padding:clamp(22px,3.2vw,38px);margin-bottom:24px;box-shadow:0 8px 26px #4641ab08;}.rn-info{padding-right:24px;min-width:0;}.rn h3{font-size:clamp(30px,3.5vw,39px);margin:14px 0 3px;}.rn .rn-paper-title{font-size:13px;font-weight:500;line-height:1.55;color:#51449f;margin:7px 0 8px;max-width:440px;overflow-wrap:anywhere;}.rn .rn-author{color:#656b82;font-size:14px;margin-bottom:12px;}.rn-actions{display:flex;align-items:center;flex-wrap:wrap;gap:20px;margin-top:22px;}.rn button,.rn a{cursor:pointer;min-height:44px;color:#4338b9;transition:box-shadow .25s,background .25s,border-color .25s;}.rn button{background:white;border:1px solid #beb6fa;border-radius:12px;font-weight:550;padding:10px 15px;}.rn-actions>*{display:inline-flex;align-items:center;gap:7px;font-size:14px;}.rn-actions a{text-decoration:underline;text-underline-offset:4px;}.rn button:hover{border-color:#7162e9;box-shadow:0 4px 14px #5148b717;}.rn button:focus-visible,.rn a:focus-visible{outline:2px solid #5747cb;outline-offset:3px;}.rn-demo{display:grid;grid-template-columns:39% 13% 48%;align-items:center;min-width:0;}.rn-demo img{display:block;width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;object-position:center;border-radius:20px;background:transparent;filter:none;box-shadow:none;}.rn-demo>svg{width:100%;height:100%;max-height:172px;}.rn-options{display:grid;gap:20px;position:relative;min-width:0;}.rn-options>div{background:#fff;border:1px solid #d4cbff;border-radius:14px;padding:13px;text-align:left;line-height:1.45;color:#242342;font-size:14px;}.rn-options .rn-match{display:flex;gap:4px;align-items:center;justify-content:space-between;}.rn-match svg{flex-shrink:0;}.rn-options .rn-highlight{font-weight:550;background:#eae7ff;border-color:#9384fc;color:#4033b0;}.rn-result{position:absolute;top:calc(100% + 6px);left:3px;color:#5d5a82;font-size:12px;}.rn-panel{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .36s ease,opacity .28s;}.rn-panel[aria-hidden=false]{grid-template-rows:1fr;opacity:1;}.rn-panel>div{min-height:0;overflow:hidden;}.rn-notes{margin-top:28px;border-top:1px solid #dedbf7;padding-top:24px;display:grid;grid-template-columns:1fr 1fr;gap:22px 40px;}.rn h4{font-size:15px;font-weight:600;margin:0 0 6px;color:#4338b9;}.rn-notes p{font-size:14px;line-height:1.75;}.rn .rn-caption{font-size:12px;text-align:center;color:#646982;}.rn-architecture{margin-top:30px;padding-top:24px;border-top:1px solid #dedbf7;text-align:center;}.rn-architecture h4{margin:0 0 7px;color:#4338b9;font-size:17px;font-weight:650;}.rn-architecture p{max-width:650px;margin:0 auto 18px;font-size:13px;line-height:1.65;}.rn-architecture img{display:block;width:100%;max-width:920px;height:auto;margin:0 auto;object-fit:contain;border:1px solid #e1dcff;border-radius:18px;background:#fff;box-shadow:0 8px 24px #4641ab0c;}@media(max-width:850px){.rn-grid{grid-template-columns:1fr;gap:26px;}.rn-info{padding-right:0;}.rn-demo{width:min(100%,480px);margin:0 auto 13px;}.rn-hero p{font-size:15px;}}@media(max-width:650px){.rn-wrap{padding:94px 0 38px;}.rn-hero,.rn-notes{grid-template-columns:1fr;}.rn-hero{padding-bottom:30px;}.rn-art{justify-self:center;max-width:310px;margin-top:6px;}.rn-waves{height:56px;}.rn small{font-size:10px;letter-spacing:.1em;}.rn article{border-radius:20px;padding:20px 16px;}.rn-architecture{margin-top:24px;padding-top:20px;}.rn-architecture img{border-radius:12px;}.rn-grid{grid-template-columns:minmax(0,1fr);row-gap:0;}.rn-info{display:contents;}.rn-grid>.rn-demo{order:1;width:min(100%,480px);margin:20px auto 0;grid-template-columns:39% 9% 52%;}.rn-demo img{border-radius:13px;filter:none;box-shadow:none;}.rn-options{gap:10px;}.rn-options>div{font-size:12px;padding:9px;}.rn-result{position:static;margin:-5px 0 0 3px;font-size:11px;line-height:1.4;}.rn-grid .rn-actions{order:2;display:flex;align-items:center;justify-content:flex-start;flex-wrap:wrap;gap:14px 10px;margin-top:20px;margin-bottom:0;}.rn-actions>*{font-size:13px;}.rn-actions button{padding:10px;}.rn .rn-paper-title{font-size:12px;line-height:1.6;max-width:100%;margin:7px 0 8px;}}@media(prefers-reduced-motion:no-preference){.rn-hero{animation:rnEnter .55s ease-out backwards;}.rn-hero h1{animation:rnEnter .55s .14s backwards;}.rn-hero p{animation:rnEnter .55s .24s backwards;}.rn-waves{animation:rnFlow 15s ease-in-out infinite alternate;}@keyframes rnFlow{to{transform:translate(-49%,4px);}}.rn article.rn-watch:not(.rn-visible):not(:focus-within) .rn-grid{opacity:0;}.rn article.rn-visible .rn-info,.rn article.rn-visible .rn-demo img{animation:rnEnter .6s ease-out backwards;}.rn-visible .rn-demo>svg path{stroke-dasharray:1;animation:rnDraw .85s .25s ease-out backwards;}.rn-visible .rn-options>div{animation:rnEnter .42s .48s ease-out backwards;}.rn-visible .rn-options>div:nth-child(2){animation-delay:.7s;}.rn-visible .rn-match svg,.rn-visible .rn-result{animation:rnEnter .32s .92s ease-out backwards;}.rn-panel[aria-hidden=false] .rn-notes>div{animation:rnEnter .36s .08s backwards;}.rn-panel[aria-hidden=false] .rn-notes>div:nth-child(even){animation-delay:.14s;}.rn-demo img,.rn-actions svg{transition:transform .35s ease;}.rn-demo img:hover{transform:none;}.rn-actions a:hover svg{transform:translate(2px,-2px);}.rn-line{stroke-dasharray:1;animation:rnDraw 1.4s ease-out backwards;}@keyframes rnEnter{from{transform:translateY(10px);opacity:0;}}@keyframes rnDraw{from{stroke-dashoffset:1;}}}@media(max-width:650px) and (prefers-reduced-motion:no-preference){.rn article.rn-visible .rn-info>small,.rn article.rn-visible .rn-info>h3,.rn article.rn-visible .rn-info>p{animation:rnEnter .55s ease-out backwards;}.rn article.rn-visible .rn-actions{animation:rnEnter .5s .25s ease-out backwards;}}@media(prefers-reduced-motion:reduce){.rn *,.rn *::before,.rn *::after{animation:none!important;transition:none!important;}}
.rn .rn-preview {
  display:block; width:100%; max-width:920px; margin:auto;
  padding:0; border:0; background:none; cursor:zoom-in;
}
.rn .rn-preview:hover { box-shadow:none; }
.rn-preview span {
  display:inline-flex; align-items:center; gap:7px; padding:12px 0 2px;
  font-size:13px; font-weight:500;
}
.rn-preview:hover img { border-color:#a59ce8; }
.rn-viewer {
  position:fixed; inset:0; margin:0; padding:0; border:0;
  width:100%; max-width:none; height:100vh; height:100dvh;
  max-height:none; background:#f7f7ffed; color:#191c40;
}
.rn-viewer[open] { display:flex; flex-direction:column; }
.rn-viewer::backdrop { background:#15133466; backdrop-filter:blur(8px); }
.rn-tools {
  display:flex; align-items:center; gap:6px; flex:none;
  padding: max(10px,env(safe-area-inset-top)) 12px 10px;
  background:white; border-bottom:1px solid #e4e0fa;
}
.rn-tools strong { margin-right:auto; font-size:16px; }
.rn .rn-tools button {
  display:grid; place-items:center; min-width:44px;
  padding:0 6px; font-size:13px; font-variant-numeric:tabular-nums;
}
.rn-tools button:disabled { opacity:.45; cursor:default; }
.rn .rn-tools button:focus-visible { outline-offset:0; }
html:has(.rn-viewer[open]) { overflow:hidden; }
.rn-canvas { container-type:size; display:flex; flex:1; min-height:0; overflow:auto; overscroll-behavior:contain; }
.rn .rn-canvas img {
  display:block; object-fit:contain; max-width:none; max-height:none;
  background:transparent; margin:auto; flex:none; height:auto; border:none; border-radius:0; box-shadow:none;
}
@media (max-width:380px) {
  .rn-tools { gap:3px; padding-inline:6px; }
  .rn-tools strong { font-size:13px; }
}
`;
