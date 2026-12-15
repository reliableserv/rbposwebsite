"use client";

import { Github, Linkedin, Twitter, Youtube } from "lucide-react";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950";

export function Footer5() {
  return (
    <section className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-950">
      <div className="max-w-[1400px] mx-auto w-full flex flex-col items-center">
        <div className="relative w-full overflow-hidden rounded-2xl bg-neutral-950 p-8 sm:rounded-3xl sm:p-12 lg:p-16 dark:bg-neutral-900 dark:ring-1 dark:ring-white/10">
          <div className="absolute inset-0 flex flex-row items-end justify-center pointer-events-none">
            {Array.from({ length: 9 }).map((_, i) => {
              const distFromCenter = Math.abs(i - 4);
              const height = Math.max(20, 90 - distFromCenter * 15);
              const opacity = Math.max(0.1, 1.0 - distFromCenter * 0.2);

              return (
                <div
                  key={i}
                  className="flex-1 relative"
                  style={{
                    height: `${height}%`,
                    background: `linear-gradient(to top, rgba(255,255,255,${opacity * 0.1}) 0%, rgba(255,255,255,0) 100%)`,
                  }}
                />
              );
            })}
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
            <div className="flex flex-col space-y-6 sm:space-y-8">
              <div className="flex items-center gap-2">
                <img
                  src="/mock-logos/featherdev.svg"
                  alt="FeatherDev"
                  width={160}
                  height={40}
                  className="h-10 w-auto invert"
                />
              </div>

              <p className="max-w-sm text-base leading-relaxed text-neutral-300 sm:text-lg">
                FeatherDev is a React component library that provides a set of
                pre-built UI components for building modern web applications.
                Trusted by over 10,000 companies worldwide.
              </p>

              <div className="flex items-center gap-3">
                {[
                  { icon: Github, label: "GitHub" },
                  { icon: Twitter, label: "Twitter" },
                  { icon: Linkedin, label: "LinkedIn" },
                  { icon: Youtube, label: "YouTube" },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20 ${focusRing}`}
                    aria-label={label}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-12 lg:gap-16">
              <div className="flex flex-col space-y-4">
                <h3 className="text-sm font-medium text-white sm:text-base">
                  Product
                </h3>
                <ul className="space-y-3">
                  {[
                    "Features",
                    "Integrations",
                    "Pricing",
                    "Updates",
                    "Roadmap",
                    "Enterprise",
                  ].map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className={`rounded-sm text-neutral-400 transition-colors duration-200 hover:text-white ${focusRing}`}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col space-y-4">
                <h3 className="text-sm font-medium text-white sm:text-base">
                  Company
                </h3>
                <ul className="space-y-3">
                  {[
                    "About us",
                    "Careers",
                    "Contact",
                    "Press kit",
                    "Partners",
                  ].map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className={`rounded-sm text-neutral-400 transition-colors duration-200 hover:text-white ${focusRing}`}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col space-y-4">
                <h3 className="text-sm font-medium text-white sm:text-base">
                  Resources
                </h3>
                <ul className="space-y-3">
                  {[
                    "Documentation",
                    "API reference",
                    "Help center",
                    "Blog",
                  ].map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className={`rounded-sm text-neutral-400 transition-colors duration-200 hover:text-white ${focusRing}`}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 text-center text-sm text-neutral-500 dark:text-neutral-400">
          © 2026 FeatherDev. All rights reserved.
        </div>
      </div>
    </section>
  );
}

export default Footer5;
