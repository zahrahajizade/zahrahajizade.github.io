
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  motion,
  useReducedMotion,
} from 'framer-motion';

import { Menu } from 'lucide-react';

import { Button } from '@/components/ui/button';

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet';

const navItems = [
  { title: 'Home', href: '/' },
  { title: 'Education', href: '/education' },
  { title: 'Research', href: '/research' },
  { title: 'Articles', href: '/articles' },
  { title: 'Projects', href: '/projects' },
  { title: 'Experience', href: '/experience' },
  { title: 'Skills', href: '/skills' },
];

export function Navbar() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);

  const reduceMotion = useReducedMotion();

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }

    return (
      pathname === href ||
      pathname === `${href}/` ||
      pathname.startsWith(`${href}/`)
    );
  };

  return (
    <header
      lang="en"
      dir="ltr"
      className="pointer-events-none absolute
      inset-x-0 top-0 z-50
      px-4 pt-5 sm:pt-6"
    >
      <div
        className="mx-auto flex
        max-w-7xl justify-center"
      >
        {/* Desktop navigation */}

        <nav
          aria-label="Main navigation"
          className="zh-navbar-entrance
          pointer-events-auto hidden
          items-center justify-center
          gap-1 lg:gap-2
          rounded-full
          border border-indigo-100
          bg-white px-3 py-2
          shadow-md shadow-indigo-100/40
          md:flex"
        >
          {navItems.map((item, index) => {
            const active = isActive(item.href);

            return (
              <div
                key={item.href}
                className="zh-navbar-item"
                style={{
                  animationDelay: `${280 + index * 70}ms`,
                }}
              >
                <Link
                  href={item.href}
                  prefetch={true}
                  aria-current={
                    active ? 'page' : undefined
                  }
                  className={`group relative
                  inline-flex items-center
                  justify-center
                  whitespace-nowrap
                  rounded-full
                  px-3 py-3
                  text-[13px]
                  lg:px-5 lg:text-[14px]
                  xl:px-6
                  transition-colors
                  duration-300 ease-out
                  hover:text-indigo-700
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-indigo-400
                  focus-visible:ring-offset-2
                  ${
                    active
                      ? 'font-semibold text-indigo-700'
                      : 'font-medium text-slate-600'
                  }`}
                >
                  {/* Animated active indicator */}

                  {active && (
                    <motion.span
                      layoutId="zh-active-navigation"
                      aria-hidden="true"
                      className="pointer-events-none
                      absolute inset-0
                      rounded-full
                      bg-indigo-50"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              type: 'spring',
                              stiffness: 380,
                              damping: 32,
                              mass: 0.8,
                            }
                      }
                    />
                  )}

                  {/* Hover background */}

                  {!active && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none
                      absolute inset-0
                      rounded-full
                      bg-indigo-50/80
                      opacity-0
                      transition-opacity
                      duration-300
                      group-hover:opacity-100"
                    />
                  )}

                  {/* Navigation text */}

                  <span
                    className={`relative z-10
                    inline-block
                    transition-transform
                    duration-300 ease-out
                    motion-safe:group-hover:scale-105
                    ${
                      active
                        ? 'motion-safe:scale-105'
                        : ''
                    }`}
                  >
                    {item.title}
                  </span>
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Mobile navigation */}

        <div
          className="pointer-events-auto
          flex w-full justify-end md:hidden"
        >
          <Sheet
            open={mobileOpen}
            onOpenChange={setMobileOpen}
          >
            {/* Animated mobile menu button */}

            <div className="zh-mobile-entrance">
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation"
                  className="group
                  h-12 w-12 rounded-full
                  border border-indigo-100
                  bg-white text-indigo-700
                  shadow-md
                  shadow-indigo-100/50
                  transition-all
                  duration-300 ease-out
                  hover:bg-white
                  hover:text-indigo-800
                  hover:border-indigo-300
                  hover:shadow-lg
                  hover:shadow-indigo-200/50
                  motion-safe:hover:scale-105
                  focus-visible:ring-2
                  focus-visible:ring-indigo-400"
                >
                  <Menu
                    size={23}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="transition-transform
                    duration-300
                    motion-safe:group-hover:scale-105"
                  />
                </Button>
              </SheetTrigger>
            </div>

            {/* Mobile menu panel */}

            <SheetContent
              side="right"
              className="w-[280px] max-w-full
              overflow-y-auto
              border-indigo-100
              bg-white p-6
              text-slate-800"
            >
              {/* Mobile navigation title */}

              <div className="mb-8 mt-4">
                <SheetTitle
                  className="zh-mobile-title
                  text-xl font-semibold
                  tracking-tight
                  text-indigo-700"
                >
                  Navigation
                </SheetTitle>

                <div
                  aria-hidden="true"
                  className="zh-mobile-divider
                  mt-4 h-[2px] w-10
                  rounded-full
                  bg-indigo-400"
                />
              </div>

              {/* Animated mobile menu items */}

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-3"
              >
                {navItems.map((item, index) => {
                  const active = isActive(item.href);

                  return (
                    <div
                      key={item.href}
                      className="zh-mobile-item"
                      style={{
                        animationDelay:
                          `${120 + index * 65}ms`,
                      }}
                    >
                      <Link
                        href={item.href}
                        prefetch={true}
                        aria-current={
                          active ? 'page' : undefined
                        }
                        onClick={() =>
                          setMobileOpen(false)
                        }
                        className={`block
                        rounded-xl
                        px-5 py-3
                        text-[15px]
                        transition-all
                        duration-300 ease-out
                        motion-safe:hover:translate-x-1
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-indigo-400
                        ${
                          active
                            ? 'bg-indigo-50 font-semibold text-indigo-700'
                            : 'font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
                        }`}
                      >
                        {item.title}
                      </Link>
                    </div>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Animation styles */}

      <style>{`
        /* Desktop navbar entrance */

        @keyframes zhNavbarDown {
          0% {
            opacity: 0;
            transform: translateY(-55px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .zh-navbar-entrance {
          animation:
            zhNavbarDown 0.6s
            cubic-bezier(0.22, 1, 0.36, 1)
            backwards;
        }

        /* Staggered desktop menu items */

        @keyframes zhNavbarItemReveal {
          0% {
            opacity: 0;
            transform: translateY(-7px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .zh-navbar-item {
          animation:
            zhNavbarItemReveal 0.4s
            cubic-bezier(0.22, 1, 0.36, 1)
            backwards;
        }

        /* Mobile menu button entrance */

        @keyframes zhMobileEntrance {
          0% {
            opacity: 0;
            transform: translateY(-35px) scale(0.95);
          }

          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .zh-mobile-entrance {
          animation:
            zhMobileEntrance 0.6s
            cubic-bezier(0.22, 1, 0.36, 1)
            backwards;
        }

        /* Mobile navigation title */

        @keyframes zhMobileTitleReveal {
          from {
            opacity: 0;
            transform: translateY(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .zh-mobile-title {
          animation:
            zhMobileTitleReveal 0.45s
            cubic-bezier(0.22, 1, 0.36, 1)
            0.08s backwards;
        }

        /* Animated mobile divider */

        @keyframes zhMobileLine {
          from {
            opacity: 0;
            transform: scaleX(0);
          }

          to {
            opacity: 1;
            transform: scaleX(1);
          }
        }

        .zh-mobile-divider {
          transform-origin: left center;

          animation:
            zhMobileLine 0.45s
            cubic-bezier(0.22, 1, 0.36, 1)
            0.15s backwards;
        }

        /* Staggered mobile navigation */

        @keyframes zhMobileItemReveal {
          0% {
            opacity: 0;
            transform: translateX(14px);
          }

          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .zh-mobile-item {
          animation:
            zhMobileItemReveal 0.4s
            cubic-bezier(0.22, 1, 0.36, 1)
            backwards;
        }

        /* Keyboard accessibility */

        .zh-navbar-entrance:focus-within,
        .zh-navbar-item:focus-within,
        .zh-mobile-entrance:focus-within,
        .zh-mobile-item:focus-within {
          animation: none;
          opacity: 1;
          transform: none;
        }

        /* Reduced motion support */

        @media (prefers-reduced-motion: reduce) {
          .zh-navbar-entrance,
          .zh-navbar-item,
          .zh-mobile-entrance,
          .zh-mobile-title,
          .zh-mobile-divider,
          .zh-mobile-item {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </header>
  );
}
