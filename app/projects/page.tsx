import site from '@/lib/site';
import Rich from '@/components/rich';
import {
  Github,
  ArrowUpRight,
} from 'lucide-react';


/* Project information */

const ragtruth = {
  id: 'ragtruth-qwen-localization',
  category: 'Large Language Models · Mechanistic Interpretability',
  title: 'Tracing Hallucinations in Qwen with RAGTruth',
  date: 'January 2027',
  description: 'Fine-tuned Qwen2.5-1.5B-Instruct using LoRA to investigate four hallucination types in retrieval-augmented generation. Analyzed 28 transformer layers and 336 attention heads using direct logit attribution and controlled ablation experiments, identifying layers 23–25 as key candidates for further investigation.',
  technologies: ['PyTorch', 'Transformers', 'LoRA', 'Qwen2.5', 'RAGTruth'],
  github: 'https://github.com/zahrahajizade/ragtruth-qwen-localization',
  image: '',
  demo: '',
};

const projects = [
  ragtruth,
  ...site.projects.filter((project) =>
    String(project.id) !== ragtruth.id &&
    (project.github || '').replace(/(?:[.]git)?\/?$/i, '').toLowerCase() !== ragtruth.github
  ),
];

// Signed standardized direct logit contributions from results/discovery_map.csv.
const discoveryLayers = [
  { code: 'EC', scores: [-0.1138, 0.1779, 0.088, -0.0553, -0.1801, 0.2466, 0.0269, 0.0021, -0.2464, 0.0855, 0.0568, -0.2255, -0.0484, 0.1595, -0.0073, 0.0997, 0.1243, 0.1463, 0.0046, -0.1872, -0.0808, -0.2607, -0.3326, -0.3809, -0.1683, -0.1835, -0.1127, 0.0373] },
  { code: 'SC', scores: [-0.4313, 0.0497, 0.0335, 0.0831, -0.0539, -0.0987, -0.1529, 0.0335, -0.374, -0.0021, -0.0575, 0.0078, 0.0094, 0.0804, -0.1912, -0.1539, 0.1199, -0.0574, -0.1034, -0.3594, -0.1055, -0.1539, -0.481, -0.3112, -0.4244, 0.0175, -0.1555, 0.3305] },
  { code: 'EBI', scores: [-0.1007, 0.1105, 0.1437, 0.0323, -0.0063, 0.1777, 0.0116, -0.0889, -0.08, 0.0954, 0.1538, -0.0938, 0.1913, 0.2444, -0.119, 0.0831, 0.0944, 0.1506, 0.0539, 0.0291, 0.0644, -0.1557, -0.3962, -0.5536, -0.5001, -0.0775, -0.1722, -0.0014] },
  { code: 'SBI', scores: [-0.0565, 0.0839, 0.0548, -0.1268, -0.1049, -0.067, -0.0598, 0.0675, -0.0215, 0.1518, 0.1074, -0.0607, 0.2682, 0.1223, -0.1083, 0.0017, 0.0504, 0.1977, 0.0186, -0.068, 0.0648, 0.2086, -0.1919, -0.3623, -0.3838, 0.0705, -0.2643, -0.0708] },
];

