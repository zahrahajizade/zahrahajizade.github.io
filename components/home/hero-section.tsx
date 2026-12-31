'use client';

import ContactLink from '../contact-link';
import { useState } from 'react';
import Image from 'next/image';

import {
  Github,
  Linkedin,
  Mail,
  Layers, Network, Camera, MessageCircle,
} from 'lucide-react';

/* Social links */

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/zahra-hajizadeh-67b819274/',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/zahrahajizade',
    icon: Github,
  },
  {
    label: 'Email',
    href: 'mailto:zahra.hajizadeh79ce@gmail.com',
    icon: Mail,
  },
];

/* Research interests */

const researchInterests = [
  'Vision-Language Models',
  'Multimodal Learning',
  'Computer Vision',
  'Natural Language Processing',
];

/* Personal information */

const interestIcons = [Layers, Network, Camera, MessageCircle];

const firstName = 'Zahra';
const lastName = 'Hajizadeh';

const lastNameColors = [
  '#4338ca',
  '#4c3bd0',
  '#553fd6',
  '#5e42dc',
  '#6746e2',
  '#704ae8',
  '#794eee',
  '#8255f2',
  '#8b5cf6',
];

/* Animated name */

function AnimatedName() {
  return (
    <h1
      aria-label="Zahra Hajizadeh"
      className="text-[36px] font-bold
      leading-[1.08] tracking-tight
      text-[#17213d]
      sm:text-[52px]
      md:text-[40px]
      lg:text-[56px]
      xl:text-[64px]"
    >
      <span aria-hidden="true">
        {[firstName, lastName].map(
          (word, wordIndex) => (
            <span
              key={word}
              className="inline-block whitespace-nowrap"
              style={{
                marginRight:
                  wordIndex === 0 ? '0.22em' : 0,
              }}
            >
              {word.split('').map((letter, index) => {
                const delay =
                  (wordIndex === 0 ? 600 : 840) +
                  index * 40;

                const isLastLetter =
                  wordIndex === 1 &&
                  index === word.length - 1;

                return (
                  <span
                    key={index}
                    className="zahra-name-character"
                    style={{
                      color:
                        wordIndex === 1
                          ? lastNameColors[index]
                          : undefined,
                      animationDelay: `${delay}ms`,
                    }}
                  >
                    {letter}

                    <span
                      className="zh-cursor"
                      style={{
                        animationDelay: `${delay}ms`,
                        animationDuration:
                          isLastLetter
                            ? '350ms'
                            : '40ms',
                      }}
                    />
                  </span>
                );
              })}
            </span>
          )
        )}
      </span>
    </h1>
  );
}

/* Hero background */

function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="zh-glass
      pointer-events-none
      absolute inset-0 -z-10
      overflow-hidden"
      style={{
        borderRadius: 'inherit',
        background: `
          radial-gradient(
            ellipse at 85% 40%,
            #f0efff 0%,
            transparent 48%
          ),
          radial-gradient(
            ellipse at 5% 90%,
            #edf1ff 0%,
            transparent 45%
          ),
          linear-gradient(
            135deg,
            #ffffff 0%,
            #fafbff 60%,
            #f5f3ff 100%
          )
        `,
      }}
    >
      {/* Glass reflection */}

      <div
        className="zh-reflection
        absolute inset-x-0 top-0 h-full"
      />

      {/* Soft background glow */}

      <div
        className="pointer-events-none
        absolute right-[5%] top-[15%]
        h-[300px] w-[300px]
        rounded-full bg-indigo-200/10
        blur-[100px]
        md:h-[420px] md:w-[420px]"
      />

      {/* Animated waves */}

      <svg
        className="zh-waves
        pointer-events-none
        absolute bottom-0 left-[-5%]
        h-[22%] w-[110%]
        md:h-[32%]"
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        fill="none"
        focusable="false"
      >
        <defs>
          <linearGradient id="heroWaveGradient">
            <stop
              offset="0%"
              stopColor="#818cf8"
            />

            <stop
              offset="55%"
              stopColor="#c4b5fd"
            />

            <stop
              offset="100%"
              stopColor="#6366f1"
            />
          </linearGradient>
        </defs>

        {Array.from({ length: 42 }, (_, i) => (
          <path
            key={i}
            d={`
              M -100 ${380 + i * 5}
              C 260 ${600 - i * 3},
                520 ${650 - i * 5},
                850 ${360 + i * 4}
              S 1250 ${-160 + i * 9},
                1540 ${300 + i * 5}
            `}
            stroke="url(#heroWaveGradient)"
            strokeWidth="1"
            opacity={0.24}
          />
        ))}
      </svg>
    </div>
  );
}

