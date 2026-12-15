"use client";

import { useId } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const buildHalftone = () => {
  const rand = mulberry32(7);
  const size = 360;
  const step = 12;

  const colors = ["#FACC15", "#3B82F6", "#22C55E"];

  const dots: {
    x: number;
    y: number;
    r: number;
    o: number;
    color: string;
  }[] = [];

  for (let y = step / 2; y < size; y += step) {
    for (let x = step / 2; x < size; x += step) {
      const density = Math.max(0, 1 - Math.hypot(x, y) / size);
      if (rand() > density * 1.15) continue;

      dots.push({
        x: Math.round((x + (rand() - 0.5) * 6) * 10) / 10,
        y: Math.round((y + (rand() - 0.5) * 6) * 10) / 10,
        r: Math.round((0.7 + density * 2.1 + rand() * 0.4) * 100) / 100,
        o: Math.round((0.3 + density * 0.55) * 100) / 100,
        color: colors[Math.floor(rand() * colors.length)],
      });
    }
  }

  return dots;
};

const halftoneDots = buildHalftone();

const panel: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const field: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const HalftoneField = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 360 360" aria-hidden="true" className={className}>
    {halftoneDots.map((dot, i) => (
      <circle
        key={i}
        cx={dot.x}
        cy={dot.y}
        r={dot.r}
        opacity={dot.o}
        fill={dot.color}
      />
    ))}
  </svg>
);

export default function Mission() {
  const id = useId();
  const reduceMotion = useReducedMotion();

  const still: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.6 } },
  };

  const reveal = reduceMotion ? still : item;

  return (
    <section
      aria-labelledby={`${id}-welcome`}
      className="relative w-full overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          variants={panel}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative overflow-hidden rounded-[2.5rem] border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900"
        >
          {/* Decorative halftone backgrounds */}
          <motion.div
            variants={field}
            className="pointer-events-none absolute -left-10 -top-10 w-40 sm:w-72"
          >
            <HalftoneField className="h-auto w-full opacity-80" />
          </motion.div>

          <motion.div
            variants={field}
            className="pointer-events-none absolute -right-14 -top-14 w-48 sm:w-96"
          >
            <HalftoneField className="h-auto w-full rotate-90" />
          </motion.div>

          <motion.div
            variants={field}
            className="pointer-events-none absolute -bottom-12 -left-12 w-44 sm:w-80"
          >
            <HalftoneField className="h-auto w-full -rotate-90" />
          </motion.div>

          <motion.div
            variants={field}
            className="pointer-events-none absolute -bottom-10 -right-10 w-40 sm:w-72"
          >
            <HalftoneField className="h-auto w-full rotate-180 opacity-70" />
          </motion.div>

          {/* Main Content */}
          <motion.div
            variants={list}
            className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-16 text-center sm:px-12 sm:py-24 lg:py-28"
          >
            {/* Welcome */}
            <motion.h2
              id={`${id}-welcome`}
              variants={reveal}
              className=" text-4xl leading-[1.08] tracking-tight text-neutral-950 text-balance sm:text-5xl md:text-6xl dark:text-white"
            >
              Welcome to Reliable Services
            </motion.h2>

            <motion.p
              variants={reveal}
              className="mt-7 max-w-3xl text-base leading-relaxed text-neutral-600 text-balance sm:text-lg dark:text-neutral-400"
            >
              At Reliable Services, we simplify business operations with expert
              BPO solutions for the travel industry. From accounting,
              bookkeeping, commission chasing, and back-office support, our
              dedicated team keeps things running smoothly so you can focus on
              growing your business.
            </motion.p>

            {/* Divider */}
            <motion.div
              variants={reveal}
              className="my-14 h-1 w-20 rounded-full bg-gradient-to-r from-yellow-400 via-blue-500 to-green-500 sm:my-16"
            />

            {/* Mission and Vision */}
            <div className="grid w-full gap-12 md:grid-cols-2 md:gap-16">
              {/* Mission */}
              <motion.div
                variants={reveal}
                className="flex flex-col items-center"
              >
                <span className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-green-600 dark:text-green-400">
                  Our Purpose
                </span>

                <h3 className=" text-3xl tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
                  Mission
                </h3>

                <p className="mt-6 text-base leading-relaxed text-neutral-600 text-balance sm:text-lg dark:text-neutral-400">
                  To deliver exceptional and professional back-office support
                  services to our travel industry partners through a highly
                  trained and dedicated team, while fostering a safe,
                  supportive, and empowering work environment for our staff.
                </p>
              </motion.div>

              {/* Vision */}
              <motion.div
                variants={reveal}
                className="flex flex-col items-center"
              >
                <span className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-blue-600 dark:text-blue-400">
                  Our Aspiration
                </span>

                <h3 className=" text-3xl tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
                  Vision
                </h3>

                <p className="mt-6 text-base leading-relaxed text-neutral-600 text-balance sm:text-lg dark:text-neutral-400">
                  To be the best outsourcing solution, delivering excellent and
                  personalized customer service through loyal and professional
                  staff.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
