"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { clients } from "@/data/home-data";
import Divider from "../layout/divider";

export default function Logos2() {
  const id = useId();
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby={id}
      className="relative w-full overflow-hidden bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <h2
            id={id}
            className="text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl dark:text-white"
          >
            We're More Than Just a Partner to Our Clients. We Treat Them Like
            Family
          </h2>

          <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
            Trusted by travel industry partners who rely on our back-office and
            customer support expertise.
          </p>

          <div className="mt-6 flex justify-center">
            <Divider />
          </div>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 items-center gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-5"
        >
          {clients.map((client) => (
            <li
              key={client.name}
              className="flex h-24 items-center justify-center"
            >
              <div className="flex h-20 w-full max-w-[190px] items-center justify-center rounded-xl bg-neutral-200 p-4 dark:bg-neutral-800">
                <Image
                  src={client.src}
                  alt={`${client.name} logo`}
                  width={200}
                  height={100}
                  className="h-auto max-h-14 w-auto max-w-[160px] object-contain"
                />
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
