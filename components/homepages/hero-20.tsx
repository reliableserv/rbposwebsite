"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

const wordmarks = [
  {
    name: "Halcyon",
    className: "font-serif text-lg italic tracking-tight sm:text-xl",
  },
  {
    name: "VERTEX",
    className: "text-sm font-semibold tracking-[0.3em] sm:text-base",
  },
  {
    name: "loopwork",
    className: "text-lg font-medium tracking-tighter sm:text-xl",
  },
  {
    name: "Nimbus",
    className: "text-lg font-medium tracking-tight sm:text-xl",
  },
  {
    name: "FORMA",
    className: "text-base font-medium tracking-widest sm:text-lg",
  },
  {
    name: "arcline",
    className: "font-mono text-base tracking-tight sm:text-lg",
  },
];

const metrics = [
  { value: "4.2B", label: "Events processed daily" },
  { value: "38ms", label: "Median query time" },
  { value: "99.99%", label: "Uptime last 12 months" },
  { value: "3,100+", label: "Teams on Meridian" },
];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const headline: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const group: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05 },
  },
};

const groupItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero20() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-screen w-full items-start overflow-hidden bg-white px-4 py-16 dark:bg-neutral-950 sm:px-6 sm:py-20 lg:items-center lg:px-8">
      <motion.div
        variants={container}
        initial={reduceMotion ? false : "hidden"}
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center text-center"
      >
        <motion.h1
          variants={headline}
          className="max-w-4xl text-5xl font-medium leading-[0.95] tracking-[-0.04em] text-neutral-950 dark:text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Answers, not dashboards.
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg"
        >
          Meridian reads your product data and surfaces the few decisions that
          matter: every morning, for every team.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
        >
          <button
            type="button"
            className="group inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-medium text-white transition-[background-color,transform] duration-200 hover:bg-neutral-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950 sm:w-auto"
          >
            Start free
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </button>
          <button
            type="button"
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white px-6 text-sm font-medium text-neutral-950 transition-[background-color,transform] duration-200 hover:bg-neutral-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-900 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950 sm:w-auto"
          >
            See a live board
          </button>
        </motion.div>

        <motion.div variants={group} className="mt-20 w-full">
          <motion.p
            variants={groupItem}
            className="text-sm text-neutral-500 dark:text-neutral-400"
          >
            Trusted by data teams at
          </motion.p>
          <div className="mx-auto mt-7 flex max-w-4xl flex-wrap items-baseline justify-center gap-x-10 gap-y-4 sm:gap-x-12 sm:[mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]">
            {wordmarks.map((mark) => (
              <motion.span
                key={mark.name}
                variants={groupItem}
                className={`select-none text-neutral-500 dark:text-neutral-400 ${mark.className}`}
              >
                {mark.name}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.dl
          variants={group}
          className="mt-16 grid w-full max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={groupItem}
              className="flex flex-col-reverse items-center justify-end gap-1.5 rounded-2xl bg-neutral-50 px-4 py-6 text-center sm:py-8 dark:bg-neutral-900"
            >
              <dt className="text-sm text-neutral-500 dark:text-neutral-400">
                {metric.label}
              </dt>
              <dd className="text-3xl font-medium tabular-nums tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                {metric.value}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}

export default Hero20;
