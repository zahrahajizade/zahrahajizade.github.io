
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  { title: 'Skills', href: '/skills' },
  { title: 'Experience', href: '/experience' },
  { title: 'Projects', href: '/projects' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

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
      className="pointer-events-none absolute inset-x-0
      top-0 z-50 px-4 pt-5 sm:pt-6"
    >
      <div className="mx-auto flex max-w-7xl justify-center">

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="pointer-events-auto hidden
          items-center justify-center gap-2
          rounded-full border border-indigo-100
          bg-white px-3 py-2
          shadow-md shadow-indigo-100/40
          md:flex lg:gap-3"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                aria-current={active ? 'page' : undefined}
                className={`relative inline-flex
                items-center justify-center
                whitespace-nowrap rounded-full
                px-5 py-3 text-[14px]
                transition-all duration-300 ease-out
                motion-safe:hover:scale-105
                hover:bg-indigo-50
                hover:text-indigo-700
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-indigo-400
                lg:px-6
                ${
                  active
                    ? 'bg-indigo-50 font-semibold text-indigo-700 motion-safe:scale-105'
                    : 'font-medium text-slate-600'
                }`}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        {/* Mobile navigation */}
        <div
          className="pointer-events-auto flex
          w-full justify-end md:hidden"
        >
          <Sheet
            open={mobileOpen}
            onOpenChange={setMobileOpen}
          >
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation"
                className="h-12 w-12 rounded-full
                border border-indigo-100
                bg-white text-indigo-700
                shadow-md shadow-indigo-100/50
                transition-all duration-300
                hover:bg-white
                hover:text-indigo-800
                motion-safe:hover:scale-105"
              >
                <Menu
                  size={23}
                  strokeWidth={1.7}
                />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[280px] max-w-full
              border-indigo-100 bg-white
              p-6 text-slate-800"
            >
              <div className="mb-8 mt-4">

                <SheetTitle
                  className="text-xl font-semibold
                  tracking-tight text-indigo-700"
                >
                  Navigation
                </SheetTitle>

                <div
                  className="mt-4 h-[2px] w-10
                  rounded-full bg-indigo-400"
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
                      prefetch={true}
                      aria-current={
                        active ? 'page' : undefined
                      }
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl px-5 py-3
                      text-[15px]
                      transition-all duration-300
                      motion-safe:hover:translate-x-1
                      ${
                        active
                          ? 'bg-indigo-50 font-semibold text-indigo-700'
                          : 'font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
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
