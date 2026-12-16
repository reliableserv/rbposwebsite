"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950";

export default function Navigation9() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const links = [
    "Home",
    "Services",
    "About",
    "Legal & Policies",
    "Why Choose Us",
    "Events",
  ];

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full bg-white dark:bg-neutral-950">
      <div ref={sentinelRef} aria-hidden="true" className="h-px w-full" />
      <div className="w-full pt-4">
        <div className="sticky top-4 z-40 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1400px]">
            <motion.nav
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex items-center justify-between py-1.5 pl-0 pr-0 transition-[background-color,backdrop-filter,border-color,box-shadow,border-radius,padding-left,padding-right] duration-300 ease-out ${
                scrolled
                  ? "rounded-[26px] border border-neutral-200 bg-white/80 pl-4! pr-1.5! shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.18)] backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-900/80 dark:shadow-none"
                  : "rounded-none border border-transparent bg-transparent"
              }`}
            >
              <Link
                href="/"
                className="flex items-center rounded-full px-3 py-1.5 transition-colors hover:bg-slate-100/90"
              >
                <Image
                  src="/rs-logo-1.webp"
                  alt="Reliable Services"
                  width={180}
                  height={48}
                  priority
                  className="h-10 w-auto md:h-11"
                />
              </Link>

              <div className="hidden items-center gap-8 px-4 md:flex">
                {links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className={`rounded-full text-sm font-medium text-neutral-600 transition-colors duration-200 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white ${focusRing}`}
                  >
                    {link}
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  className={`hidden h-10 cursor-pointer items-center rounded-full bg-blue-600 px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700 active:scale-[0.98] sm:inline-flex dark:bg-blue-500 dark:text-white dark:hover:bg-blue-600 ${focusRing}`}
                >
                  Contact us
                </button>
                <button
                  type="button"
                  onClick={() => setOpen((v) => !v)}
                  className={`grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-neutral-200 text-neutral-950 transition-colors duration-200 hover:bg-neutral-50 md:hidden dark:border-neutral-800 dark:text-white dark:hover:bg-neutral-900 ${focusRing}`}
                  aria-label="Toggle menu"
                  aria-expanded={open}
                >
                  {open ? (
                    <X className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <Menu className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </motion.nav>

            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-2 flex flex-col gap-1 rounded-[24px] border border-neutral-200 bg-white p-2 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.18)] md:hidden dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none"
                >
                  {links.map((l) => (
                    <a
                      key={l}
                      href="#"
                      className={`rounded-[16px] px-3 py-2.5 text-sm font-medium text-neutral-600 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white ${focusRing}`}
                    >
                      {l}
                    </a>
                  ))}
                  <button
                    type="button"
                    className={`mt-1 h-11 w-full cursor-pointer rounded-full bg-neutral-950 px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 ${focusRing}`}
                  >
                    Contact us
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div aria-hidden="true" className="h-[var(--rb-section-min-h,100vh)]" />
      </div>
    </section>
  );
}
