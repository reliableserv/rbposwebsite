"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const cards = [
  {
    rotate: -12,
    translateY: 40,
    position: "center 85%",
    src: "/services/RBPOS-Staff.webp",
    alt: "RBPOS staff working in a call center with headsets and computers",
  },
  {
    rotate: 0,
    translateY: 0,
    position: "center 80%",
    src: "/services/meeting.webp",
    alt: "A meeting of leaders in a conference room with a large screen showing charts",
  },
  {
    rotate: 12,
    translateY: 40,
    position: "center 90%",
    src: "/services/backOffice.webp",
    alt: "A team working in rbpos office with computers and documents",
  },
];

export function Hero10() {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-white px-4 py-12 sm:px-6 lg:px-8 dark:bg-neutral-950">
      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <div className="mb-12 flex flex-col items-start text-left sm:mb-20 sm:items-center sm:text-center lg:mb-24">
          <motion.h1
            {...rise(0.05)}
            className="max-w-3xl text-balance text-4xl font-medium leading-[1.04] tracking-tight text-yellow-300 sm:text-5xl lg:text-6xl xl:text-7xl dark:text-white"
          >
            Services We Offer
          </motion.h1>

          <motion.p
            {...rise(0.12)}
            className="mt-6 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400"
          >
            At Reliable Services, we specialize in BPO solutions tailored to the
            travel industry. We understand the complexities of your sector, from
            financial management to administrative support, allowing you to
            focus on growth while we handle the details. With expertise in
            accounting, commission chasing, back-office functions, and
            administration, we provide seamless support designed for travel
            businesses. Our graphic design and website management services also
            enhance your brand presence, keeping you ahead in a competitive
            market.
          </motion.p>

          <motion.button
            type="button"
            {...rise(0.18)}
            onClick={() => {
              document.getElementById("services")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className="group mt-8 inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-medium text-white transition-[background-color,transform] duration-200 hover:bg-blue-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-blue-500 dark:text-white dark:hover:bg-blue-600 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-neutral-950"
          >
            Explore Services Now
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </motion.button>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute left-1/2 top-[80%] z-10 aspect-square w-[250%] -translate-x-1/2 rounded-full bg-white ring-1 ring-neutral-200 sm:top-[40%] sm:w-[200%] dark:bg-neutral-950 dark:ring-neutral-800" />
          <div className="relative flex flex-row items-end justify-center -space-x-6 sm:-space-x-12 lg:-space-x-16">
            {cards.map((card, index) => (
              <motion.div
                key={card.src}
                className="relative h-36 w-36 origin-bottom overflow-hidden rounded-2xl bg-neutral-100 sm:h-72 sm:w-80 sm:rounded-3xl lg:h-80 lg:w-96 dark:bg-neutral-900"
                initial={{
                  opacity: 0,
                  y: reduce ? card.translateY : 80,
                  rotate: reduce ? card.rotate : 0,
                }}
                animate={{
                  opacity: 1,
                  y: card.translateY,
                  rotate: card.rotate,
                }}
                whileHover={
                  reduce
                    ? undefined
                    : {
                        y: card.translateY - 12,
                        transition: {
                          type: "spring",
                          stiffness: 400,
                          damping: 25,
                        },
                      }
                }
                transition={{
                  duration: 0.7,
                  delay: 0.3 + index * 0.1,
                  ease: EASE,
                }}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  width={640}
                  height={640}
                  loading="eager"
                  decoding="async"
                  style={{ objectPosition: card.position }}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero10;
