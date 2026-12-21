"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero11() {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 dark:bg-neutral-950">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="mb-12 flex flex-col items-start text-left sm:mb-16 sm:items-center sm:text-center lg:mb-20">
          <motion.h1
            {...rise(0.08)}
            className="max-w-4xl text-balance text-4xl font-medium leading-[1.04] tracking-tight text-green-500 sm:text-5xl lg:text-6xl xl:text-7xl dark:text-white"
          >
            We empower your businesses
          </motion.h1>

          <motion.p
            {...rise(0.14)}
            className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400"
          >
            We are committed to delivering high-quality outsourcing solutions
            that help businesses operate smoothly and efficiently. We believe
            that client success comes first, and our services are designed to
            add value and support business growth. Integrity and trust are at
            the core of what we do, fostering long-term partnerships built on
            transparency and reliability.
          </motion.p>
          <motion.p
            {...rise(0.14)}
            className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400"
          >
            We embrace innovation and adaptability, continuously evolving to
            meet the changing needs of businesses by integrating new strategies
            and technologies. Our approach prioritizes efficiency and
            excellence, ensuring streamlined operations without compromising
            quality. With Reliable Services, businesses can trust that their
            essential processes are in expert hands.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
          className="relative mx-auto max-w-5xl"
        >
          <div className="overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-900">
            <img
              src="/rbposfamily.JPG"
              alt="A laptop on a desk showing a sales dashboard with charts"
              width={1400}
              height={800}
              loading="eager"
              decoding="async"
              className="aspect-[7/4] h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero11;
