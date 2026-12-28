
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Github,
  Mail,
  Linkedin,
  ArrowUpRight,
  GraduationCap,
} from 'lucide-react';

// Add your personal LinkedIn URL and email here.
const linkedinUrl = '';
const emailAddress = '';

const researchInterests = [
  'Vision-Language Models',
  'Large Language Models',
  'Computer Vision',
];

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  const socialClass =
    'flex h-11 w-11 items-center justify-center ' +
    'rounded-full border border-indigo-100 bg-white ' +
    'text-indigo-600 shadow-sm transition-all duration-300 ' +
    'motion-safe:hover:scale-110 hover:border-indigo-300 ' +
    'hover:bg-indigo-50 hover:shadow-md';

  return (
    <section
      lang="en"
      dir="ltr"
      className="relative isolate flex min-h-[100svh]
      items-center overflow-hidden bg-[#f8fafc]
      text-slate-800"
    >

      {/* Soft background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10
        bg-gradient-to-br from-white via-[#f8fafc]
        to-indigo-50/60"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        right-0 top-[15%] -z-10 h-[400px]
        w-[400px] rounded-full
        bg-indigo-200/20 blur-[100px]"
      />

      {/* Main content */}
      <div
        className="mx-auto w-full max-w-6xl
        px-6 pb-16 pt-16 md:px-12"
      >
        <div
          className="grid items-center gap-12
          md:grid-cols-[1.5fr_1fr]
          md:gap-12 lg:gap-20"
        >

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0.85, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="order-2 min-w-0 text-left
            md:order-1"
          >

            {/* Full name */}
            <h1
              className="bg-gradient-to-r
              from-indigo-800 via-indigo-600
              to-violet-600 bg-clip-text
              text-[34px] font-bold leading-tight
              tracking-tight text-transparent
              md:text-[38px] lg:text-[44px]"
            >
              Zahra Hajizadeh
            </h1>

            {/* Academic title */}
            <h2
              className="mt-4 text-[17px]
              font-medium leading-7 text-slate-800
              lg:text-[18px]"
            >
              M.Sc. Student in Artificial Intelligence
            </h2>

            {/* University */}
            <div
              className="mt-2 flex items-center
              gap-2 text-[14px] text-slate-500"
            >
              <GraduationCap
                size={18}
                strokeWidth={1.7}
                className="shrink-0 text-indigo-500"
              />

              <span>
                University of Kashan, Iran
              </span>
            </div>

            {/* Decorative divider */}
            <div
              className="my-6 h-[3px] w-12
              rounded-full bg-gradient-to-r
              from-indigo-500 to-violet-300"
            />

            {/* Research description */}
            <p
              className="max-w-[510px] text-[15px]
              leading-8 text-slate-600"
            >
              My research interests include
              vision-language models, large language
              models, and computer vision, with a
              particular focus on multimodal learning.
            </p>

            {/* Research interests */}
            <div className="mt-5 flex flex-wrap gap-2">
              {researchInterests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full
                  border border-indigo-100
                  bg-indigo-50/80 px-3 py-1.5
                  text-[11px] font-medium
                  text-indigo-700
                  transition-colors duration-300
                  hover:bg-indigo-100"
                >
                  {interest}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex flex-wrap gap-3">

              <Link
                href="/projects"
                className="inline-flex items-center gap-2
                rounded-lg bg-gradient-to-r
                from-indigo-600 to-violet-600
                px-5 py-3 text-[14px]
                font-medium text-white
                shadow-md shadow-indigo-200/70
                transition-all duration-300
                motion-safe:hover:-translate-y-0.5
                hover:shadow-lg
                hover:shadow-indigo-300/60"
              >
                View Projects

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center
                rounded-lg border border-indigo-200
                bg-white/70 px-5 py-3
                text-[14px] font-medium
                text-indigo-700
                transition-all duration-300
                motion-safe:hover:-translate-y-0.5
                hover:border-indigo-400
                hover:bg-indigo-50"
              >
                About Me
              </Link>

            </div>

            {/* Social links */}
            <div className="mt-8 flex items-center gap-3">

              {/* GitHub */}
              <a
                href="https://github.com/zahrahajizade"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className={socialClass}
              >
                <Github size={20} strokeWidth={1.7} />
              </a>

              {/* Email */}
              {emailAddress ? (
                <a
                  href={`mailto:${emailAddress}`}
                  aria-label="Email"
                  title="Email"
                  className={socialClass}
                >
                  <Mail size={20} strokeWidth={1.7} />
                </a>
              ) : (
                <Link
                  href="/contact"
                  aria-label="Contact"
                  title="Contact"
                  className={socialClass}
                >
                  <Mail size={20} strokeWidth={1.7} />
                </Link>
              )}

              {/* LinkedIn */}
              {linkedinUrl ? (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className={socialClass}
                >
                  <Linkedin size={20} strokeWidth={1.7} />
                </a>
              ) : (
                <span
                  aria-label="LinkedIn not configured"
                  title="LinkedIn — coming soon"
                  className="flex h-11 w-11
                  items-center justify-center
                  rounded-full border border-indigo-100
                  bg-white text-indigo-300"
                >
                  <Linkedin size={20} strokeWidth={1.7} />
                </span>
              )}

            </div>
          </motion.div>

          {/* Profile photo */}
          <motion.div
            initial={{ opacity: 0.85, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="order-1 flex justify-center
            md:order-2 md:justify-end"
          >

            <div
              className="relative isolate w-full
              max-w-[250px] md:max-w-[290px]
              lg:max-w-[330px]"
            >

              {/* Soft glow behind the photo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute
                -inset-5 -z-10 rounded-full
                bg-gradient-to-br from-indigo-300/30
                to-violet-300/20 blur-2xl"
              />

              {/* Photo frame */}
              <div
                className="relative rounded-full
                border border-indigo-200
                bg-white p-[7px]
                shadow-xl shadow-indigo-200/40
                transition-all duration-[400ms]
                ease-out motion-safe:hover:scale-105
                hover:shadow-2xl
                hover:shadow-indigo-300/40"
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
                      sizes="(max-width: 768px) 250px,
                      (max-width: 1024px) 290px, 330px"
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
