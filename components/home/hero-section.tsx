'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Github, Mail, Languages } from 'lucide-react';

export function HeroSection() {
  const [isFa, setIsFa] = useState(false);
  const [imageError, setImageError] = useState(false);

  const content = {
    en: {
      name: 'Zahra Hajizadeh',
      title: 'M.Sc. Student in Artificial Intelligence',
      university: 'University of Kashan, Iran',
      description:
        'My research interests include vision-language models, large language models, and computer vision, with a particular focus on multimodal learning.',
      projects: 'View Projects',
      about: 'About Me',
      contact: 'Contact',
      language: 'فارسی',
    },
    fa: {
      name: 'زهرا حاجی‌زاده',
      title: 'دانشجوی کارشناسی ارشد مهندسی هوش مصنوعی',
      university: 'دانشگاه کاشان، ایران',
      description:
        'علاقه‌مند به پژوهش در حوزه مدل‌های بینایی‌ـ‌زبان، مدل‌های زبانی بزرگ و بینایی ماشین، با تمرکز ویژه بر یادگیری چندوجهی.',
      projects: 'مشاهده پروژه‌ها',
      about: 'درباره من',
      contact: 'ارتباط با من',
      language: 'English',
    },
  };

  const t = isFa ? content.fa : content.en;

  return (
    <section
      dir={isFa ? 'rtl' : 'ltr'}
      lang={isFa ? 'fa' : 'en'}
      className="relative bg-background text-foreground"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">

        {/* Language switch */}
        <div className="flex justify-end pt-6">
          <button
            type="button"
            onClick={() => setIsFa(!isFa)}
            className="inline-flex items-center gap-2
            rounded-md border border-border px-4 py-2
            text-sm text-muted-foreground
            transition-colors hover:bg-muted
            hover:text-foreground"
          >
            <Languages size={17} />
            {t.language}
          </button>
        </div>

        {/* Main introduction */}
        <div
          className="grid items-center gap-12
          py-16 md:grid-cols-[1.4fr_1fr]
          md:gap-16 md:py-24 lg:py-32"
        >

          {/* Personal information */}
          <div
            className={`order-2 md:order-1 ${
              isFa ? 'text-right' : 'text-left'
            }`}
          >
            <h1
              className={`font-semibold
              text-slate-900 dark:text-slate-100 ${
                isFa
                  ? 'text-4xl leading-relaxed md:text-5xl'
                  : 'text-5xl tracking-tight md:text-6xl'
              }`}
            >
              {t.name}
            </h1>

            <h2
              className="mt-5 text-lg font-medium
              leading-relaxed text-slate-700
              dark:text-slate-300 md:text-xl"
            >
              {t.title}
            </h2>

            <p className="mt-2 text-base text-muted-foreground">
              {t.university}
            </p>

            <div
              className="my-7 h-px w-12
              bg-slate-400 dark:bg-slate-600"
            />

            <p
              className="max-w-lg text-base
              leading-8 text-muted-foreground
              md:text-lg md:leading-9"
            >
              {t.description}
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">

              <Link
                href="/projects"
                className="inline-flex items-center
                justify-center rounded-md
                bg-slate-900 px-6 py-3
                text-sm font-medium text-white
                transition-colors hover:bg-slate-700
                dark:bg-slate-100 dark:text-slate-900
                dark:hover:bg-slate-300"
              >
                {t.projects}
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center
                justify-center rounded-md
                border border-border px-6 py-3
                text-sm font-medium
                transition-colors hover:bg-muted"
              >
                {t.about}
              </Link>

            </div>

            {/* Social links */}
            <div
              className="mt-9 flex items-center
              gap-6 text-muted-foreground"
            >
              <a
                href="https://github.com/zahrahajizade"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="transition-colors
                hover:text-foreground"
              >
                <Github size={22} strokeWidth={1.6} />
              </a>

              <Link
                href="/contact"
                aria-label={t.contact}
                className="transition-colors
                hover:text-foreground"
              >
                <Mail size={22} strokeWidth={1.6} />
              </Link>
            </div>
          </div>

          {/* Profile picture */}
          <div
            className="order-1 flex justify-center
            md:order-2 md:justify-end"
          >
            <div
              className="relative aspect-[4/5]
              w-full max-w-[320px] overflow-hidden
              rounded-2xl bg-slate-100
              dark:bg-slate-800 lg:max-w-[350px]"
            >
              {!imageError ? (
                <Image
                  src="/images/profile.jpg"
                  alt={t.name}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 85vw, 350px"
                  className="object-cover object-center"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div
                  className="flex h-full w-full
                  items-center justify-center"
                >
                  <span
                    className="text-6xl font-light
                    text-slate-400"
                  >
                    ZH
                  </span>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
