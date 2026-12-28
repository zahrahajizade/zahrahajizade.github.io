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
      language: 'English',
    },
  };

  const t = isFa ? content.fa : content.en;

  return (
    <section
      dir={isFa ? 'rtl' : 'ltr'}
      lang={isFa ? 'fa' : 'en'}
      className="bg-background text-foreground"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">

        {/* Language */}
        <div className="flex justify-end pt-4">
          <button
            type="button"
            onClick={() => setIsFa(!isFa)}
            className="inline-flex items-center gap-2
            rounded-md border border-border px-3 py-2
            text-sm text-muted-foreground
            transition-colors hover:bg-muted"
          >
            <Languages size={16} />
            {t.language}
          </button>
        </div>

        <div
          className="grid items-center gap-10
          pb-16 pt-8 md:grid-cols-[1.5fr_1fr]
          md:gap-12 md:pt-12 lg:gap-16"
        >

          {/* Introduction */}
          <div
            className={`order-2 min-w-0 md:order-1 ${
              isFa ? 'text-right' : 'text-left'
            }`}
          >
            <h1
              className={`font-semibold
              text-slate-900 dark:text-slate-100 ${
                isFa
                  ? 'text-[32px] leading-relaxed md:text-[38px]'
                  : 'text-[34px] leading-tight tracking-tight md:text-[38px] lg:text-[42px]'
              }`}
            >
              {t.name}
            </h1>

            <h2
              className="mt-4 text-[17px] font-medium
              leading-7 text-slate-700 dark:text-slate-300"
            >
              {t.title}
            </h2>

            <p className="mt-1 text-[14px] text-muted-foreground">
              {t.university}
            </p>

            <div className="my-5 h-px w-10 bg-slate-400/50" />

            <p
              className="max-w-[470px] text-[15px]
              leading-7 text-muted-foreground"
            >
              {t.description}
            </p>

            {/* Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">

              <Link
                href="/projects"
                className="rounded-md bg-slate-900
                px-5 py-2.5 text-[14px] font-medium
                text-white transition-colors
                hover:bg-slate-700 dark:bg-slate-100
                dark:text-slate-900 dark:hover:bg-slate-300"
              >
                {t.projects}
              </Link>

              <Link
                href="/about"
                className="rounded-md border border-border
                px-5 py-2.5 text-[14px] font-medium
                transition-colors hover:bg-muted"
              >
                {t.about}
              </Link>

            </div>

            {/* Social links */}
            <div
              className="mt-7 flex items-center
              gap-5 text-muted-foreground"
            >
              <a
                href="https://github.com/zahrahajizade"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="transition-colors
                hover:text-foreground"
              >
                <Github size={20} strokeWidth={1.6} />
              </a>

              <Link
                href="/contact"
                aria-label="Contact"
                className="transition-colors
                hover:text-foreground"
              >
                <Mail size={20} strokeWidth={1.6} />
              </Link>
            </div>
          </div>

          {/* Profile photo */}
          <div className="order-1 flex justify-center
            md:order-2 md:justify-end">

            <div
              className="relative aspect-[4/5]
              w-full max-w-[270px] overflow-hidden
              rounded-xl bg-slate-100
              dark:bg-slate-800 lg:max-w-[320px]"
            >
              {!imageError ? (
                <Image
                  src="/images/profile.jpg"
                  alt={t.name}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 85vw, 320px"
                  className="object-cover object-center"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="flex h-full w-full
                  items-center justify-center">
                  <span className="text-5xl font-light
                    text-slate-400">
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
