"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import { Gem, ShieldCheck, Handshake } from "lucide-react";

const cards = [
  {
    icon: ShieldCheck,
    statement: "Mission",
    description:
      "To deliver exceptional and professional back-office support services to our travel industry partners through a highly trained and dedicated team, while fostering a safe. supportive, and empowering work environment for our staff.",
    surface: "bg-neutral-100 dark:bg-neutral-900",
    heading: "text-neutral-950 dark:text-white",
    body: "text-neutral-600 dark:text-neutral-400",
  },
  {
    icon: Gem,
    statement: "Vision",
    description:
      "To be the best outsourcing solution who delivers excellent and personalized customer service with loyal and professional staff.",
    surface: "bg-neutral-200/70 dark:bg-neutral-800/70",
    heading: "text-neutral-950 dark:text-white",
    body: "text-neutral-600 dark:text-neutral-400",
  },
  {
    icon: Handshake,
    statement: "Operations Partner",
    description:
      "With a strong focus on accuracy, flexibility, and customer service excellence, Reliable BPO Services partners with businesses to manage essential administrative and operational functions while allowing clients to focus on their core business activities. We pride ourselves on building long-term partnerships.",
    surface: "bg-neutral-950 dark:bg-white",
    heading: "text-white dark:text-neutral-950",
    body: "text-neutral-400 dark:text-neutral-600",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export function Features12() {
  const reduce = useReducedMotion();
  const rise = reduce ? fade : fadeUp;

  return (
    <section className="relative w-full overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950">
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-3xl"
        >
          <motion.h2
            variants={rise}
            className="text-balance text-3xl font-medium leading-[1.08] tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl dark:text-white"
          >
            Welcome to Reliable Services
          </motion.h2>

          <motion.p
            variants={rise}
            className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400"
          >
            At Reliable Services, we simplify business operations with expert
            BPO solutions for the travel industry. From accounting, bookkeeping,
            commission chasing, and back-office support, our dedicated team
            keeps things running smoothly so you can focus on growing your
            business.
          </motion.p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-3 lg:gap-6"
        >
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.statement}
                variants={rise}
                className={`flex min-h-[320px] flex-col rounded-2xl p-6 sm:p-8 lg:min-h-[400px] ${card.surface}`}
              >
                <Icon className={`h-7 w-7 ${card.heading}`} strokeWidth={1.5} />

                <div className="mt-auto pt-14 sm:pt-16">
                  <h3
                    className={`text-balance text-2xl font-medium leading-snug tracking-tight lg:text-3xl ${card.heading}`}
                  >
                    {card.statement}
                  </h3>
                  <p
                    className={`mt-4 text-pretty text-sm leading-relaxed sm:text-base ${card.body}`}
                  >
                    {card.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Features12;
