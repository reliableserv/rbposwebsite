"use client";

import { useId, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  UserRound,
  ShieldCheck,
  Lightbulb,
  Sprout,
  Users,
  Handshake,
  type LucideIcon,
} from "lucide-react";
import Divider from "../layout/divider";

interface TeamValue {
  id: number;
  label: string;
  icon: LucideIcon;
  description: string;
}

const teamValues: TeamValue[] = [
  {
    id: 1,
    label: "Customer Focus",
    icon: UserRound,
    description:
      "We put our customers at the heart of everything we do. We listen, understand their needs, and deliver meaningful solutions that create lasting value.",
  },
  {
    id: 2,
    label: "Accountability & Ownership",
    icon: ShieldCheck,
    description:
      "We take responsibility for our actions, decisions, and results. We own our commitments and consistently strive to deliver our best.",
  },
  {
    id: 3,
    label: "Innovation & Creativity",
    icon: Lightbulb,
    description:
      "We embrace new ideas, think beyond limitations, and continuously explore better ways to solve problems and create opportunities.",
  },
  {
    id: 4,
    label: "Growth",
    icon: Sprout,
    description:
      "We believe in continuous learning and improvement. We encourage personal and professional development to help everyone reach their full potential.",
  },
  {
    id: 5,
    label: "Team Work",
    icon: Users,
    description:
      "We achieve more together. Through collaboration, mutual respect, and shared goals, we build a supportive environment where everyone can succeed.",
  },
  {
    id: 6,
    label: "Honesty & Integrity",
    icon: Handshake,
    description:
      "We act with honesty, transparency, and fairness in everything we do. We build trust through our words, actions, and commitment to doing what is right.",
  },
];

export function Showcase1() {
  const id = useId();
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState(1);

  const activeItem = teamValues.find((item) => item.id === activeId);

  const ActiveIcon = activeItem?.icon;

  return (
    <section
      aria-labelledby={id}
      className="relative flex min-h-[var(--rb-section-min-h,100vh)] w-full items-start overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:items-center lg:px-8 lg:py-32 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <h2
          id={id}
          className="mb-12 text-3xl font-semibold tracking-tight text-yellow-300 sm:text-4xl lg:text-5xl dark:text-white"
        >
          Our Values
        </h2>

        <Divider />

        <div className="grid grid-cols-1 gap-2 lg:grid-cols-[1fr_600px] lg:gap-16 xl:gap-20">
          {/* Values List */}
          <div className="relative flex flex-col">
            {teamValues.map((item, index) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-pressed={activeId === item.id}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                  delay: index * 0.06,
                }}
                className="relative w-full cursor-pointer rounded-2xl py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 sm:py-8 dark:focus-visible:ring-white"
              >
                {activeId === item.id && (
                  <motion.div
                    layoutId={`${id}-active-background`}
                    className="absolute inset-0 rounded-2xl bg-blue-500 dark:bg-white"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 300,
                            damping: 30,
                          }
                    }
                  />
                )}

                <div className="relative flex items-center justify-between gap-4 px-4 sm:px-6">
                  <div className="flex min-w-0 items-center gap-4">
                    <item.icon
                      className={`h-6 w-6 shrink-0 ${
                        activeId === item.id
                          ? "text-white dark:text-neutral-950"
                          : "text-neutral-500 dark:text-neutral-400"
                      }`}
                      strokeWidth={1.7}
                    />

                    <h3
                      className={`truncate text-xl font-medium tracking-tight sm:text-2xl md:text-3xl ${
                        activeId === item.id
                          ? "text-white dark:text-neutral-950"
                          : "text-neutral-950 dark:text-white"
                      }`}
                    >
                      {item.label}
                    </h3>
                  </div>

                  {activeId === item.id && (
                    <motion.div
                      layoutId={`${id}-active-indicator`}
                      className="absolute right-4 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-white sm:right-6 dark:bg-neutral-950"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 200,
                              damping: 25,
                            }
                      }
                    />
                  )}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Active Value Preview */}

          {/* Active Value Description */}
          <div className="relative order-first mb-4 flex min-h-[300px] w-full items-center justify-center overflow-hidden rounded-2xl bg-neutral-100 p-8 sm:min-h-[400px] sm:p-12 lg:order-0 lg:mb-0 lg:h-full dark:bg-neutral-900">
            <AnimatePresence mode="wait" initial={false}>
              {activeItem && ActiveIcon && (
                <motion.div
                  key={activeItem.id}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex max-w-lg flex-col items-start gap-6"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-300 dark:bg-white">
                    <ActiveIcon
                      className="h-8 w-8 text-white dark:text-neutral-950"
                      strokeWidth={1.5}
                    />
                  </div>

                  <div className="space-y-4">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                      What We Believe
                    </p>

                    <h3 className="text-3xl font-semibold tracking-tight text-green-500 sm:text-4xl dark:text-white">
                      {activeItem.label}
                    </h3>

                    <p className="text-base leading-8 text-neutral-600 sm:text-lg dark:text-neutral-400">
                      {activeItem.description}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Showcase1;
