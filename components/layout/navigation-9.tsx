"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950";

export default function Navigation9() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Why Choose Us", href: "/why-choose-us" },
    { name: "Legal & Policies", href: "/legal-policies" },
    { name: "Events", href: "/events" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* Fixed Navbar */}
      <header className="fixed inset-x-0 top-0 z-[100] w-full px-4 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1400px]">
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`relative flex items-center justify-between py-1.5 pl-0 pr-0 transition-all duration-300 ease-out ${
              scrolled
                ? "rounded-[26px] border border-neutral-200 bg-white/80 pl-4 pr-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.18)] backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-900/80 dark:shadow-none"
                : "rounded-none border border-transparent bg-white/0 dark:bg-neutral-950/0"
            }`}
          >
            {/* Logo */}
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

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-8 px-4 md:flex">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`rounded-full text-sm font-medium text-neutral-600 transition-colors duration-200 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white ${focusRing}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5">
              <Link
                href="/contact"
                className={`hidden h-10 items-center rounded-full bg-blue-600 px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700 active:scale-[0.98] sm:inline-flex dark:bg-blue-500 dark:hover:bg-blue-600 ${focusRing}`}
              >
                Contact us
              </Link>

              {/* Mobile Menu Toggle */}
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

          {/* Mobile Menu */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                  duration: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-2 flex flex-col gap-1 rounded-[24px] border border-neutral-200 bg-white p-2 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.18)] md:hidden dark:border-neutral-800 dark:bg-neutral-900"
              >
                {links.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-[16px] px-3 py-2.5 text-sm font-medium text-neutral-600 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white ${focusRing}`}
                  >
                    {link.name}
                  </Link>
                ))}

                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className={`mt-1 flex h-11 w-full items-center justify-center rounded-full bg-neutral-950 px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 ${focusRing}`}
                >
                  Contact us
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Prevent content from going underneath fixed navbar */}
      <div aria-hidden="true" className="h-[76px]" />
    </>
  );
}