function LayerMap() {
  return (
    <figure className="zp-layer-map">
      <figcaption>
        <strong>Layer contributions</strong>
        <span>Discovery · 652 token pairs</span>
      </figcaption>
      <svg viewBox="0 0 386 88" role="img"
        aria-label="Largest absolute discovery scores by error type. Evident conflict, layer 24. Subtle conflict, layer 23. Evident baseless information, layer 24. Subtle baseless information, layer 25.">
        {discoveryLayers.map(({ code, scores }, row) => {
          const peak = Math.max(...scores.map(Math.abs));
          return (
            <g key={code} transform={`translate(0 ${row * 17 + 2})`}>
              <text y="10" fontSize="10" fontWeight="600" fill="#454268">{code}</text>
              {scores.map((score, i) => {
                const selected = Math.abs(score) === peak;
                return (
                  <g key={i} transform={`translate(${33 + i * 12.6} 0)`}>
                    <title>{`${code} · Layer ${i + 1} · ${score}`}</title>
                    <rect width="11" height="13" rx="2" fill={score < 0 ? '#5842cf' : '#0a8e8b'}
                      fillOpacity={0.08 + 0.92 * Math.min(1, Math.abs(score) / 0.56)}
                      stroke={selected ? '#171a40' : 'none'} strokeWidth="1.25" />
                  </g>
                );
              })}
            </g>
          );
        })}
        {[1, 4, 8, 12, 16, 20, 24, 28].map(layer => (
          <text key={layer} textAnchor="middle" x={38.5 + (layer - 1) * 12.6}
            y="82" fontSize="9" fill="#56597c">{layer}</text>
        ))}
      </svg>
      <div className="zp-layer-key">
        <span>Negative</span><span>Positive</span><span>Selected layer</span>
      </div>
    </figure>
  );
}

/* Illustrative Python code */

const codeLines = [
  {
    text: 'import numpy as np',
    color: '#c4b5fd',
  },
  {
    text: 'import tensorflow as tf',
    color: '#c4b5fd',
  },
  {
    text: '',
    color: '#ffffff',
  },
  {
    text: '# Temperature forecasting',
    color: '#86efac',
  },
  {
    text: 'model = tf.keras.Sequential([',
    color: '#e0e7ff',
  },
  {
    text: '    tf.keras.layers.LSTM(64),',
    color: '#93c5fd',
  },
  {
    text: '    tf.keras.layers.Dense(2)',
    color: '#93c5fd',
  },
  {
    text: '])',
    color: '#e0e7ff',
  },
  {
    text: '',
    color: '#ffffff',
  },
  {
    text: "model.compile(optimizer='adam',",
    color: '#ddd6fe',
  },
  {
    text: "              loss='mse')",
    color: '#fcd9b6',
  },
  {
    text: 'model.fit(X_train, y_train)',
    color: '#e0e7ff',
  },
  {
    text: '',
    color: '#ffffff',
  },
  {
    text: '# Predict tomorrow',
    color: '#86efac',
  },
  {
    text: 'result = model.predict(X_test)',
    color: '#c4b5fd',
  },
];

/* Animated laptop illustration */

