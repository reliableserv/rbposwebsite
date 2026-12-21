"use client";

import { useId } from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const photo = {
  src: "/featureimg.png",
  alt: "Reliable BPO Services team workspace",
};

export default function ReliableWay() {
  const id = useId();
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.6,
      ease: EASE,
      delay,
    },
  });

  return (
    <section
      aria-labelledby={id}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white dark:bg-neutral-950 lg:flex-row lg:items-center"
    >
      <MotionConfig reducedMotion="user">
        {/* Quote content */}
        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 py-24 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-28">
          <div className="lg:col-span-7">
            <motion.p
              {...rise(0)}
              className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500"
            >
              Our Culture · Our Values
            </motion.p>

            <motion.h1
              id={id}
              {...rise(0.06)}
              className="mb-8 max-w-2xl text-4xl font-medium leading-tight tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl dark:text-white"
            >
              This is how we show up.
              <span className="text-neutral-400">
                {" "}
                This is{" "}
                <span className="text-yellow-300">The Reliable Way</span>.
              </span>
            </motion.h1>

            <motion.div
              {...rise(0.12)}
              className="max-w-2xl space-y-5 text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300"
            >
              <p>
                At Reliable BPO Services,{" "}
                <span className="text-green-500">The Reliable Way</span> is
                simply how we show up every day. We treat each other with
                respect, work together as a team, stay united, and always aim to
                be fair in what we do.
              </p>

              <p>
                Everyone's voice matters, and we support each other to get the
                best outcomes for our clients and ourselves.
              </p>

              <p>
                We're one team, working towards the same goals, and we've got
                each other's backs along the way.
              </p>
            </motion.div>

            <motion.div
              {...rise(0.2)}
              className="mt-10 border-l-4 border-neutral-900 pl-5 dark:border-white"
            >
              <p className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
                That's <span className="text-blue-500">The Reliable Way</span>.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Background image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="relative h-[400px] w-full overflow-hidden sm:h-[520px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[48%] lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]"
        >
          <motion.img
            src={photo.src}
            alt={photo.alt}
            width={1600}
            height={1200}
            loading="eager"
            decoding="async"
            draggable={false}
            initial={{ scale: 1 }}
            animate={{ scale: reduce ? 1 : 1.035 }}
            transition={{
              duration: 9,
              ease: EASE,
              delay: 0.1,
            }}
            className="absolute inset-0 h-full w-full object-cover object-center dark:brightness-[0.72]"
          />
        </motion.div>
      </MotionConfig>
    </section>
  );
}
