
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';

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
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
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
      border-b transition-all duration-300
      ${
        isScrolled
          ? 'border-indigo-100 bg-white/95 backdrop-blur-md shadow-sm'
          : 'border-slate-200/60 bg-[#f8fafc]/95'
      }`}
    >
      <div
        className="relative mx-auto flex h-[72px]
        max-w-7xl items-center justify-center
        px-5 sm:px-8 lg:px-12"
      >

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center
          justify-center gap-9 md:flex lg:gap-12"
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
                py-3 text-[15px]
                transition-all duration-300 ease-out
                motion-safe:hover:scale-110
                hover:text-indigo-600
                ${
                  active
                    ? 'motion-safe:scale-105 font-semibold text-indigo-700'
                    : 'font-medium text-slate-600'
                }`}
              >
                {item.title}

                {/* Animated underline */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1
                  left-0 right-0 h-[2px]
                  origin-center rounded-full
                  bg-gradient-to-r
                  from-indigo-500 to-violet-500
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

        {/* Mobile navigation */}
        <div className="flex w-full justify-end md:hidden">
          <Sheet
            open={mobileOpen}
            onOpenChange={setMobileOpen}
          >
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation"
                className="rounded-lg text-indigo-600
                transition-colors hover:bg-indigo-50"
              >
                <Menu size={24} strokeWidth={1.7} />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[280px] max-w-full
              bg-white p-6 text-slate-800"
            >
              <div className="mb-8 mt-4">
                <h2
                  className="text-xl font-semibold
                  text-indigo-700"
                >
                  Navigation
                </h2>

                <div
                  className="mt-4 h-px w-full
                  bg-slate-200"
                />
              </div>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-3"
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
                      text-[15px]
                      transition-all duration-300
                      ${
                        active
                          ? 'bg-indigo-50 font-semibold text-indigo-700'
                          : 'font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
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
    </header>
  );
}