function LaptopIllustration() {
  return (
    <div
      className="zp-illustration"
      aria-hidden="true"
    >

      {/* Soft glow */}

      <div className="zp-glow" />

      {/* Decorative orbit */}

      <svg
        className="zp-orbit"
        viewBox="0 0 640 400"
        fill="none"
      >
        <ellipse
          cx="320"
          cy="210"
          rx="280"
          ry="112"
          transform="rotate(-12 320 210)"
          stroke="#a5b4fc"
          strokeWidth="1"
          strokeDasharray="3 7"
          opacity="0.65"
        />

        <ellipse
          cx="320"
          cy="210"
          rx="255"
          ry="105"
          transform="rotate(13 320 210)"
          stroke="#c4b5fd"
          strokeWidth="0.8"
          opacity="0.4"
        />

        {[
          [64, 148],
          [125, 64],
          [524, 66],
          [574, 220],
          [102, 310],
          [510, 338],
        ].map(([x, y], i) => (
          <g
            key={i}
            transform={`translate(${x} ${y})`}
          >
            <path
              className="zp-star"
              d="M0 -9
              Q0 0 7 0
              Q0 0 0 9
              Q0 0 -7 0
              Q0 0 0 -9Z"
              fill="#8b5cf6"
              style={{
                animationDelay:
                  `${1.2 + i * 0.3}s`,
              }}
            />
          </g>
        ))}

        <circle
          cx="93"
          cy="235"
          r="4"
          fill="#818cf8"
        />

        <circle
          cx="545"
          cy="129"
          r="3"
          fill="#a78bfa"
        />
      </svg>

      {/* Laptop shadow */}

      <div className="zp-laptop-shadow" />

      {/* 3D laptop */}

      <div className="zp-scene">

        <div className="zp-laptop">

          {/* Laptop base */}

          <div className="zp-base">

            <svg
              viewBox="0 0 440 280"
              className="zp-keyboard"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="zp-base-gradient"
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
                    offset="55%"
                    stopColor="#ede9fe"
                  />

                  <stop
                    offset="100%"
                    stopColor="#ddd6fe"
                  />
                </linearGradient>

                <linearGradient
                  id="zp-key-gradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stopColor="#fafaff"
                  />

                  <stop
                    offset="100%"
                    stopColor="#c7c9fa"
                  />
                </linearGradient>
              </defs>

              {/* Aluminum body */}

              <rect
                x="2"
                y="2"
                width="436"
                height="276"
                rx="15"
                fill="url(#zp-base-gradient)"
                stroke="#7264c8"
                strokeWidth="2"
              />

              {/* Engraved texture */}

              {Array.from(
                { length: 44 },
                (_, i) => (
                  <path
                    key={i}
                    d={`M12 ${10 + i * 6} H428`}
                    stroke="#a5b4fc"
                    strokeWidth="0.5"
                    opacity="0.22"
                  />
                )
              )}

              {/* Keyboard frame */}

              <rect
                x="31"
                y="21"
                width="378"
                height="150"
                rx="7"
                fill="#d9d8fa"
                stroke="#8b83d0"
                strokeWidth="1.3"
              />

              {/* Keyboard keys */}

              {Array.from(
                { length: 5 },
                (_, row) => (
                  <g key={row}>
                    {Array.from(
                      { length: 14 },
                      (_, col) => (
                        <g key={col}>
                          <rect
                            x={38 + col * 26}
                            y={28 + row * 24}
                            width="22"
                            height="19"
                            rx="3"
                            fill="url(#zp-key-gradient)"
                            stroke="#7568c3"
                            strokeWidth="0.9"
                          />

                          <path
                            d={`M${45 + col * 26}
                            ${36 + row * 24}
                            h6`}
                            stroke="#8880cb"
                            strokeWidth="0.9"
                            opacity="0.8"
                          />
                        </g>
                      )
                    )}
                  </g>
                )
              )}

              {/* Space bar */}

              <rect
                x="130"
                y="148"
                width="180"
                height="16"
                rx="3"
                fill="#f3f1ff"
                stroke="#7568c3"
              />

              {/* Bottom keys */}

              {[38, 68, 98, 314, 344, 374].map(
                (x) => (
                  <rect
                    key={x}
                    x={x}
                    y="148"
                    width="26"
                    height="16"
                    rx="3"
                    fill="#e9e7ff"
                    stroke="#7568c3"
                  />
                )
              )}

              {/* Trackpad */}

              <rect
                x="151"
                y="184"
                width="138"
                height="76"
                rx="6"
                fill="#f5f3ff"
                stroke="#9388d9"
                strokeWidth="1.4"
              />

              <rect
                x="155"
                y="188"
                width="130"
                height="68"
                rx="5"
                stroke="#ddd6fe"
              />

              {/* Speaker details */}

              {[15, 421].map((x) => (
                <g key={x}>
                  {Array.from(
                    { length: 24 },
                    (_, i) => (
                      <path
                        key={i}
                        d={`M${x} ${30 + i * 5} h5`}
                        stroke="#9185d2"
                        strokeWidth="1"
                      />
                    )
                  )}
                </g>
              ))}

              {/* Front edge */}

              <path
                d="M17 272 H423"
                stroke="#a5a1dc"
                strokeWidth="1.5"
              />

              <path
                d="M184 273
                Q190 278 200 278
                H240
                Q250 278 256 273"
                stroke="#7668c7"
                strokeWidth="1.2"
              />
            </svg>

          </div>

          {/* Animated laptop lid */}

          <div className="zp-lid">

            {/* Back of the screen */}

            <div className="zp-lid-back">
              <svg
                viewBox="0 0 440 280"
                fill="none"
              >
                <rect
                  x="2"
                  y="2"
                  width="436"
                  height="276"
                  rx="15"
                  fill="#ede9fe"
                  stroke="#8b83d0"
                  strokeWidth="2"
                />

                {Array.from(
                  { length: 35 },
                  (_, i) => (
                    <path
                      key={i}
                      d={`M15 ${12 + i * 7} H425`}
                      stroke="#a5b4fc"
                      strokeWidth="0.6"
                      opacity="0.25"
                    />
                  )
                )}

                <path
                  d="M197 128 L181 140
                  L197 152
                  M243 128 L259 140
                  L243 152
                  M228 117 L212 163"
                  stroke="#7467cb"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Screen front */}

            <div className="zp-screen">

              <svg
                viewBox="0 0 440 280"
                fill="none"
                className="zp-display"
              >
                <defs>
                  <linearGradient
                    id="zp-screen-gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      stopColor="#272450"
                    />

                    <stop
                      offset="100%"
                      stopColor="#171633"
                    />
                  </linearGradient>
                </defs>

                {/* Laptop bezel */}

                <rect
                  x="2"
                  y="2"
                  width="436"
                  height="276"
                  rx="15"
                  fill="#ede9fe"
                  stroke="#7161c6"
                  strokeWidth="2"
                />

                <rect
                  x="7"
                  y="7"
                  width="426"
                  height="266"
                  rx="12"
                  fill="#312e65"
                  stroke="#8178c7"
                  strokeWidth="1.5"
                />

                {/* Display */}

                <rect
                  x="13"
                  y="15"
                  width="414"
                  height="247"
                  rx="6"
                  fill="url(#zp-screen-gradient)"
                />

                {/* Camera */}

                <circle
                  cx="220"
                  cy="10"
                  r="2"
                  fill="#a5b4fc"
                />

                {/* Code editor */}

                <g className="zp-editor">

                  <rect
                    x="13"
                    y="15"
                    width="414"
                    height="24"
                    rx="5"
                    fill="#3c386d"
                  />

                  <circle
                    cx="26"
                    cy="27"
                    r="3"
                    fill="#c4b5fd"
                  />

                  <circle
                    cx="37"
                    cy="27"
                    r="3"
                    fill="#a5b4fc"
                  />

                  <circle
                    cx="48"
                    cy="27"
                    r="3"
                    fill="#818cf8"
                  />

                  <rect
                    x="65"
                    y="19"
                    width="123"
                    height="19"
                    rx="3"
                    fill="#28254c"
                  />

                  <text
                    x="76"
                    y="32"
                    fill="#e0e7ff"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    forecast.py
                  </text>

                  {/* Editor separator */}

                  <path
                    d="M47 44 V253"
                    stroke="#514b83"
                    strokeWidth="0.7"
                  />

                  {/* Animated Python code */}

                  {codeLines.map((line, index) => (
                    <g
                      key={index}
                      className="zp-code-line"
                      style={{
                        animationDelay:
                          `${1.15 + index * 0.095}s`,
                      }}
                    >
                      <text
                        x="38"
                        y={56 + index * 13.2}
                        textAnchor="end"
                        fontSize="9"
                        fontFamily="monospace"
                        fill="#8885b5"
                      >
                        {index + 1}
                      </text>

                      <text
                        x="57"
                        y={56 + index * 13.2}
                        fontSize="10.6"
                        fontFamily="monospace"
                        fill={line.color}
                        xmlSpace="preserve"
                      >
                        {line.text}
                      </text>
                    </g>
                  ))}

                  {/* Cursor */}

                  <rect
                    className="zp-cursor"
                    x="252"
                    y="232"
                    width="1.8"
                    height="11"
                    fill="#e0e7ff"
                  />

                  {/* Scrollbar */}

                  <rect
                    x="419"
                    y="48"
                    width="2.5"
                    height="65"
                    rx="1"
                    fill="#69629d"
                  />

                </g>

                {/* Bottom bezel */}

                <path
                  d="M165 268 H275"
                  stroke="#8b83d0"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Decorative waves */

function ProjectWaves() {
  return (
    <svg
      className="zp-waves"
      aria-hidden="true"
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="zp-wave-gradient">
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
          stroke="url(#zp-wave-gradient)"
          strokeOpacity="0.19"
          strokeWidth="0.7"
        />
      ))}
    </svg>
  );
}

