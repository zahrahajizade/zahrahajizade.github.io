'use client';

import { motion, useReducedMotion } from 'framer-motion';

import {
  Brain,
  Network,
  Eye,
  MessageSquareText,
  Layers3,
  Code2,
  Award,
  ArrowUpRight,
} from 'lucide-react';

const skills = [
  {
    title: 'Machine Learning',
    icon: Brain,
    lines: [
      'Scikit-learn · Classification · Regression',
      'Ensemble Learning',
    ],
  },
  {
    title: 'Deep Learning',
    icon: Network,
    lines: [
      'PyTorch · Transfer Learning',
      'CNNs · RNNs · GRU · LSTM',
    ],
  },
  {
    title: 'Computer Vision',
    icon: Eye,
    lines: [
      'OpenCV · Image Processing',
      'Object Detection · Image Classification',
    ],
  },
  {
    title: 'NLP & LLMs',
    icon: MessageSquareText,
    lines: [
      'Retrieval-Augmented Generation (RAG)',
      'FAISS · Sentence Transformers',
    ],
  },
  {
    title: 'Hugging Face Models',
    icon: Layers3,
    lines: [
      'Multilingual-E5-Base · BERT-fa-base-uncased',
      'NLLB-200-Distilled-600M',
    ],
  },
  {
    title: 'Programming & Tools',
    icon: Code2,
    lines: [
      'Python · Jupyter',
      'Git · GitHub',
    ],
  },
];

const certifications = [
  {
    title: 'Advanced Learning Algorithms',
    institution: 'Stanford University',
    date: 'Sep 2025',
    href: 'https://www.coursera.org/account/accomplishments/records/H8GOYSB4MKF1',
  },
  {
    title:
      'Supervised Machine Learning: Regression and Classification',
    institution: 'Stanford University',
    date: 'Jul 2025',
    href: 'https://www.coursera.org/account/accomplishments/records/KC873DNXCYHU',
  },
  {
    title:
      'Mathematics for Machine Learning: Linear Algebra',
    institution: 'Imperial College London',
    date: 'Sep 2025',
    href: 'https://www.coursera.org/account/accomplishments/records/74IW01RQ271Y',
  },
  {
    title: 'An Intuitive Introduction to Probability',
    institution: 'University of Zurich',
    date: 'Aug 2025',
    href: 'https://www.coursera.org/account/accomplishments/records/K2189Q89DQWX',
  },
];

/* Skills illustration */

