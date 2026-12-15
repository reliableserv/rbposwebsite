"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Customer = {
  name: string;
  mark: ReactNode;
  type: string;
  figure: string;
  result: string;
  href: string;
};

const svg = "h-[1.15em] w-[1.15em] shrink-0";

const customers: Customer[] = [
  {
    name: "Kestrel",
    type: "font-semibold tracking-[-0.03em]",
    figure: "38%",
    result: "less time in planning meetings",
    href: "#",
    mark: (
      <svg viewBox="0 0 24 24" className={svg} fill="currentColor" aria-hidden="true">
        <path d="M3 20h5l7-16h-5z" />
        <path d="M11 20h5l5-11h-5z" />
      </svg>
    ),
  },
  {
    name: "Arbor & Vale",
    type: "font-serif text-[1.08em] font-normal tracking-[-0.01em]",
    figure: "6 weeks",
    result: "to roll out across 40 teams",
    href: "#",
    mark: null,
  },
  {
    name: "nimbus",
    type: "font-mono text-[0.94em] font-medium tracking-[-0.04em]",
    figure: "2.4×",
    result: "more specs reviewed per sprint",
    href: "#",
    mark: (
      <svg viewBox="0 0 24 24" className={svg} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="6" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="12" cy="12" r="3.25" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Quillmark",
    type: "font-semibold tracking-[-0.025em]",
    figure: "11 days",
    result: "faster from spec to release",
    href: "#",
    mark: (
      <svg viewBox="0 0 24 24" className={svg} fill="currentColor" aria-hidden="true">
        <path d="M17.36 4.64A9 9 0 0 0 4.64 17.36Z" />
        <path d="M19.36 6.64A9 9 0 0 1 6.64 19.36Z" />
      </svg>
    ),
  },
  {
    name: "brightwell",
    type: "font-bold tracking-[-0.05em]",
    figure: "94%",
    result: "of roadmap items shipped on time",
    href: "#",
    mark: (
      <svg viewBox="0 0 24 24" className={svg} fill="currentColor" aria-hidden="true">
        <path d="M5 12a7 7 0 0 1 14 0Z" />
        <rect x="2.5" y="14" width="19" height="2.2" rx="1.1" />
        <rect x="7" y="17.6" width="10" height="2.2" rx="1.1" />
      </svg>
    ),
  },
  {
    name: "Hollis",
    type: "font-serif text-[1.14em] font-medium italic tracking-[-0.01em]",
    figure: "1,200",
    result: "planning docs moved in one day",
    href: "#",
    mark: null,
  },
  {
    name: "Tidewater",
    type: "font-medium tracking-[-0.015em]",
    figure: "52%",
    result: "fewer status update requests",
    href: "#",
    mark: (
      <svg viewBox="0 0 24 24" className={svg} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <path d="M2.5 9.5c3.2-3 6.3-3 9.5 0s6.3 3 9.5 0" />
        <path d="M2.5 16c3.2-3 6.3-3 9.5 0s6.3 3 9.5 0" />
      </svg>
    ),
  },
  {
    name: "altamira",
    type: "font-medium tracking-[-0.03em]",
    figure: "$310k",
    result: "saved on tooling in the first year",
    href: "#",
    mark: (
      <svg viewBox="0 0 24 24" className={svg} fill="currentColor" aria-hidden="true">
        <path d="M1.5 19.5 9 6.5l4.6 8L16.5 10l6 9.5Z" />
      </svg>
    ),
  },
];

const textLink =
  "group inline-flex items-center gap-1.5 rounded-full text-sm font-medium text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:text-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950";

const swap =
  "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

export default function Logos2() {
  const id = useId();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const intent = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(intent.current), []);

  const hover = (index: number) => {
    window.clearTimeout(intent.current);
    intent.current = window.setTimeout(() => setActive(index), 120);
  };

  const reveal = (index: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease: EASE, delay: Math.min(index, 6) * 0.06 },
  });

  return (
    <section
      aria-labelledby={id}
      className="relative w-full overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div {...reveal(0)} className="max-w-3xl">
          <h2
            id={id}
            className="text-3xl font-medium leading-[1.08] tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl dark:text-white"
          >
            The number that moved after they switched.
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
            Eight of the 2,400 teams on Fernhill, each with the result they
            tracked through their first quarter.
          </p>
          <a href="#" className={`${textLink} mt-5`}>
            Read the customer stories
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </a>
        </motion.div>

        <motion.ul
          {...reveal(1)}
          onPointerLeave={() => window.clearTimeout(intent.current)}
          className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 lg:grid-cols-4"
        >
          {customers.map((customer, index) => (
            <li key={customer.name} className="overflow-hidden rounded-2xl bg-neutral-50 dark:bg-neutral-900">
              <a
                href={customer.href}
                data-active={active === index ? "true" : undefined}
                onPointerEnter={() => hover(index)}
                onFocus={() => {
                  window.clearTimeout(intent.current);
                  setActive(index);
                }}
                className="group relative flex h-44 cursor-pointer flex-col rounded-2xl items-center justify-center gap-5 px-4 text-center transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-950 sm:h-48 lg:h-56 lg:gap-0 lg:data-[active=true]:bg-neutral-100 dark:focus-visible:ring-white dark:lg:data-[active=true]:bg-neutral-800/70"
              >
                <span
                  className={`${swap} inline-flex items-center gap-2 whitespace-nowrap text-[17px] leading-none text-neutral-950 sm:text-[19px] lg:text-neutral-600 lg:group-data-[active=true]:-translate-y-10 lg:group-data-[active=true]:text-neutral-950 dark:text-white dark:lg:text-neutral-400 dark:lg:group-data-[active=true]:text-white`}
                >
                  {customer.mark}
                  <span className={customer.type}>{customer.name}</span>
                </span>
                <span
                  className={`${swap} flex flex-col items-center gap-1 lg:absolute lg:inset-x-6 lg:top-1/2 lg:translate-y-1 lg:opacity-0 lg:group-data-[active=true]:translate-y-[-0.75rem] lg:group-data-[active=true]:opacity-100`}
                >
                  <span className="text-2xl font-medium tracking-tight text-neutral-950 tabular-nums sm:text-3xl lg:text-4xl dark:text-white">
                    {customer.figure}
                  </span>
                  <span className="text-sm text-neutral-500 lg:mt-1">
                    {customer.result}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className={`${swap} absolute right-5 top-5 hidden h-4 w-4 text-neutral-950 opacity-0 lg:block lg:group-data-[active=true]:opacity-100 dark:text-white`}
                />
              </a>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
