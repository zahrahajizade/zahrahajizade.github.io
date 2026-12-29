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
    items: [
      'Scikit-learn',
      'Classification',
      'Regression',
      'Ensemble Learning',
    ],
  },
  {
    title: 'Deep Learning',
    icon: Network,
    items: [
      'PyTorch',
      'Transfer Learning',
      'CNNs',
      'RNNs',
      'GRU',
      'LSTM',
    ],
  },
  {
    title: 'Computer Vision',
    icon: Eye,
    items: [
      'OpenCV',
      'Image Processing',
      'Object Detection',
      'Image Classification',
    ],
  },
  {
    title: 'NLP & LLMs',
    icon: MessageSquareText,
    items: [
      'Retrieval-Augmented Generation (RAG)',
      'FAISS',
      'Sentence Transformers',
    ],
  },
  {
    title: 'Hugging Face Models',
    icon: Layers3,
    items: [
      'Multilingual-E5-Base',
      'BERT-fa-base-uncased',
      'NLLB-200-Distilled-600M',
    ],
  },
  {
    title: 'Programming & Tools',
    icon: Code2,
    items: [
      'Python',
      'Git',
      'GitHub',
      'Jupyter',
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
    title:
      'An Intuitive Introduction to Probability',
    institution: 'University of Zurich',
    date: 'Aug 2025',
    href: 'https://www.coursera.org/account/accomplishments/records/K2189Q89DQWX',
  },
];

/* Skills illustration */

function SkillsIllustration() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[440px]"
    >
      <div
        className="absolute inset-[15%]
        rounded-full bg-violet-200/30 blur-3xl"
      />

      <svg
        viewBox="0 0 460 280"
        fill="none"
        className="relative h-auto w-full overflow-visible"
      >
        <defs>
          <linearGradient
            id="skillsLayer"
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
            id="skillsEdge"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#c4b5fd" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>

          <linearGradient
            id="skillsCode"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#4338ca" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>

          <filter
            id="skillsShadow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>

        {/* Background orbital lines */}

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

        {/* Ground shadow */}

        <ellipse
          cx="230"
          cy="245"
          rx="110"
          ry="13"
          fill="#a5b4fc"
          opacity="0.3"
          filter="url(#skillsShadow)"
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
            fill="url(#skillsEdge)"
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
            fill="url(#skillsLayer)"
            stroke="#8174e9"
            strokeWidth="1.5"
          />

          <path
            d="M118 187 L230 135
               L342 187 L230 239 Z"
            stroke="#b8aff9"
            strokeWidth="0.9"
          />

          {/* Circuit lines */}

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
            fill="url(#skillsEdge)"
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
            fill="url(#skillsLayer)"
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
              fill="url(#skillsEdge)"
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
              fill="url(#skillsLayer)"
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
              stroke="url(#skillsCode)"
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
                : {
                    opacity: [0.35, 1, 0.35],
                  }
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

        {/* Small orbital dots */}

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
      </svg>
    </div>
  );
}

/* Decorative waves */

function SkillsWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute
      inset-x-0 bottom-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
        fill="none"
        className="skills-waves
        h-[60px] w-[110%]
        -ml-[5%] md:h-[90px]"
      >
        <defs>
          <linearGradient id="skillsWaveGradient">
            <stop offset="0%" stopColor="#a5b4fc" />
            <stop offset="50%" stopColor="#c4b5fd" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
        </defs>

        {Array.from({ length: 32 }, (_, index) => (
          <path
            key={index}
            d={`M -100 ${20 + index * 2.5}
                C 180 ${10 + index * 4},
                  270 ${155 - index * 2},
                  540 ${86 - index}
                S 840 ${10 + index * 3},
                  1050 ${70 + index}
                S 1350 ${135 - index * 3},
                  1540 ${5 + index * 2}`}
            stroke="url(#skillsWaveGradient)"
            strokeWidth="0.8"
            opacity="0.19"
          />
        ))}
      </svg>
    </div>
  );
}

/* Main page */

