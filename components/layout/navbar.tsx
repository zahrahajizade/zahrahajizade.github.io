
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Menu, Sun, Moon } from 'lucide-react';

import { Button } from '@/components/ui/button';

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';

const navItems = [
  { title: 'Home', href: '/' },
  { title: 'Education', href: '/education' },
  { title: 'Skills', href: '/skills' },
  { title: 'Experience', href: '/experience' },
  { title: 'Projects', href: '/projects' },
];

export function Navbar() {
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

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
      className={`fixed inset-x-0 top-0 z-50
      border-b transition-all duration-300 ${
        isScrolled
          ? 'border-indigo-500/10 bg-background/95 backdrop-blur-md'
          : 'border-transparent bg-background/95'
      }`}
    >
      <div
        className="mx-auto flex h-16 max-w-7xl
        items-center justify-between gap-5
        px-5 sm:px-8 lg:px-12"
      >

        {/* Personal logo */}
        <Link
          href="/"
          aria-label="Zahra Hajizadeh - Home"
          className="shrink-0 text-[27px]
          font-bold tracking-tight
          text-indigo-700 dark:text-indigo-300
          transition-all duration-300 ease-out
          motion-safe:hover:scale-105
          hover:text-indigo-500"
        >
          ZH<span className="text-indigo-500">.</span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center
          gap-7 md:flex lg:gap-9"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`group relative inline-flex
                items-center whitespace-nowrap
                py-2 text-[14px]
                transition-all duration-300 ease-out
                motion-safe:hover:scale-105
                hover:text-indigo-600
                dark:hover:text-indigo-300
                ${
                  active
                    ? 'motion-safe:scale-105 font-semibold text-indigo-700 dark:text-indigo-300'
                    : 'font-medium text-slate-600 dark:text-slate-400'
                }`}
              >
                {item.title}

                {/* Animated underline */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0
                  left-0 right-0 h-[2px]
                  origin-center rounded-full
                  bg-indigo-500
                  transition-transform duration-300
                  ease-out
                  ${
                    active
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right-side controls */}
        <div className="flex shrink-0 items-center gap-3">

          {/* Light / dark mode */}
          <button
            type="button"
            aria-label="Toggle color theme"
            title="Toggle color theme"
            disabled={!mounted}
            onClick={() =>
              setTheme(
                resolvedTheme === 'dark'
                  ? 'light'
                  : 'dark'
              )
            }
            className="flex h-9 w-9 items-center
            justify-center rounded-full
            text-indigo-600 dark:text-indigo-300
            transition-all duration-300
            hover:bg-indigo-500/10
            motion-safe:hover:scale-110"
          >
            {mounted ? (
              resolvedTheme === 'dark' ? (
                <Sun size={20} strokeWidth={1.7} />
              ) : (
                <Moon size={20} strokeWidth={1.7} />
              )
            ) : (
              <span className="h-5 w-5" />
            )}
          </button>

          {/* Mobile navigation */}
          <div className="md:hidden">
            <Sheet
              open={mobileOpen}
              onOpenChange={setMobileOpen}
            >
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation"
                  className="text-indigo-600
                  dark:text-indigo-300"
                >
                  <Menu size={23} strokeWidth={1.7} />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="w-[280px]
                max-w-full bg-background p-6"
              >

                {/* Mobile logo */}
                <div className="mb-8 mt-2">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="text-3xl font-bold
                    text-indigo-700 dark:text-indigo-300"
                  >
                    ZH.
                  </Link>

                  <p
                    className="mt-2 text-sm
                    text-muted-foreground"
                  >
                    Zahra Hajizadeh
                  </p>
                </div>

                {/* Mobile menu items */}
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-2"
                >
                  {navItems.map((item) => {
                    const active = isActive(item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={
                          active ? 'page' : undefined
                        }
                        onClick={() => setMobileOpen(false)}
                        className={`rounded-lg px-4 py-3
                        text-[15px] transition-all
                        duration-300 ease-out
                        ${
                          active
                            ? 'bg-indigo-500/10 font-semibold text-indigo-700 dark:text-indigo-300'
                            : 'font-medium text-slate-600 dark:text-slate-400 hover:bg-indigo-500/5 hover:text-indigo-600 dark:hover:text-indigo-300'
                        }`}
                      >
                        {item.title}
                      </Link>
                    );
                  })}
                </nav>

              </SheetContent>
            </Sheet>
          </div>

        </div>
      </div>
    </header>
  );
}