/* Social buttons */

function SocialButtons() {
  return (
    <div
      className="zh-socials"
      role="group"
      aria-label="Social and contact links"
    >
      {socialLinks.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="zh-reveal"
            style={{
              animationDelay: `${
                2080 + index * 70
              }ms`,
            }}
          >
            <ContactLink
              href={item.href}
              target={
                item.label === 'Email'
                  ? undefined
                  : '_blank'
              }
              rel={
                item.label === 'Email'
                  ? undefined
                  : 'noopener noreferrer'
              }
              aria-label={
                item.label === 'Email'
                  ? 'Send an email to Zahra Hajizadeh'
                  : `${item.label} (opens in a new tab)`
              }
              title={item.label}
              className="zh-social-link
              group rounded-xl
              border border-indigo-200
              bg-white text-indigo-700
              shadow-sm shadow-indigo-100/60
              transition-all duration-300 ease-out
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

            </ContactLink>
          </div>
        );
      })}
    </div>
  );
}

/* Profile illustration */

function ProfilePhotograph() {
  const [imageError, setImageError] =
    useState(false);

  return (
    <div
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
        {/* Soft glow */}

        <div
          aria-hidden="true"
          className="zh-photo-glow
          pointer-events-none absolute
          -inset-8 -z-10 rounded-full
          bg-indigo-300/10 blur-3xl"
        />

        {/* Animated inner ring */}

        <div
          aria-hidden="true"
          className="pointer-events-none
          absolute -inset-3"
        >
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full"
            fill="none"
            focusable="false"
          >
            <defs>
              <mask id="zhInnerRingMask">
                <circle
                  className="zh-inner-ring"
                  cx="50"
                  cy="50"
                  r="49.5"
                  pathLength="1"
                  stroke="white"
                  strokeWidth="2"
                  fill="none"
                  transform="rotate(-90 50 50)"
                />
              </mask>
            </defs>

            <circle
              cx="50"
              cy="50"
              r="49.5"
              stroke="#a5b4fc"
              strokeOpacity="0.6"
              strokeWidth="1"
              strokeDasharray="3 4"
              vectorEffect="non-scaling-stroke"
              mask="url(#zhInnerRingMask)"
            />
          </svg>
        </div>

        {/* Animated outer ring */}

        <div
          aria-hidden="true"
          className="pointer-events-none
          absolute -inset-5 sm:-inset-7"
        >
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full"
            fill="none"
            focusable="false"
          >
            <circle
              className="zh-outer-ring"
              cx="50"
              cy="50"
              r="49.5"
              pathLength="1"
              stroke="#a5b4fc"
              strokeOpacity="0.4"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              transform="rotate(-90 50 50)"
            />
          </svg>
        </div>

        {/* Rotating orbital dots */}

        <div
          aria-hidden="true"
          className="zh-orbit-reveal
          pointer-events-none absolute
          inset-0 z-10"
        >
          <div
            className="zh-orbit
            absolute inset-0"
          >
            <span
              className="absolute
              left-[3%] top-[8%]
              h-4 w-4 rounded-full
              bg-indigo-600
              ring-4 ring-white/80"
            />

            <span
              className="absolute
              -right-5 top-[24%]
              h-3 w-3 rounded-full
              bg-violet-400
              ring-4 ring-white/80"
            />

            <span
              className="absolute
              -left-2 bottom-[12%]
              h-3 w-3 rounded-full
              bg-indigo-400
              ring-4 ring-white/80"
            />

            <span
              className="absolute
              right-[13%] -bottom-4
              h-5 w-5 rounded-full
              bg-indigo-600
              ring-4 ring-white/80"
            />
          </div>
        </div>

        {/* Profile photo */}

        <div className="zh-photo">
          <div
            className="relative rounded-full
            border border-indigo-200
            bg-white p-[8px]
            shadow-xl shadow-indigo-200/20
            transition-all duration-500
            ease-out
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
                  src="/images/profile.webp"
                  alt="Zahra Hajizadeh"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 639px) 210px,
                  (max-width: 767px) 270px,
                  (max-width: 1023px) 290px,
                  350px"
                  className="object-cover object-center"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div
                  role="img"
                  aria-label="Zahra Hajizadeh"
                  className="flex h-full w-full
                  items-center justify-center"
                >
                  <span
                    aria-hidden="true"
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
      </div>
    </div>
  );
}