export default function SkillsPage() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      lang="en"
      dir="ltr"
      className="skills-page min-h-screen
      overflow-hidden bg-white text-[#17213d]"
    >
      {/* Header */}

      <section
        className="relative isolate overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse at 82% 35%, #f2f0ff 0%, transparent 48%), linear-gradient(160deg, #fafbff 0%, #ffffff 78%)',
        }}
      >
        <div
          className="relative z-10 mx-auto
          w-full max-w-[1200px]
          px-6 pb-12 pt-[120px]
          sm:px-12
          md:pb-14 md:pt-[112px]
          lg:px-16"
        >
          <div
            className="grid items-center
            gap-5 md:min-h-[220px]
            md:grid-cols-[0.85fr_1.15fr]
            md:gap-8"
          >
            {/* Page title */}

            <div className="relative z-10">
              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: -12 }
                }
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.15,
                  ease: 'easeOut',
                }}
                className="mb-4 flex
                items-center gap-3"
              >
                <motion.span
                  aria-hidden="true"
                  initial={
                    reduceMotion
                      ? false
                      : { scaleX: 0 }
                  }
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.2,
                  }}
                  className="h-[2px] w-9
                  origin-left rounded-full
                  bg-indigo-500"
                />

                <span
                  className="text-[10px]
                  font-semibold uppercase
                  tracking-[0.2em]
                  text-indigo-600
                  sm:text-[11px]"
                >
                  Technical Toolkit
                </span>
              </motion.div>

              <motion.h1
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 14 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.3,
                  ease: 'easeOut',
                }}
                className="text-[42px]
                font-bold leading-[1.1]
                tracking-[-0.045em]
                text-[#151a38]
                sm:text-[48px]
                lg:text-[54px]"
              >
                Skills
                <span className="text-indigo-600">
                  .
                </span>
              </motion.h1>
            </div>

            {/* Illustration */}

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.96 }
              }
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.8,
                delay: 0.15,
              }}
              className="relative mx-auto
              w-full max-w-[290px]
              sm:max-w-[350px]
              md:max-w-[390px]
              lg:max-w-[440px]"
            >
              <SkillsIllustration />
            </motion.div>
          </div>
        </div>

        <SkillsWaves />
      </section>

      {/* Technical skills */}

      <section
        aria-label="Technical skills"
        className="mx-auto w-full
        max-w-[1200px]
        px-6 pb-8 pt-5
        sm:px-12
        md:pb-12 md:pt-8
        lg:px-16"
      >
        <div
          className="relative grid
          grid-cols-1 md:grid-cols-2
          md:gap-x-16 lg:gap-x-24"
        >
          {/* Vertical separator */}

          <div
            aria-hidden="true"
            className="absolute bottom-5
            left-1/2 top-5 hidden
            w-px -translate-x-1/2
            bg-gradient-to-b
            from-transparent
            via-indigo-200
            to-transparent md:block"
          />

          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.article
                key={skill.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 16 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.6,
                  delay: (index % 2) * 0.12 + 0.1,
                  ease: 'easeOut',
                }}
                className={`group relative
                flex min-w-0 items-start
                gap-4 py-6
                md:py-7
                ${
                  index < skills.length - 1
                    ? 'border-b border-indigo-100/80'
                    : ''
                }
                ${
                  index === skills.length - 2
                    ? 'md:border-b-0'
                    : ''
                }`}
              >
                {/* Skill icon */}

                <div
                  className="flex h-11 w-11
                  shrink-0 items-center
                  justify-center
                  rounded-2xl
                  border border-indigo-100/60
                  bg-[#f2f0ff]
                  text-indigo-600
                  transition-all duration-300
                  group-hover:bg-indigo-100
                  group-hover:text-indigo-700
                  motion-safe:group-hover:-translate-y-1
                  sm:h-12 sm:w-12"
                >
                  <Icon
                    size={22}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>

                {/* Skill details */}

                <div className="min-w-0 flex-1">
                  <h2
                    className="mb-2
                    text-[16px] font-semibold
                    leading-snug
                    tracking-[-0.025em]
                    text-[#17213d]
                    transition-colors duration-300
                    group-hover:text-indigo-700
                    sm:text-[18px]"
                  >
                    {skill.title}
                  </h2>

                  <ul
                    className="flex flex-wrap
                    items-center gap-y-1
                    text-[13px]
                    leading-[1.8]
                    text-slate-600
                    sm:text-[14px]"
                  >
                    {skill.items.map(
                      (item, itemIndex) => (
                        <li
                          key={item}
                          className="inline-flex
                          max-w-full items-center"
                        >
                          {itemIndex > 0 && (
                            <span
                              aria-hidden="true"
                              className="mx-2
                              text-indigo-400"
                            >
                              ·
                            </span>
                          )}

                          <span className="break-words">
                            {item}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Certifications */}

      <section
        aria-labelledby="certifications-title"
        className="mx-auto w-full
        max-w-[1200px]
        px-6 pb-14 pt-2
        sm:px-12
        md:pb-20 md:pt-5
        lg:px-16"
      >
        <motion.div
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
          className="mb-6"
        >
          <h2
            id="certifications-title"
            className="text-[24px]
            font-semibold
            tracking-[-0.035em]
            text-[#151a38]
            sm:text-[28px]"
          >
            Selected certifications
            <span className="text-indigo-600">
              .
            </span>
          </h2>
        </motion.div>

        <div className="border-t border-indigo-100">
          {certifications.map(
            (certificate, index) => (
              <motion.article
                key={certificate.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 15 }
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
                  delay: index * 0.07,
                  ease: 'easeOut',
                }}
                className="group relative
                border-b border-indigo-100/80
                py-5 last:border-b-0
                md:py-6"
              >
                <div
                  className="grid grid-cols-1
                  items-center gap-4
                  md:grid-cols-[1fr_auto_auto]
                  md:gap-8 lg:gap-12"
                >
                  {/* Certificate details */}

                  <div
                    className="flex min-w-0
                    items-start gap-4"
                  >
                    <div
                      className="flex h-10 w-10
                      shrink-0 items-center
                      justify-center
                      rounded-full
                      bg-indigo-50/80
                      text-indigo-500
                      transition-all duration-300
                      group-hover:bg-indigo-100
                      group-hover:text-indigo-700
                      motion-safe:group-hover:scale-105"
                    >
                      <Award
                        size={23}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3
                        className="text-[14px]
                        font-medium
                        leading-[1.6]
                        tracking-[-0.015em]
                        text-[#17213d]
                        transition-colors duration-300
                        group-hover:text-indigo-700
                        sm:text-[16px]"
                      >
                        {certificate.title}
                      </h3>

                      <p
                        className="mt-1
                        text-[13px]
                        leading-relaxed
                        text-slate-500
                        sm:text-[14px]"
                      >
                        {certificate.institution}
                      </p>
                    </div>
                  </div>

                  {/* Desktop date */}

                  <span
                    className="hidden
                    whitespace-nowrap
                    text-[13px]
                    text-slate-500
                    md:block"
                  >
                    {certificate.date}
                  </span>

                  {/* Credential link */}

                  <div
                    className="flex items-center
                    justify-between gap-3
                    pl-14 md:pl-0"
                  >
                    <span
                      className="text-[12px]
                      text-slate-500
                      md:hidden"
                    >
                      {certificate.date}
                    </span>

                    <a
                      href={certificate.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View credential for ${certificate.title} on Coursera`}
                      className="group/link
                      inline-flex min-h-[42px]
                      shrink-0 items-center
                      justify-center gap-2
                      whitespace-nowrap
                      rounded-xl
                      border border-indigo-200
                      bg-white px-3 py-2.5
                      text-[12px]
                      font-medium
                      text-indigo-700
                      shadow-sm
                      shadow-indigo-100/40
                      transition-all duration-300
                      hover:border-indigo-400
                      hover:bg-indigo-50
                      hover:shadow-md
                      hover:shadow-indigo-100/70
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-indigo-500
                      focus-visible:ring-offset-2
                      motion-safe:hover:-translate-y-0.5
                      sm:px-4 sm:text-[13px]"
                    >
                      View credential

                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="text-indigo-500
                        transition-transform duration-300
                        motion-safe:group-hover/link:-translate-y-0.5
                        motion-safe:group-hover/link:translate-x-0.5"
                      />
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          )}
        </div>
      </section>

      {/* Animation styles */}

      <style>{`
        @keyframes skillsWaveFlow {
          0% {
            transform: translate3d(-2%, 0, 0);
          }

          50% {
            transform: translate3d(2%, 4px, 0);
          }

          100% {
            transform: translate3d(-2%, 0, 0);
          }
        }

        .skills-waves {
          animation:
            skillsWaveFlow 18s
            ease-in-out infinite;
        }

        @media (max-width: 767px) {
          .skills-waves {
            animation-duration: 24s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .skills-page *,
          .skills-page *::before,
          .skills-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
