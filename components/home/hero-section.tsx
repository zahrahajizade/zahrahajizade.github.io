
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
} from 'lucide-react';

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/zahra-hajizadeh-67b819274/',
    icon: Linkedin,
    external: true,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/zahrahajizade',
    icon: Github,
    external: true,
  },
  {
    label: 'Email',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=zahra.hajizadeh79ce@gmail.com',
    icon: Mail,
    external: true,
  },
];

export function HeroSection() {
  const [imageError, setImageError] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section
      lang="en"
      dir="ltr"
      className="relative isolate z-10 flex w-full
      min-h-0 items-center overflow-hidden
      bg-[#fafbff] text-slate-800
      md:min-h-[calc(80svh_-_30px)]"
      style={{
        borderBottomLeftRadius: 'clamp(24px, 4vw, 64px)',
        borderBottomRightRadius: 'clamp(24px, 4vw, 64px)',
        boxShadow: '0 12px 25px rgba(79, 70, 229, 0.12)',
        borderBottom: '1px solid rgba(99, 102, 241, 0.15)',
      }}
    >
      {/* Soft background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          borderRadius: 'inherit',
          background:
            'radial-gradient(ellipse at 85% 40%, #f0efff 0%, transparent 48%), radial-gradient(ellipse at 5% 90%, #edf1ff 0%, transparent 45%), linear-gradient(135deg, #ffffff 0%, #fafbff 60%, #f5f3ff 100%)',
        }}
      />

      {/* Decorative flowing waves */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0
        bottom-0 -z-10 h-[22%] w-full md:h-[32%]"
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="heroWaveGradient">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="55%" stopColor="#c4b5fd" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>

        {Array.from({ length: 42 }, (_, i) => (
          <path
            key={i}
            d={`M -100 ${380 + i * 5}
            C 260 ${600 - i * 3},
              520 ${650 - i * 5},
              850 ${360 + i * 4}
            S 1250 ${-160 + i * 9},
              1540 ${300 + i * 5}`}
            stroke="url(#heroWaveGradient)"
            strokeWidth="1"
            opacity={0.24}
          />
        ))}
      </svg>

      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        right-[5%] top-[15%] -z-10
        h-[300px] w-[300px] rounded-full
        bg-indigo-200/10 blur-[100px]
        md:h-[420px] md:w-[420px]"
      />

      {/* Main layout */}
      <div
        className="mx-auto w-full max-w-[1200px]
        px-6 pb-12 pt-28 sm:px-12
        md:pb-[77px] md:pt-[83px] lg:px-16"
      >
        <div
          className="grid items-center gap-9
          md:grid-cols-[1.4fr_1fr]
          md:gap-10 lg:gap-20"
        >
          {/* Introduction */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0.7, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="order-2 min-w-0 text-left
            md:order-1"
          >
            {/* University label */}
            <div className="mb-5 flex items-center gap-3">
              <span
                className="h-[2px] w-8 shrink-0
                rounded-full bg-indigo-500"
              />

              <span
                className="text-[11px] font-semibold
                uppercase tracking-[0.2em]
                text-indigo-600 sm:text-[12px]"
              >
                University of Kashan
              </span>
            </div>

            {/* Name */}
            <h1
              className="text-[36px] font-bold
              leading-[1.08] tracking-tight
              text-[#17213d]
              sm:text-[52px]
              md:text-[44px]
              lg:text-[56px]
              xl:text-[64px]"
            >
              Zahra{' '}

              <span
                className="bg-gradient-to-r
                from-indigo-700 to-violet-500
                bg-clip-text text-transparent"
              >
                Hajizadeh
              </span>
            </h1>

            {/* Academic title */}
            <h2
              className="mt-4 text-[16px]
              font-medium leading-relaxed
              text-slate-700
              sm:text-[19px]"
            >
              M.Sc. Student in Artificial Intelligence
            </h2>

            {/* Divider */}
            <div
              className="my-5 h-[2px] w-12
              rounded-full bg-gradient-to-r
              from-indigo-500 to-violet-300"
            />

            {/* Research introduction */}
            <p
              className="max-w-[530px] text-[15px]
              leading-[1.9] text-slate-600
              sm:text-[17px]"
            >
              My research interests lie at the intersection of{' '}

              <span className="font-medium text-indigo-700">
                computer vision
              </span>

              {' '}and{' '}

              <span className="font-medium text-indigo-700">
                natural language processing
              </span>

              , with a particular focus on{' '}

              <span className="font-medium text-indigo-700">
                vision-language models
              </span>

              {' '}and{' '}

              <span className="font-medium text-indigo-700">
                multimodal learning
              </span>
              .
            </p>

            {/* Social buttons */}
            <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={
                      item.external
                        ? '_blank'
                        : undefined
                    }
                    rel={
                      item.external
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    aria-label={item.label}
                    title={item.label}
                    className="group inline-flex
                    min-h-[44px] items-center
                    justify-center gap-2
                    rounded-xl border border-indigo-200
                    bg-white px-3 py-3 sm:px-4
                    text-[12px] sm:text-[13px]
                    font-medium text-indigo-700
                    shadow-sm shadow-indigo-100/60
                    transition-all duration-300 ease-out
                    motion-safe:hover:-translate-y-1
                    motion-safe:hover:scale-[1.03]
                    hover:border-indigo-400
                    hover:bg-white
                    hover:shadow-lg
                    hover:shadow-indigo-200/50
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-indigo-500
                    focus-visible:ring-offset-2"
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />

                    <span>{item.label}</span>

                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="hidden text-indigo-400
                      transition-transform duration-300
                      sm:block
                      motion-safe:group-hover:-translate-y-0.5
                      motion-safe:group-hover:translate-x-0.5"
                    />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Profile photograph */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0.7, scale: 0.98 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="order-1 flex min-w-0
            justify-center md:order-2"
          >
            <div
              className="relative isolate w-full
              max-w-[210px]
              sm:max-w-[270px]
              md:max-w-[290px]
              lg:max-w-[350px]"
            >
              {/* Inner dashed ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute
                -inset-3 rounded-full
                border border-dashed border-indigo-300/60"
              />

              {/* Outer solid ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute
                -inset-5 rounded-full
                border border-indigo-300/40
                sm:-inset-7"
              />

              {/* Soft glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute
                -inset-8 -z-10 rounded-full
                bg-indigo-300/10 blur-3xl"
              />

              {/* Top-left orbital dot */}
              <span
                aria-hidden="true"
                className="absolute left-[3%] top-[8%]
                z-10 h-4 w-4 rounded-full
                bg-indigo-600 ring-4 ring-white/80"
              />

              {/* Top-right orbital dot */}
              <span
                aria-hidden="true"
                className="absolute -right-5 top-[24%]
                z-10 h-3 w-3 rounded-full
                bg-violet-400 ring-4 ring-white/80"
              />

              {/* Bottom-left orbital dot */}
              <span
                aria-hidden="true"
                className="absolute -left-2 bottom-[12%]
                z-10 h-3 w-3 rounded-full
                bg-indigo-400 ring-4 ring-white/80"
              />

              {/* Bottom-right orbital dot */}
              <span
                aria-hidden="true"
                className="absolute right-[13%] -bottom-4
                z-10 h-5 w-5 rounded-full
                bg-indigo-600 ring-4 ring-white/80"
              />

              {/* Circular photo frame */}
              <div
                className="relative rounded-full
                border border-indigo-200
                bg-white p-[8px]
                shadow-xl shadow-indigo-200/20
                transition-all duration-500 ease-out
                motion-safe:hover:scale-105
                hover:shadow-indigo-400/40"
              >
                <div
                  className="relative aspect-square
                  w-full overflow-hidden
                  rounded-full bg-indigo-50"
                >
                  {!imageError ? (
                    <Image
                      src="/images/profile.jpg"
                      alt="Zahra Hajizadeh"
                      fill
                      priority
                      unoptimized
                      sizes="(max-width: 639px) 210px, (max-width: 767px) 270px, (max-width: 1023px) 290px, 350px"
                      className="object-cover object-center"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div
                      className="flex h-full w-full
                      items-center justify-center"
                    >
                      <span
                        className="text-5xl font-light
                        text-indigo-400"
                      >
                        ZH
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