/* Projects page */

export default function ProjectsPage() {
  return (
    <div
      className="zp"
      lang="en"
      dir="ltr"
    >
      <div className="zp-wrap">

        {/* Page header */}

        <header className="zp-hero">

          <div className="zp-intro">

            <small>
              Selected Work
            </small>

            <h1>
              Projects<span>.</span>
            </h1>

          </div>

          {/* Laptop illustration */}

          <div className="zp-art-slot">
            <LaptopIllustration />
          </div>

          {/* Animated waves */}

          <ProjectWaves />

        </header>

        {/* Projects list */}

        <section
          className="zp-projects"
          aria-label="Selected projects"
        >
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="zp-project"
              style={{
                animationDelay:
                  `${0.65 + index * 0.15}s`,
              }}
            >

              {/* Project details */}

              <div className="zp-content">

                <div className="zp-category">
                  {project.category}
                </div>

                <h2>
                  {project.title}
                </h2>

                <div className="zp-date">
                  {project.date}
                </div>

                <Rich text={project.description}/>
                {project === ragtruth && <LayerMap />}
                {project.image && <img loading="lazy" className="studio-img" src={project.image} alt={project.title}/>}
                {project.demo && <a className="studio-link" href={project.demo}>Live demo ↗</a>}
              </div>

              {/* Technologies and GitHub */}

              <div className="zp-actions">

                <ul
                  className="zp-technologies"
                  aria-label="Technologies used"
                >
                  {project.technologies.map(
                    (technology) => (
                      <li
                        key={technology}
                        className="zp-tag"
                      >
                        {technology}
                      </li>
                    )
                  )}
                </ul>

                {project.github && <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zp-github"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <Github
                    size={18}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  GitHub

                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="zp-arrow"
                  />
                </a>}

              </div>
            </article>
          ))}
        </section>

      </div>

      <style>{`
        .zp {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          color: #161939;

          background:
            radial-gradient(
              ellipse at 86% 0%,
              #eeedff,
              transparent 36%
            ),
            linear-gradient(
              #fafbff,
              #ffffff 40%
            );
        }

        /* Match the Research grid and its book illustration footprint. */
        .zp-wrap {
          width: min(1040px, 90%);
          margin: auto;
          padding: 118px 0 58px;
        }

        .zp-hero {
          position: relative;
          display: grid;
          grid-template-columns: 44% 56%;
          align-items: center;
          padding: 0 2% 54px;
        }

        .zp-intro {
          position: relative;
          z-index: 2;
        }

        /* Mirror the height and wrapping of the Research subtitle. */
        .zp-intro::after {
          content: 'Notes on how machines connect images and language.';
          display: block;
          visibility: hidden;
          user-select: none;
          pointer-events: none;
          max-width: 355px;
          font-size: 17px;
          line-height: 1.65;
        }

        .zp-art-slot {
          position: relative;
          justify-self: end;
          width: 100%;
          max-width: 490px;
          aspect-ratio: 500 / 288;
        }

        /* Header typography */

        .zp small {
          display: block;

          color: #5441cc;

          text-transform: uppercase;
          letter-spacing: 0.15em;

          font-size: 11px;
          font-weight: 600;
          line-height: 1.6;
        }

        .zp-intro small {
          display: flex;
          align-items: center;
          gap: 14px;

          letter-spacing: 0.21em;
        }

        .zp-intro small::before {
          content: '';

          width: 36px;
          height: 2px;

          flex-shrink: 0;

          background: #6553ed;
          border-radius: 999px;

          transform-origin: left center;
        }

        .zp h1 {
          font-size: clamp(42px, 5.3vw, 64px);
          font-weight: 650;

          line-height: 1.15;
          letter-spacing: -0.043em;

          color: #161939;

          margin: 18px 0 14px;
        }

        .zp h1 span {
          color: #583bea;
        }

        /* The laptop moves independently of the heading. */
        .zp-illustration {
          position: absolute;
          width: 83%;
          aspect-ratio: 1.6;
          top: 14%;
          right: 6%;
          pointer-events: none;
        }

        .zp-glow {
          position: absolute;

          width: 72%;
          height: 70%;

          left: 15%;
          top: 16%;

          border-radius: 50%;

          background:
            radial-gradient(
              ellipse,
              rgba(167, 139, 250, 0.15),
              transparent 70%
            );

          filter: blur(25px);
        }

        .zp-orbit {
          position: absolute;
          inset: 0;

          width: 100%;
          height: 100%;
        }

        .zp-laptop-shadow {
          position: absolute;

          width: 68%;
          height: 12%;

          left: 16%;
          bottom: 5%;

          background:
            rgba(99, 102, 241, 0.16);

          border-radius: 50%;
          filter: blur(15px);

          transform: rotate(7deg);
        }

        /* 3D laptop */

        .zp-scene {
          position: absolute;
          inset: 0;

          perspective: 1400px;
          perspective-origin: 50% 45%;
        }

        .zp-laptop {
          position: absolute;

          width: 65%;
          aspect-ratio: 440 / 280;

          left: 20%;
          top: 63%;

          transform-style: preserve-3d;
          transform-origin: 50% 0%;

          transform:
            rotateX(62deg)
            rotateZ(17deg);
        }

        .zp-base {
          position: absolute;
          inset: 0;

          overflow: hidden;

          border-radius: 5%;

          background: #e9e7ff;

          box-shadow:
            0 5px 0 #b5ade8,
            0 8px 0 #867aca;

          transform: translateZ(0);
        }

        .zp-keyboard {
          width: 100%;
          height: 100%;

          display: block;
        }

        /* Screen hinge */

        .zp-lid {
          position: absolute;

          width: 100%;
          height: 100%;

          left: 0;
          bottom: 100%;

          transform-origin: bottom center;
          transform-style: preserve-3d;

          transform:
            translateZ(3px)
            rotateX(-70deg);
        }

        .zp-screen,
        .zp-lid-back {
          position: absolute;
          inset: 0;

          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        .zp-screen {
          transform: translateZ(1px);
        }

        .zp-lid-back {
          transform: rotateY(180deg);
        }

        .zp-lid-back svg,
        .zp-display {
          display: block;

          width: 100%;
          height: 100%;
        }

        .zp-code-line {
          opacity: 1;
        }

        .zp-cursor {
          opacity: 0;
        }

        /* Background waves */

        .zp-waves {
          position: absolute;

          bottom: 0;
          left: 50%;

          width: 110vw;
          height: 95px;

          transform: translateX(-50%);

          pointer-events: none;
          z-index: -1;
        }

        /* Projects section */

        .zp-projects {
          margin-top: 12px;
        }

        .zp-project {
          position: relative;

          display: grid;

          grid-template-columns:
            minmax(0, 1fr) 300px;

          align-items: center;
          gap: 50px;

          padding: 32px 0;

          border-bottom:
            1px solid #e0e3f2;
        }

        .zp-project:last-child {
          border-bottom: none;
        }

        .zp-content {
          min-width: 0;
        }

        /* Category */

        .zp-category {
          color: #5441cc;

          font-size: 11px;
          font-weight: 600;

          letter-spacing: 0.18em;
          line-height: 1.6;

          text-transform: uppercase;

          margin-bottom: 12px;
        }

        /* Project title */

        .zp-project h2 {
          margin: 0;

          font-size: clamp(20px, 2vw, 24px);
          font-weight: 650;

          letter-spacing: -0.035em;
          line-height: 1.4;

          color: #161939;

          text-wrap: balance;
        }

        /* Date */

        .zp-date {
          margin-top: 8px;

          font-size: 13px;
          font-weight: 400;

          color: #71768c;
        }

        /* Description */

        .zp-project p {
          max-width: 650px;

          margin: 15px 0 0;

          font-size: 15px;
          font-weight: 400;

          line-height: 1.85;

          color: #525972;
        }

        .zp-layer-map {
          margin: 18px 0 0;
          padding: 14px 16px;
          max-width: 590px;
          border: 1px solid #e6e5f7;
          border-radius: 14px;
          background: #fafaff;
          color: #525972;
          font-size: 12px;
        }
        .zp-layer-map figcaption, .zp-layer-key {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px 12px;
          flex-wrap: wrap;
        }
        .zp-layer-map strong { color: #24254d; font-size: 14px; }
        .zp-layer-map svg { width: 100%; height: auto; display: block; margin: 12px 0 9px; }
        .zp-layer-key { justify-content: flex-start; font-size: 11px; }
        .zp-layer-key span::before {
          content: '';
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 2px;
          margin-right: 5px;
          background: #5842cf;
        }
        .zp-layer-key span:nth-child(2)::before { background: #0a8e8b; }
        .zp-layer-key span:last-child::before {
          background: transparent;
          box-shadow: inset 0 0 0 1.4px #171a40;
        }

        /* Technologies and repository */

        .zp-actions {
          display: flex;
          flex-direction: column;

          align-items: center;
          justify-content: center;

          gap: 22px;
        }

        .zp-technologies {
          display: flex;
          flex-wrap: wrap;

          align-items: center;
          justify-content: center;

          gap: 8px;

          margin: 0;
          padding: 0;

          list-style: none;
        }

        .zp-tag {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          padding: 5px 11px;

          border: 1px solid #e5e3fc;
          border-radius: 9px;

          background: #f3f2ff;
          color: #493ab7;

          font-size: 12px;
          font-weight: 500;
          line-height: 1.5;

          white-space: nowrap;

          transition:
            background-color 0.3s ease,
            border-color 0.3s ease;
        }

        .zp-tag:hover {
          background: #eeebff;
          border-color: #c7c4f6;
        }

        /* GitHub button */

        .zp-github {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 10px;

          min-width: 145px;
          min-height: 46px;

          padding: 11px 20px;

          border: 1px solid #c7c9f8;
          border-radius: 12px;

          color: #4338b9;
          background: white;

          font-size: 14px;
          font-weight: 550;

          text-decoration: none;

          box-shadow:
            0 3px 8px
            rgba(99, 102, 241, 0.04);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            border-color 0.3s ease;
        }

        .zp-github:hover {
          transform: translateY(-2px);

          border-color: #818cf8;

          box-shadow:
            0 8px 18px
            rgba(99, 102, 241, 0.13);
        }

        .zp-arrow {
          transition: transform 0.3s ease;
        }

        .zp-github:hover .zp-arrow {
          transform: translate(2px, -2px);
        }

        .zp-github:focus-visible {
          outline: 2px solid #6366f1;
          outline-offset: 4px;
        }

        /* Tablet and medium desktops */

        @media (max-width: 980px) {
          .zp-project {
            grid-template-columns:
              minmax(0, 1fr) 225px;

            gap: 30px;
          }

          .zp-project p {
            font-size: 14px;
          }

          .zp-tag {
            padding: 5px 10px;
            font-size: 11px;
          }
        }

        @media (max-width: 850px) {
          .zp-intro::after {
            font-size: 15px;
          }
        }

        @media (max-width: 650px) {
          .zp-wrap {
            padding: 94px 0 38px;
          }

          .zp-hero {
            grid-template-columns: 1fr;
            padding-bottom: 30px;
          }

          .zp-intro::after {
            display: none;
          }

          .zp small {
            font-size: 10px;
            letter-spacing: 0.1em;
          }

          .zp-art-slot {
            justify-self: center;
            max-width: 350px;
            aspect-ratio: 1.6;
            margin-top: 25px;
          }

          .zp-illustration {
            inset: 0;
            width: 100%;
          }

          .zp-waves {
            height: 56px;
          }
        }

        @media (max-width: 700px) {
          .zp-projects {
            margin-top: 8px;
          }

          .zp-project {
            grid-template-columns: 1fr;

            gap: 24px;

            padding: 26px 0;
          }

          .zp-category {
            font-size: 10px;

            letter-spacing: 0.15em;
            margin-bottom: 10px;
          }

          .zp-project h2 {
            font-size: 20px;
            line-height: 1.4;
          }

          .zp-project p {
            font-size: 14px;
            line-height: 1.8;

            margin-top: 12px;
          }

          .zp-date {
            font-size: 12px;
          }

          .zp-actions {
            align-items: flex-start;
            gap: 17px;
          }

          .zp-technologies {
            justify-content: flex-start;
          }

          .zp-tag {
            font-size: 11px;
            padding: 5px 11px;
          }

          .zp-github {
            min-height: 44px;
            min-width: 140px;

            font-size: 13px;
          }
        }

        /* Animations */

        @media (prefers-reduced-motion: no-preference) {

          .zp-intro small::before {
            animation:
              zpDrawLine 0.55s
              ease-out backwards;
          }

          .zp-intro small {
            animation:
              zpEnter 0.55s
              ease-out 0.1s backwards;
          }

          .zp-intro h1 {
            animation:
              zpEnter 0.55s
              ease-out 0.24s backwards;
          }

          .zp-illustration {
            animation:
              zpFade 0.7s
              ease-out 0.15s backwards;
          }

          /* Opening laptop */

          .zp-lid {
            animation:
              zpOpenLaptop 1.2s
              cubic-bezier(0.22, 1, 0.36, 1)
              0.25s backwards;
          }

          @keyframes zpOpenLaptop {
            0% {
              transform:
                translateZ(3px)
                rotateX(-180deg);
            }

            82% {
              transform:
                translateZ(3px)
                rotateX(-67deg);
            }

            100% {
              transform:
                translateZ(3px)
                rotateX(-70deg);
            }
          }

          /* Screen lighting */

          .zp-editor {
            animation:
              zpFade 0.45s
              ease-out 0.95s backwards;
          }

          /* Animated code */

          .zp-code-line {
            animation-name: zpTypeCode;

            animation-duration: 0.22s;
            animation-timing-function: ease-out;
            animation-fill-mode: backwards;
          }

          @keyframes zpTypeCode {
            from {
              opacity: 0;
              transform: translateY(3px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          /* Cursor */

          .zp-cursor {
            animation:
              zpCursorBlink 1s
              step-end 2.65s infinite;
          }

          @keyframes zpCursorBlink {
            0%, 49% {
              opacity: 1;
            }

            50%, 100% {
              opacity: 0;
            }
          }

          /* Decorative stars */

          .zp-star {
            animation-name: zpTwinkle;

            animation-duration: 4s;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;

            transform-origin: center;
            transform-box: fill-box;
          }

          @keyframes zpTwinkle {
            0%, 100% {
              opacity: 0.35;
              transform: scale(0.8);
            }

            50% {
              opacity: 0.9;
              transform: scale(1.05);
            }
          }

          /* Project entrance */

          .zp-project {
            animation-name: zpEnter;

            animation-duration: 0.75s;

            animation-timing-function:
              cubic-bezier(0.22, 1, 0.36, 1);

            animation-fill-mode: backwards;
          }

          /* Wave movement */

          .zp-waves {
            animation:
              zpWaveFlow 18s
              ease-in-out infinite alternate;
          }

          @keyframes zpWaveFlow {
            from {
              transform: translate(-52%, 0);
            }

            to {
              transform: translate(-48%, 4px);
            }
          }

          @keyframes zpEnter {
            from {
              opacity: 0;
              transform: translateY(12px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes zpFade {
            from {
              opacity: 0;
            }

            to {
              opacity: 1;
            }
          }

          @keyframes zpDrawLine {
            from {
              opacity: 0;
              transform: scaleX(0);
            }

            to {
              opacity: 1;
              transform: scaleX(1);
            }
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .zp *,
          .zp *::before,
          .zp *::after {
            animation: none !important;
            transition: none !important;
          }

          .zp-cursor {
            display: none;
          }

          .zp-github:hover,
          .zp-github:hover .zp-arrow {
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
