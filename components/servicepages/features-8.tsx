"use client";

import { motion, useReducedMotion } from "motion/react";
import { BadgeCheck, Globe2, Layers3, ShieldCheck } from "lucide-react";
import Divider from "../layout/divider";
import Image from "next/image";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const items = [
  {
    Icon: BadgeCheck,
    title: "Proven Expertise & Efficiency",
    description:
      "Specialist support teams that help travel businesses work faster, cleaner, and with fewer operational gaps.",
  },
  {
    Icon: Globe2,
    title: "Industry-Specific Knowledge",
    description:
      "Support shaped around travel workflows, booking systems, commissions, accounts, and supplier processes.",
  },
  {
    Icon: Layers3,
    title: "Reliable & Scalable Solutions",
    description:
      "Flexible capacity that can expand with seasonal demand, new clients, and evolving back-office needs.",
  },
  {
    Icon: ShieldCheck,
    title: "Trusted by Businesses Worldwide",
    description:
      "A dependable offshore partner for international travel teams that need accuracy, care, and consistency.",
  },
] as const;

export default function Features8() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[var(--rb-section-min-h,100vh)] w-full items-center justify-center overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center">
        {/* Business Logo */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-16 flex justify-center"
        >
          <Image
            src="/reliableserviceslogo.png"
            alt="Reliable Services Business Logo"
            width={220}
            height={100}
            priority
            className="h-auto w-[180px] object-contain sm:w-[220px]"
          />
        </motion.div>
        <ul className="grid w-full grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 sm:gap-8">
          {items.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                ease: EASE,
                delay: i * 0.06,
              }}
              className="flex flex-col items-center gap-5 text-center"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-900">
                <item.Icon
                  className="h-6 w-6 text-neutral-800 dark:text-neutral-200"
                  strokeWidth={1.5}
                />
              </span>

              <Divider />

              <h3 className="font-serif text-xl font-normal leading-tight text-neutral-950 sm:text-2xl dark:text-white">
                {item.title}
              </h3>

              <p className="max-w-sm text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                {item.description}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
