"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import Image from "next/image";

import {
  Plane,
  Headset,
  CalendarCheck,
  Receipt,
  Hotel,
  ClipboardList,
} from "lucide-react";

const nodes = [
  { name: "Travel Bookings", icon: Plane, x: 50, y: 10 },
  { name: "Customer Support", icon: Headset, x: 84.6, y: 30 },
  { name: "Hotel Operations", icon: Hotel, x: 84.6, y: 70 },
  { name: "Accounts & Billing", icon: Receipt, x: 50, y: 90 },
  { name: "Back-Office Support", icon: ClipboardList, x: 15.4, y: 70 },
  { name: "Reservations", icon: CalendarCheck, x: 15.4, y: 30 },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const pop: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const orchestra: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

export function Features10() {
  const reduce = useReducedMotion();
  const rise = reduce ? fadeIn : fadeUp;
  const appear = reduce ? fadeIn : pop;

  return (
    <section className="relative w-full overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-start"
        >
          <motion.h2
            variants={rise}
            className="max-w-xl text-balance text-3xl font-medium leading-[1.08] tracking-tight text-green-500 sm:text-4xl lg:text-5xl dark:text-white"
          >
            Travel-industry BPO support with operational context
          </motion.h2>

          <motion.p
            variants={rise}
            className="mt-5 max-w-md text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400"
          >
            Our services are built around the practical demands of travel
            businesses, from supplier commission follow-up and accounting
            accuracy to help desk support, back-office administration, and
            website operations. Reliable Services gives your team steady,
            specialized capacity without adding complexity.
          </motion.p>

          <motion.div
            variants={rise}
            className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <p className="inline-flex h-11 items-center justify-center gap-2.5 rounded-full bg-neutral-100 px-5 text-sm text-neutral-600 dark:bg-neutral-900 dark:text-neutral-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              10 Australian Clients Served and Counting
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          role="img"
          aria-label="Service map showing repositories, observability, cloud, alerting, datastores, and CI/CD connected to the Relay hub"
          className="relative mx-auto mb-8 aspect-square w-full max-w-[520px]"
        >
          <motion.svg
            variants={orchestra}
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <motion.circle
              variants={fadeIn}
              cx="50"
              cy="50"
              r="40"
              fill="none"
              vectorEffect="non-scaling-stroke"
              strokeWidth={1}
              className="stroke-neutral-200 dark:stroke-neutral-800"
            />
            <motion.circle
              variants={fadeIn}
              cx="50"
              cy="50"
              r="26"
              fill="none"
              vectorEffect="non-scaling-stroke"
              strokeWidth={1}
              strokeDasharray="0.3 2.4"
              strokeLinecap="round"
              className="stroke-neutral-300 dark:stroke-neutral-700"
            />
            {nodes.map((node) => (
              <motion.line
                key={node.name}
                variants={draw}
                x1="50"
                y1="50"
                x2={node.x}
                y2={node.y}
                vectorEffect="non-scaling-stroke"
                strokeWidth={1.25}
                strokeLinecap="round"
                className="stroke-neutral-200 dark:stroke-neutral-800"
              />
            ))}
          </motion.svg>

          <motion.div
            variants={appear}
            className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.18)] sm:h-28 sm:w-28 dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-none dark:ring-1 dark:ring-white/10">
              <Image
                src="/reliableserviceslogo.png"
                alt="Reliable Business Services Logo"
                width={64}
                height={64}
                className="h-10 w-10 object-contain sm:h-11 sm:w-11"
                priority
              />

              <span className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2 text-[13px] font-medium text-neutral-950 dark:bg-neutral-950 dark:text-white">
                RBPOS
              </span>
            </div>
          </motion.div>

          {nodes.map((node) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.name}
                variants={appear}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-neutral-200 bg-white transition-colors duration-200 hover:border-neutral-300 sm:h-16 sm:w-16 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600">
                    <Icon
                      className="h-6 w-6 text-neutral-700 sm:h-7 sm:w-7 dark:text-neutral-300"
                      strokeWidth={1.5}
                    />
                  </div>
                  <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-1.5 text-[13px] text-neutral-500 dark:bg-neutral-950 dark:text-neutral-400">
                    {node.name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Features10;