/* Main hero section */

export function HeroSection() {
  return (
    <section
      lang="en"
      dir="ltr"
      aria-label="Introduction"
      className="zh-hero relative isolate z-10
      flex w-full min-h-0 items-center
      overflow-hidden bg-[#fafbff]
      text-slate-800
      md:min-h-[calc(80svh_+_50px)]"
      style={{
        borderBottomLeftRadius:
          'clamp(24px, 4vw, 64px)',
        borderBottomRightRadius:
          'clamp(24px, 4vw, 64px)',
        boxShadow:
          '0 12px 25px rgba(79, 70, 229, 0.12)',
        borderBottom:
          '1px solid rgba(99, 102, 241, 0.15)',
      }}
    >
      <HeroBackground />

      <div className="zh-wrap">
        <div className="zh-intro">
          {/* Introduction */}

          <div
            className="order-2 min-w-0
            text-left md:order-1"
          >
            {/* University */}

            <div
              className="mb-5 flex
              items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="zh-university-line
                h-[2px] w-8 shrink-0
                rounded-full bg-indigo-500"
              />

              <span
                className="zh-reveal
                text-[11px] font-semibold
                uppercase tracking-[0.2em]
                text-indigo-600 sm:text-[12px]"
                style={{
                  animationDelay: '1.22s',
                }}
              >
                University of Kashan
              </span>
            </div>

            {/* Animated name */}

            <AnimatedName />

            {/* Academic title */}

            <h2
              className="zh-reveal
              mt-4 text-[16px]
              font-medium leading-relaxed
              text-slate-700
              sm:text-[19px]"
              style={{
                animationDelay: '1.33s',
              }}
            >
              M.Sc. Student in Artificial Intelligence
            </h2>

            {/* Animated divider */}

            <div
              aria-hidden="true"
              className="zh-divider
              my-5 h-[2px] w-12
              rounded-full bg-gradient-to-r
              from-indigo-500 to-violet-300"
            />

            <ul aria-label="Research interests" role="list" className="zh-topics">
              {researchInterests.map((interest, index) => {
                const Icon = interestIcons[index] ?? Layers;
                return (
                  <li key={interest} className="zh-reveal"
                    style={{ animationDelay: (1670 + index * 65) + 'ms' }}>
                    <Icon size={25} strokeWidth={1.7} aria-hidden="true" />
                    <span>{interest}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <ProfilePhotograph />
        </div>

        <section className="zh-connect" aria-labelledby="zh-contact-title">
          <svg aria-hidden="true" className="zh-plane" viewBox="0 0 160 100"
            fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 88 C60 93 71 38 43 47 C15 56 70 115 108 53"
              strokeWidth="1.5" strokeDasharray="3 5" />
            <g strokeWidth="1.8">
              <path d="M81 22 L153 6 L129 54 L100 32 Z" fill="#fafaff"/>
              <path d="M100 32 L153 6 L109 39 L104 54 Z" fill="#ebe8ff"/>
              <path d="M104 54 L116 44" />
            </g>
          </svg>
          <div className="zh-note zh-reveal" style={{ animationDelay: '1940ms' }}>
            <h2 id="zh-contact-title">Let’s <em>Connect</em></h2>
            <p>I’m open to research collaborations and new opportunities in AI<span className="zh-long">, especially in vision-language models and multimodal learning</span>.</p>
          </div>
          <SocialButtons />
        </section>
      </div>

      {/* Styles and animations */}

      <style>{`
        /* Base styles */

        .zh-hero {
          --zh-ease:
            cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* Glass background */

        @keyframes zhGlassDown {
          0% {
            opacity: 0;
            clip-path:
              inset(0 0 100% 0 round 0 0 48px 48px);
          }

          100% {
            opacity: 1;
            clip-path:
              inset(0 0 0 0 round 0);
          }
        }

        .zh-glass {
          animation:
            zhGlassDown .6s
            var(--zh-ease)
            both;
        }

        /* Glass reflection */

        @keyframes zhGlassReflection {
          0% {
            transform: translateY(-100%);
            opacity: 0;
          }

          35% {
            opacity: .8;
          }

          100% {
            transform: translateY(100%);
            opacity: 0;
          }
        }

        .zh-reflection {
          background: linear-gradient(
            180deg,
            transparent 0%,
            rgba(255,255,255,.12) 35%,
            rgba(255,255,255,.75) 50%,
            rgba(199,210,254,.18) 55%,
            transparent 75%
          );

          animation:
            zhGlassReflection .85s
            ease-out both;
        }

        /* Typewriter animation */

        @keyframes zahraNameAppear {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        .zahra-name-character {
          position: relative;
          display: inline-block;
          opacity: 1;
          visibility: visible;

          animation:
            zahraNameAppear 1ms
            step-end backwards;
        }

        /* Typing cursor */

        .zh-cursor {
          position: absolute;
          right: -2px;
          top: 12%;
          height: 78%;
          width: 2px;

          border-radius: 999px;
          background: #6366f1;
          opacity: 0;

          pointer-events: none;

          animation-name: zhTypingCursor;
          animation-timing-function: linear;
          animation-fill-mode: both;
        }

        @keyframes zhTypingCursor {
          0% {
            opacity: 0;
          }

          2% {
            opacity: 1;
          }

          90% {
            opacity: 1;
          }

          100% {
            opacity: 0;
          }
        }

        /* Smooth content entrance */

        @keyframes zhReveal {
          from {
            opacity: 0;
            transform: translateY(10px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .zh-reveal {
          animation:
            zhReveal .55s
            var(--zh-ease)
            both;
        }

        .zh-reveal:focus-within {
          animation: none;
          opacity: 1;
          transform: none;
        }

        /* Animated lines */

        @keyframes zhDrawLine {
          from {
            transform: scaleX(0);
            opacity: 0;
          }

          to {
            transform: scaleX(1);
            opacity: 1;
          }
        }

        .zh-university-line {
          transform-origin: left center;

          animation:
            zhDrawLine .4s
            var(--zh-ease)
            1.15s both;
        }

        .zh-divider {
          transform-origin: left center;

          animation:
            zhDrawLine .5s
            var(--zh-ease)
            1.48s both;
        }

        .zh-wrap {
          width: min(94%, 1280px);
          margin: auto;
          padding: clamp(142px, 12vw, 178px) 0 60px;
        }
        .zh-intro {
          display: grid;
          grid-template-columns: minmax(0, 1.53fr) minmax(0, 1fr);
          align-items: center;
          gap: 5%;
          padding: 0 4%;
        }
        .zh-topics {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 22px clamp(16px, 3vw, 44px);
          padding: 22px 0 0;
          margin: 0;
          color: #38415b;
          font-size: clamp(14px, 1.25vw, 17px);
          font-weight: 500;
        }
        .zh-topics li {display:flex;align-items:center;gap:12px}
        .zh-topics svg {color:#6041de;flex:none}
        .zh-connect {
          display: flex;
          align-items: center;
          gap: clamp(18px, 2.2vw, 34px);
          margin-top: clamp(65px, 7vw, 104px);
          padding: clamp(24px, 2.6vw, 40px);
          border: 1px solid #c9c4fa;
          border-radius: 30px;
          background: linear-gradient(110deg,#ffffffed,#fcfcffdb);
          box-shadow: 0 16px 42px #5641ab0c;
        }
        .zh-plane {width:13%;max-width:155px;flex:none;color:#7140e7}
        .zh-note {flex:1;min-width:0;border-left:1px solid #bcb3fa;padding-left:clamp(18px,2.2vw,34px)}
        .zh-note h2 {
          margin:0;
          font-size:clamp(24px,2.15vw,30px);
          line-height:1.15;
          font-weight:700;
          letter-spacing:-.04em;
          color:#141d40;
        }
        .zh-note em {font-family:Georgia,serif;color:#6931cc;letter-spacing:-.025em}
        .zh-note p {margin:9px 0 0;line-height:1.65;font-size:clamp(14px,1.08vw,16px);color:#474e68;text-wrap:pretty}
        .zh-connect .zh-socials {width:36%;margin:0;gap:10px}
        .zh-connect .zh-social-link {cursor:pointer;font-weight:600;font-size:13px}
        .zh-connect .zh-social-link[href^="mailto:"] {
          background:linear-gradient(125deg,#5437dc,#3027a5);
          border-color:transparent;color:white;
          box-shadow:0 6px 15px #4433bc24;
        }
        @media(max-width:1099px) {
          .zh-intro {gap:24px;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr)}
          .zh-connect {display:grid;grid-template-columns:14% 1fr;gap:18px 24px}
          .zh-plane {width:100%;grid-row:1/3}
          .zh-note {padding:0;border:0}
          .zh-connect .zh-socials {width:100%}
          .zh-topics {grid-template-columns:1fr;gap:12px}
          .zh-topics svg {width:21px;height:21px}
        }
        @media (max-width: 767px) {
          .zh-wrap {width:min(92%,520px);padding:94px 0 26px}
          .zh-intro {grid-template-columns:minmax(0,1fr);gap:36px;padding:0 4px}
          .zh-intro .order-1 > div {max-width:clamp(150px,45vw,175px)}
          .zh-intro .order-1 > div > .absolute.-inset-5 {inset:-16px}
          .zh-intro .order-2 {text-align:center}
          .zh-intro .order-2 > div:first-child {
            justify-content:center;gap:8px;margin-bottom:10px
          }
          .zh-university-line {width:20px}
          .zh-intro .order-2 > div:first-child::after {
            content:"";width:20px;height:2px;background:#6366f1;
            border-radius:2px;animation:zhDrawLine .4s var(--zh-ease) 1.15s both
          }
          .zh-intro h1 {font-size:clamp(28px,8.9vw,40px)}
          .zh-intro h2 {
            margin-top:8px;font-size:clamp(14px,4vw,17px);
            line-height:1.45;text-wrap:balance
          }
          .zh-intro .zh-divider {margin:16px auto;transform-origin:center}
          .zh-intro .zh-topics {
            width:fit-content;max-width:100%;margin:0 auto;
            padding:0;gap:9px;text-align:left;grid-template-columns:minmax(0,1fr)
          }
          .zh-topics li {gap:10px;line-height:21px}
          .zh-topics svg {width:19px;height:19px}
          .zh-connect {
            position:relative;display:block;margin-top:22px;
            padding:16px clamp(12px,4vw,20px);border-radius:20px
          }
          .zh-plane {position:absolute;width:52px;right:14px;top:10px}
          .zh-note h2 {font-size:21px;padding-right:54px}
          .zh-note p {margin-top:8px;font-size:14px;line-height:1.5}
          .zh-note .zh-long {display:none}
          .zh-connect .zh-socials {margin:14px auto 0;max-width:none;gap:8px}
          .zh-connect .zh-social-link {min-height:48px;font-size:12px}
        }
        @media(max-width:340px) {
          .zh-plane {display:none}
          .zh-note h2 {padding:0}
        }

        /* Responsive social buttons */

        .zh-socials {
          display: grid;

          grid-template-columns:
            repeat(3, minmax(0, 1fr));

          gap: 8px;
          width: 100%;
          max-width: 440px;
          margin-top: 24px;

          container: links / inline-size;
        }

        .zh-socials > div {
          display: flex;
          min-width: 0;
        }

        .zh-socials .zh-social-link {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 8px;
          width: 100%;
          min-width: 0;
          min-height: 44px;

          padding: 12px 4px;

          font-size: 13px;
          font-weight: 500;
          line-height: 20px;

          white-space: nowrap;
          text-decoration: none;

          -webkit-tap-highlight-color:
            transparent;
        }

        .zh-socials svg {
          flex-shrink: 0;
        }

        /* Compact social buttons */

        @container links (max-width: 399px) {
          .zh-socials .zh-social-link {
            font-size: 12px;
            gap: 4px;
            padding-inline: 2px;
          }


        }

        /* Very small screens */

        @container links (max-width: 335px) {
          .zh-socials .zh-social-link {
            flex-direction: column;
            gap: 3px;
            padding-block: 8px;
          }
        }

        /* Fallback for older browsers */

        @supports not (container-type: inline-size) {


          .zh-socials .zh-social-link {
            gap: 4px;
            font-size: 12px;
            padding-inline: 2px;
          }

          @media (max-width: 350px) {
            .zh-socials .zh-social-link {
              flex-direction: column;
              gap: 3px;
              padding-block: 8px;
            }
          }
        }

        /* Social button interactions */

        @media (hover: hover) and
        (prefers-reduced-motion: no-preference) {
          .zh-social-link:hover {
            transform:
              translateY(-4px)
              scale(1.03);
          }

        }

        .zh-social-link:focus-visible {
          outline: 2px solid #6366f1;
          outline-offset: 3px;
        }

        /* Profile photo entrance */

        @keyframes zhPhotoEntrance {
          from {
            opacity: 0;
            transform: scale(.95);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .zh-photo {
          animation:
            zhPhotoEntrance .75s
            var(--zh-ease)
            1.4s both;
        }

        /* Profile glow */

        @keyframes zhFade {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        .zh-photo-glow {
          animation:
            zhFade .8s ease-out
            1.4s both;
        }

        /* Animated profile rings */

        @keyframes zhDrawRing {
          from {
            stroke-dashoffset: 1;
          }

          to {
            stroke-dashoffset: 0;
          }
        }

        .zh-inner-ring,
        .zh-outer-ring {
          stroke-dasharray: 1;
          stroke-dashoffset: 0;
        }

        .zh-inner-ring {
          animation:
            zhDrawRing 1.15s
            cubic-bezier(.45, 0, .2, 1)
            1.55s both;
        }

        .zh-outer-ring {
          animation:
            zhDrawRing 1.3s
            cubic-bezier(.45, 0, .2, 1)
            1.65s both;
        }

        /* Orbital dots */

        .zh-orbit-reveal {
          animation:
            zhFade .6s ease-out
            2s both;
        }

        @keyframes zhOrbit {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        .zh-orbit {
          transform-origin: center;

          animation:
            zhOrbit 95s linear
            2s infinite;
        }

        /* Gentle wave movement */

        @keyframes zhWaveFlow {
          0% {
            transform:
              translate3d(-2%, 0, 0);
          }

          50% {
            transform:
              translate3d(2%, 4px, 0);
          }

          100% {
            transform:
              translate3d(-2%, 0, 0);
          }
        }

        .zh-waves {
          animation:
            zhWaveFlow 16s
            ease-in-out infinite;
        }

        /* Mobile optimization */

        @media (max-width: 767px) {
          .zh-orbit {
            animation-duration: 120s;
          }

          .zh-waves {
            animation-duration: 22s;
          }

          .zh-cursor {
            width: 1.5px;
          }

        }
        /* =========================================
         Elegant two-column research interests
         ========================================= */
      
      @media (min-width: 880px) {
      
        .zh-topics {
          display: grid;
      
          grid-template-columns:
            minmax(0, 1fr)
            minmax(0, 1.14fr);
      
          gap: 20px clamp(14px, 1.8vw, 28px);
      
          font-size: clamp(13px, 1.42vw, 16px);
          font-weight: 500;
          letter-spacing: -.015em;
          line-height: 1.5;
      
          color: #38415b;
        }
      
        .zh-topics li {
          display: flex;
          align-items: center;
      
          min-width: 0;
          gap: clamp(8px, 1vw, 12px);
        }
      
        .zh-topics span {
          overflow-wrap: anywhere;
          text-wrap: balance;
        }
      
        .zh-topics svg {
          width: clamp(22px, 2.4vw, 27px);
          height: auto;
      
          flex-shrink: 0;
          color: #623ce0;
        }
      }
      
      /* Balanced tablet layout */
      
      @media (min-width: 880px) and (max-width: 1099px) {
      
        .zh-intro {
          grid-template-columns:
            minmax(0, 1.58fr)
            minmax(0, 1fr);
        }
      }
      
      /* =========================================
         Elegant contact card animations
         ========================================= */
      
      @media (prefers-reduced-motion: no-preference) {
      
        /* Smooth glass card entrance */
      
        .zh-connect {
          animation:
            zhCardIn .85s
            var(--zh-ease)
            1.52s backwards;
      
          transition:
            box-shadow .35s ease,
            border-color .35s ease;
        }
      
        @keyframes zhCardIn {
      
          from {
            opacity: 0;
      
            transform:
              translateY(26px)
              scale(.988);
          }
      
          to {
            opacity: 1;
            transform: none;
          }
        }
      
        /* Keyboard accessibility */
      
        .zh-connect:focus-within {
          animation: none;
          opacity: 1;
          transform: none;
        }
      
        /* Floating paper airplane */
      
        .zh-plane > g {
          transform-box: fill-box;
          transform-origin: center;
      
          animation:
            zhFly 5s
            ease-in-out
            2.35s infinite;
        }
      
        @keyframes zhFly {
      
          0%, 100% {
            transform: none;
          }
      
          50% {
            transform:
              translate(2px, -3px)
              rotate(1.5deg);
          }
        }
      
        /* Animated dotted flight path */
      
        .zh-plane > path {
          animation:
            zhTrail 12s
            linear infinite;
        }
      
        @keyframes zhTrail {
      
          from {
            stroke-dashoffset: 0;
          }
      
          to {
            stroke-dashoffset: -40;
          }
        }
      }
      
      /* =========================================
         Soft premium hover effect
         ========================================= */
      
      @media (hover: hover) {
      
        .zh-connect:hover {
          border-color: #b6acf8;
      
          box-shadow:
            0 16px 42px #5641ab16,
            0 4px 12px #6366f109;
        }
      }
        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .zh-hero *,
          .zh-hero *::before,
          .zh-hero *::after {
            animation: none !important;
            transition: none !important;
          }

          .zahra-name-character {
            opacity: 1 !important;
            visibility: visible !important;
          }

          .zh-cursor,
          .zh-reflection {
            display: none;
          }

          .zh-inner-ring,
          .zh-outer-ring {
            stroke-dashoffset: 0;
          }

          .zh-photo,
          .zh-photo-glow,
          .zh-reveal,
          .zh-orbit-reveal {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