function SkillsIllustration() {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      className="sk-art"
      viewBox="0 0 500 288"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="skLayer"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#f3f1ff" />
          <stop offset="100%" stopColor="#dcd6ff" />
        </linearGradient>

        <linearGradient
          id="skEdge"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>

        <linearGradient
          id="skCode"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#4338ca" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>

        <radialGradient id="skGlow">
          <stop
            offset="0%"
            stopColor="#ddd6fe"
            stopOpacity="0.6"
          />
          <stop
            offset="100%"
            stopColor="#ede9fe"
            stopOpacity="0"
          />
        </radialGradient>

        <filter
          id="skShadow"
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
        >
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <g transform="translate(20 2)">
        {/* Background glow */}

        <ellipse
          cx="230"
          cy="145"
          rx="220"
          ry="135"
          fill="url(#skGlow)"
        />

        {/* Orbital lines */}

        <ellipse
          cx="230"
          cy="145"
          rx="195"
          ry="72"
          stroke="#c4b5fd"
          strokeWidth="0.8"
          strokeDasharray="3 5"
          transform="rotate(-16 230 145)"
          opacity="0.8"
        />

        <ellipse
          cx="230"
          cy="145"
          rx="185"
          ry="68"
          stroke="#c7d2fe"
          strokeWidth="0.8"
          transform="rotate(18 230 145)"
          opacity="0.8"
        />

        {/* Shadow */}

        <ellipse
          cx="230"
          cy="245"
          rx="110"
          ry="13"
          fill="#a5b4fc"
          opacity="0.3"
          filter="url(#skShadow)"
        />

        {/* Bottom layer */}

        <motion.g
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 18 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.25,
            ease: 'easeOut',
          }}
        >
          <path
            d="M105 186
               L220 132
               Q230 127 240 132
               L355 186
               L355 197
               Q355 202 347 206
               L240 256
               Q230 261 220 256
               L113 206
               Q105 202 105 197 Z"
            fill="url(#skEdge)"
            stroke="#8b80ea"
            strokeWidth="1.2"
          />

          <path
            d="M113 179
               L220 129
               Q230 124 240 129
               L347 179
               Q363 187 347 195
               L240 245
               Q230 250 220 245
               L113 195
               Q97 187 113 179 Z"
            fill="url(#skLayer)"
            stroke="#8174e9"
            strokeWidth="1.5"
          />

          <path
            d="M118 187 L230 135
               L342 187 L230 239 Z"
            stroke="#b8aff9"
            strokeWidth="0.9"
          />

          {Array.from({ length: 7 }, (_, index) => (
            <path
              key={index}
              d={`M ${165 + index * 12} 184
                  l 30 14
                  h 18
                  l 20 9`}
              stroke="#9082ed"
              strokeWidth="1"
              opacity="0.7"
              strokeLinecap="round"
            />
          ))}
        </motion.g>

        {/* Middle layer */}

        <motion.g
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 24 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.85,
            delay: 0.45,
            ease: 'easeOut',
          }}
        >
          <path
            d="M105 133
               L220 79
               Q230 74 240 79
               L355 133
               L355 144
               Q355 149 347 153
               L240 203
               Q230 208 220 203
               L113 153
               Q105 149 105 144 Z"
            fill="url(#skEdge)"
            stroke="#8b80ea"
            strokeWidth="1.2"
          />

          <path
            d="M113 126
               L220 76
               Q230 71 240 76
               L347 126
               Q363 134 347 142
               L240 192
               Q230 197 220 192
               L113 142
               Q97 134 113 126 Z"
            fill="url(#skLayer)"
            stroke="#8174e9"
            strokeWidth="1.5"
          />

          <path
            d="M118 134 L230 82
               L342 134 L230 186 Z"
            stroke="#b8aff9"
            strokeWidth="0.9"
          />

          {/* Neural network */}

          {[170, 210, 250].map((x) =>
            [-16, 0, 16].map((a) =>
              [-16, 0, 16].map((b) => (
                <line
                  key={`${x}-${a}-${b}`}
                  x1={x}
                  y1={134 + a}
                  x2={x + 40}
                  y2={134 + b}
                  stroke="#8b80ea"
                  strokeWidth="0.8"
                  opacity="0.65"
                />
              ))
            )
          )}

          {[170, 210, 250, 290].map((x) =>
            [-16, 0, 16].map((y) => (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={134 + y}
                r="3.5"
                fill="#ffffff"
                stroke="#7868e5"
                strokeWidth="1.2"
              />
            ))
          )}
        </motion.g>

        {/* Top floating layer */}

        <motion.g
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 28 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.65,
            ease: 'easeOut',
          }}
        >
          <motion.g
            animate={
              reduceMotion
                ? {}
                : { y: [0, -6, 0] }
            }
            transition={{
              duration: 5,
              delay: 1.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M105 80
                 L220 26
                 Q230 21 240 26
                 L355 80
                 L355 91
                 Q355 96 347 100
                 L240 150
                 Q230 155 220 150
                 L113 100
                 Q105 96 105 91 Z"
              fill="url(#skEdge)"
              stroke="#8b80ea"
              strokeWidth="1.2"
            />

            <path
              d="M113 73
                 L220 23
                 Q230 18 240 23
                 L347 73
                 Q363 81 347 89
                 L240 139
                 Q230 144 220 139
                 L113 89
                 Q97 81 113 73 Z"
              fill="url(#skLayer)"
              stroke="#7566e8"
              strokeWidth="1.6"
            />

            <path
              d="M118 81 L230 29
                 L342 81 L230 133 Z"
              stroke="#aa9bf5"
              strokeWidth="1"
            />

            {/* Code symbol */}

            <motion.path
              d="M201 68 L173 81 L201 94
                 M259 68 L287 81 L259 94
                 M241 57 L219 105"
              stroke="url(#skCode)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={
                reduceMotion
                  ? false
                  : { pathLength: 0 }
              }
              animate={{ pathLength: 1 }}
              transition={{
                duration: 1,
                delay: 1.15,
                ease: 'easeInOut',
              }}
            />
          </motion.g>
        </motion.g>

        {/* Decorative stars */}

        {[
          { x: 65, y: 90, size: 7 },
          { x: 373, y: 48, size: 8 },
          { x: 402, y: 197, size: 6 },
          { x: 148, y: 239, size: 5 },
        ].map((star, index) => (
          <motion.g
            key={index}
            animate={
              reduceMotion
                ? {}
                : { opacity: [0.35, 1, 0.35] }
            }
            transition={{
              duration: 3,
              delay: index * 0.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <path
              d={`M ${star.x} ${star.y - star.size}
                  Q ${star.x + 1} ${star.y - 1}
                    ${star.x + star.size} ${star.y}
                  Q ${star.x + 1} ${star.y + 1}
                    ${star.x} ${star.y + star.size}
                  Q ${star.x - 1} ${star.y + 1}
                    ${star.x - star.size} ${star.y}
                  Q ${star.x - 1} ${star.y - 1}
                    ${star.x} ${star.y - star.size}`}
              fill="#8b5cf6"
            />
          </motion.g>
        ))}

        {/* Orbital dots */}

        {[
          [40, 176],
          [99, 164],
          [345, 177],
          [414, 72],
          [378, 220],
        ].map(([x, y], index) => (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={index % 2 === 0 ? 3 : 2}
            fill="#818cf8"
            opacity="0.8"
          />
        ))}
      </g>
    </svg>
  );
}

/* Main page */

export default function SkillsPage() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="sk" lang="en" dir="ltr">
      <div className="sk-wrap">

        {/* Page header */}

        <header className="sk-hero">

          <div className="sk-heading">
            <small>Technical Toolkit</small>

            <h1>
              Skills<span>.</span>
            </h1>
          </div>

          <SkillsIllustration />

          {/* Background waves */}

          <svg
            className="sk-waves"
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

        {/* Technical skills */}

        <section
          className="sk-grid"
          aria-label="Technical skills"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.article
                key={skill.title}
                className="sk-item"
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 14 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.6,
                  delay: (index % 2) * 0.12,
                  ease: 'easeOut',
                }}
              >
                <div className="sk-icon">
                  <Icon
                    size={21}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>

                <div className="sk-content">
                  <h2>{skill.title}</h2>

                  <div className="sk-lines">
                    {skill.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </section>

        {/* Selected certifications */}

        <section
          className="sk-certifications"
          aria-labelledby="sk-cert-title"
        >
          <motion.h2
            id="sk-cert-title"
            className="sk-cert-title"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 14 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.65,
              ease: 'easeOut',
            }}
          >
            Selected certifications<span>.</span>
          </motion.h2>

          <div className="sk-cert-list">

            {certifications.map(
              (certificate, index) => (
                <motion.article
                  key={certificate.title}
                  className="sk-cert-row"
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 12 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.06,
                    ease: 'easeOut',
                  }}
                >
                  {/* Certificate icon */}

                  <div className="sk-cert-icon">
                    <Award
                      size={23}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Certificate details */}

                  <div className="sk-cert-info">
                    <h3>{certificate.title}</h3>
                    <p>{certificate.institution}</p>
                  </div>

                  {/* Date */}

                  <span className="sk-date">
                    {certificate.date}
                  </span>

                  {/* Credential link */}

                  <a
                    className="sk-link"
                    href={certificate.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View credential for ${certificate.title}`}
                  >
                    View credential

                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </a>

                </motion.article>
              )
            )}

          </div>
        </section>

      </div>

      <style>{`

        /* Page background */

        .sk {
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

          overflow: clip;
        }

        /* Same container as Research */

        .sk-wrap {
          width: min(1040px, 90%);
          margin: auto;
          padding: 118px 0 58px;
        }

        /* Header */

        .sk-hero {
          position: relative;

          display: grid;
          grid-template-columns: 44% 56%;

          align-items: center;

          padding: 0 2% 54px;
        }

        /* Title alignment */

        .sk-heading {
          position: relative;
          z-index: 2;

          padding-bottom: 56.1px;
        }

        .sk-hero small {
          display: flex;
          align-items: center;
          gap: 14px;

          color: #5441cc;

          text-transform: uppercase;
          letter-spacing: .21em;

          font-size: 11px;
          font-weight: 600;
          line-height: 1.6;
        }

        .sk-hero small::before {
          content: '';

          width: 36px;
          height: 2px;

          flex-shrink: 0;

          background: #6553ed;
        }

        .sk-hero h1 {
          font-size: clamp(42px, 5.3vw, 64px);
          font-weight: 650;

          line-height: 1.15;
          letter-spacing: -.043em;

          margin: 18px 0 14px;

          color: #161939;
        }

        .sk-hero h1 span,
        .sk-cert-title span {
          color: #583bea;
        }

        /* Illustration */

        .sk-art {
          position: relative;

          width: 100%;
          max-width: 490px;

          height: auto;

          justify-self: end;

          overflow: visible;

          color: #6053be;
        }

        /* Waves */

        .sk-waves {
          position: absolute;

          bottom: 0;
          left: 50%;

          transform: translateX(-50%);

          width: 100vw;
          height: 95px;

          pointer-events: none;
        }

        /* Skills grid */

        .sk-grid {
          position: relative;

          display: grid;
          grid-template-columns:
            minmax(0, 1fr)
            minmax(0, 1fr);

          column-gap: 80px;

          margin-top: 20px;
        }

        /* Center divider */

        .sk-grid::before {
          content: '';

          position: absolute;

          top: 24px;
          bottom: 24px;
          left: 50%;

          width: 1px;

          background: #e7e5f7;

          pointer-events: none;
        }

        /* Skill items */

        .sk-item {
          display: grid;

          grid-template-columns:
            48px minmax(0, 1fr);

          align-items: start;
          gap: 18px;

          min-width: 0;
          min-height: 132px;

          padding: 26px 0;

          border-bottom: 1px solid #e9e9f5;
        }

        .sk-item:nth-last-child(-n+2) {
          border-bottom: none;
        }

        /* Skill icons */

        .sk-icon {
          width: 48px;
          height: 48px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 15px;

          color: #6250df;
          background: #f3f1ff;

          border: 1px solid #ebe8ff;

          transition:
            transform .3s ease,
            background .3s ease,
            color .3s ease;
        }

        .sk-item:hover .sk-icon {
          transform: translateY(-3px);

          background: #eae7ff;
          color: #4338ca;
        }

        /* Skill text */

        .sk-content {
          min-width: 0;
        }

        .sk-content h2 {
          margin: 0 0 8px;

          font-size: 17px;
          font-weight: 600;

          line-height: 1.4;
          letter-spacing: -.025em;

          color: #171d3b;

          transition: color .3s ease;
        }

        .sk-item:hover h2 {
          color: #5040ca;
        }

        .sk-lines {
          display: flex;
          flex-direction: column;

          gap: 2px;
        }

        .sk-lines p {
          margin: 0;

          font-size: 14px;
          font-weight: 400;

          line-height: 1.8;
          letter-spacing: -.005em;

          color: #596079;

          overflow-wrap: anywhere;
        }

        /* Certifications */

        .sk-certifications {
          margin-top: 56px;
        }

        .sk-cert-title {
          margin: 0 0 25px;

          font-size: clamp(23px, 2.5vw, 28px);
          font-weight: 600;

          line-height: 1.3;
          letter-spacing: -.035em;

          color: #161939;
        }

        .sk-cert-list {
          border-top: 1px solid #e6e5f4;
        }

        /* Certificate rows */

        .sk-cert-row {
          display: grid;

          grid-template-columns:
            44px
            minmax(0, 1fr)
            95px
            158px;

          align-items: center;

          column-gap: 24px;

          min-height: 100px;

          padding: 22px 0;

          border-bottom: 1px solid #e9e9f5;
        }

        .sk-cert-row:last-child {
          border-bottom: none;
        }

        /* Certificate icon */

        .sk-cert-icon {
          display: flex;

          align-items: center;
          justify-content: center;

          width: 44px;
          height: 44px;

          color: #7060e5;

          background: #f5f4ff;

          border-radius: 50%;

          transition:
            transform .3s ease,
            background .3s ease;
        }

        .sk-cert-row:hover .sk-cert-icon {
          background: #ebe8ff;
          transform: scale(1.05);
        }

        /* Certificate information */

        .sk-cert-info {
          min-width: 0;
        }

        .sk-cert-info h3 {
          margin: 0;

          font-size: 15px;
          font-weight: 550;

          line-height: 1.6;
          letter-spacing: -.015em;

          color: #17213d;

          transition: color .3s ease;
        }

        .sk-cert-row:hover h3 {
          color: #5040ca;
        }

        .sk-cert-info p {
          margin: 4px 0 0;

          font-size: 14px;
          font-weight: 400;

          line-height: 1.6;

          color: #697087;
        }

        /* Certificate date */

        .sk-date {
          font-size: 13px;
          font-weight: 400;

          color: #697087;

          text-align: center;
          white-space: nowrap;

          font-variant-numeric: tabular-nums;
        }

        /* Credential button */

        .sk-link {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 8px;

          width: 158px;
          max-width: 100%;
          min-height: 44px;

          padding: 10px 12px;

          border: 1px solid #d5d0fa;
          border-radius: 12px;

          background: #ffffff;

          color: #5141cc;

          font-size: 13px;
          font-weight: 500;

          text-decoration: none;
          white-space: nowrap;

          box-shadow:
            0 2px 5px rgba(79,70,229,.035);

          transition:
            transform .3s ease,
            background .3s ease,
            border-color .3s ease,
            box-shadow .3s ease;
        }

        .sk-link svg {
          color: #7866ed;

          transition: transform .3s ease;
        }

        .sk-link:hover {
          transform: translateY(-2px);

          background: #f5f3ff;

          border-color: #a99df5;

          box-shadow:
            0 5px 16px rgba(79,70,229,.09);
        }

        .sk-link:hover svg {
          transform: translate(2px, -2px);
        }

        .sk-link:focus-visible {
          outline: 2px solid #6553ed;
          outline-offset: 4px;
        }

        /* Tablet */

        @media (max-width: 1000px) {

          .sk-grid {
            column-gap: 48px;
          }

          .sk-item {
            grid-template-columns:
              44px minmax(0, 1fr);

            gap: 14px;
          }

          .sk-icon {
            width: 44px;
            height: 44px;
          }

          .sk-content h2 {
            font-size: 16px;
          }

          .sk-lines p {
            font-size: 13px;
          }

          .sk-cert-row {
            column-gap: 16px;
          }

        }

        @media (max-width: 850px) {

          .sk-heading {
            padding-bottom: 49.5px;
          }

          .sk-grid {
            grid-template-columns: 1fr;
          }

          .sk-grid::before {
            display: none;
          }

          .sk-item {
            min-height: auto;
            padding: 23px 0;
          }

          .sk-item:nth-last-child(2) {
            border-bottom: 1px solid #e9e9f5;
          }

          .sk-item:last-child {
            border-bottom: none;
          }

          .sk-lines p {
            font-size: 14px;
          }

          .sk-cert-row {
            grid-template-columns:
              40px
              minmax(0, 1fr)
              80px
              145px;

            column-gap: 14px;
          }

          .sk-link {
            width: 145px;
            font-size: 12px;
          }

        }

        /* Mobile */

        @media (max-width: 650px) {

          .sk-wrap {
            padding: 94px 0 38px;
          }

          .sk-hero {
            grid-template-columns: 1fr;

            padding-bottom: 30px;
          }

          .sk-heading {
            padding-bottom: 0;
          }

          .sk-hero small {
            font-size: 10px;
            letter-spacing: .1em;
          }

          .sk-art {
            justify-self: center;

            max-width: 310px;

            margin-top: 6px;
          }

          .sk-waves {
            height: 56px;
          }

          .sk-grid {
            margin-top: 12px;
          }

          .sk-item {
            grid-template-columns:
              42px minmax(0, 1fr);

            gap: 14px;

            padding: 21px 0;
          }

          .sk-icon {
            width: 42px;
            height: 42px;

            border-radius: 13px;
          }

          .sk-icon svg {
            width: 20px;
            height: 20px;
          }

          .sk-content h2 {
            font-size: 16px;

            margin-bottom: 6px;
          }

          .sk-lines p {
            font-size: 13px;

            line-height: 1.8;
          }

          .sk-certifications {
            margin-top: 36px;
          }

          .sk-cert-title {
            margin-bottom: 20px;
          }

          .sk-cert-row {
            grid-template-columns:
              38px minmax(0, 1fr) auto;

            grid-template-areas:
              "icon info info"
              ". date link";

            align-items: center;

            gap: 14px 12px;

            padding: 22px 0;
          }

          .sk-cert-icon {
            grid-area: icon;

            align-self: start;

            width: 38px;
            height: 38px;
          }

          .sk-cert-icon svg {
            width: 21px;
            height: 21px;
          }

          .sk-cert-info {
            grid-area: info;
          }

          .sk-cert-info h3 {
            font-size: 14px;
          }

          .sk-cert-info p {
            font-size: 13px;
          }

          .sk-date {
            grid-area: date;

            text-align: left;
            font-size: 12px;
          }

          .sk-link {
            grid-area: link;

            width: 142px;
            min-height: 42px;

            font-size: 12px;
          }

        }

        /* Small mobile screens */

        @media (max-width: 350px) {

          .sk-cert-row {
            grid-template-columns:
              36px minmax(0, 1fr);

            grid-template-areas:
              "icon info"
              ". date"
              ". link";
          }

          .sk-link {
            justify-self: start;
          }

        }

        /* Entrance animation */

        @keyframes skEnter {

          from {
            opacity: 0;
            transform: translateY(14px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }

        }

        @media (prefers-reduced-motion: no-preference) {

          .sk-hero {
            animation:
              skEnter .55s
              ease-out backwards;
          }

          .sk-hero h1 {
            animation:
              skEnter .55s
              .14s backwards;
          }

        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {

          .sk *,
          .sk *::before,
          .sk *::after {
            animation: none !important;
            transition: none !important;
          }

          .sk-link:hover,
          .sk-link:hover svg,
          .sk-item:hover .sk-icon,
          .sk-cert-row:hover .sk-cert-icon {
            transform: none;
          }

        }

      `}</style>
    </div>
  );
}
