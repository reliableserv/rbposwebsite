"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Handshake,
  Layers3,
  LineChart,
  Settings2,
} from "lucide-react";
import Divider from "../layout/divider";

const differentiators = [
  {
    title: "Travel-industry focused expertise",
    icon: BriefcaseBusiness,
  },
  {
    title: "Cost-effective solutions without compromising quality",
    icon: BadgeCheck,
  },
  {
    title: "Flexible and scalable support models",
    icon: Layers3,
  },
  {
    title: "Reliable operational and administrative support",
    icon: CheckCircle2,
  },
  {
    title: "Strong focus on efficiency, accuracy, and service excellence",
    icon: LineChart,
  },
  {
    title: "Partnership-driven approach tailored to your business needs",
    icon: Handshake,
  },
  {
    title: "System adaptable",
    icon: Settings2,
  },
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
          <span className="text-green-500">Trusted</span> outsourcing support
          for travel industry <span className="text-yellow-300">partners</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg"
        >
          We are a trusted and reliable outsourcing solution for travel industry
          partners, delivering accuracy, operational efficiency, and service
          excellence.
        </motion.p>

        <motion.div variants={group} className="mt-20 w-full">
          <motion.div variants={groupItem} className="space-y-3">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-green-600">
              Why Choose Us
            </p>
            <h2 className="text-2xl font-medium tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
              What Makes Us Different
            </h2>
          </motion.div>
        </motion.div>
        <Divider />
        <motion.dl
          variants={group}
          className="mt-16 grid w-full max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {differentiators.map((differentiator) => {
            const Icon = differentiator.icon;

            return (
              <motion.div
                key={differentiator.title}
                variants={groupItem}
                className="flex flex-col items-center gap-4 rounded-2xl bg-neutral-50 px-6 py-8 text-center transition-colors hover:bg-neutral-100 dark:bg-neutral-900 dark:hover:bg-neutral-800"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600 dark:bg-green-500/10 dark:text-green-400">
                  <Icon size={24} strokeWidth={1.8} />
                </div>

                <h3 className="max-w-[220px] text-sm font-medium leading-relaxed text-neutral-800 dark:text-neutral-200">
                  {differentiator.title}
                </h3>
              </motion.div>
            );
          })}
        </motion.dl>
      </motion.div>
    </section>
  );
}

export default Hero20;
