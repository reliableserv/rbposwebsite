"use client";

import { useState, useEffect, useId, useRef } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { clients, testimonials } from "../../data/home-data";

const clientsLogo: string[] = clients.map((client) => client.src);
const clientTestimonials = testimonials.map((testimonial) => ({
  text: testimonial.comment,
  name: testimonial.name,
  handle: testimonial.client,
  avatar: clients.find((client) => client.name === testimonial.client)?.src,
}));
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};
export default function SocialProof10() {
  const id = useId();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const [viewportWidth, setViewportWidth] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);

  const reduceMotion = useReducedMotion();

  const still: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.6 } },
  };

  const reveal = reduceMotion ? still : item;

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      setPerView(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
      setViewportWidth(w);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cardWidth = viewportWidth ? viewportWidth / perView : 0;

  const maxIndex = Math.max(0, testimonials.length - perView);
  const safeIndex = Math.min(index, maxIndex);

  const prev = () => setIndex((i) => Math.max(0, Math.min(i, maxIndex) - 1));
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1));

  const roundButton =
    "grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-neutral-200 bg-blue-600 text-neutral-950 transition-[background-color,transform] duration-200 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:active:scale-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-900 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950 dark:disabled:hover:bg-neutral-950";

  return (
    <section
      aria-labelledby={id}
      className="relative flex min-h-[var(--rb-section-min-h,100vh)] w-full items-center overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 dark:bg-neutral-950"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col items-center text-center"
        >
          <h2
            id={id}
            className="max-w-4xl text-3xl font-medium leading-[1.08] tracking-tight text-neutral-950 text-balance sm:text-4xl lg:text-5xl dark:text-white"
          >
            What Our Clients Say
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 text-balance sm:text-lg dark:text-neutral-400">
            Feedback from partners who trust Reliable Services with their daily
            operations and support needs.
          </p>

          <motion.div
            variants={reveal}
            className="my-14 h-1 w-20 rounded-full bg-gradient-to-r from-yellow-400 via-blue-500 to-green-500 sm:my-5"
          />

          <div className="mt-10 flex flex-col items-center gap-3">
            <div className="flex -space-x-2">
              {clientsLogo.map((src, i) => (
                <div
                  key={i}
                  className="h-9 w-9 overflow-hidden rounded-full bg-neutral-200 ring-2 ring-white dark:bg-neutral-800 dark:ring-neutral-950"
                >
                  <img
                    src={src}
                    alt=""
                    width={72}
                    height={72}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Trusted by our clients
            </p>
          </div>
        </motion.div>

        <div
          ref={viewportRef}
          className="mt-12 w-full overflow-hidden sm:mt-16"
        >
          <motion.div
            className="flex"
            animate={{ x: cardWidth ? -safeIndex * cardWidth : 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    type: "spring",
                    stiffness: 160,
                    damping: 24,
                    mass: 0.9,
                  }
            }
          >
            {clientTestimonials.map((t, i) => {
              const active = i === safeIndex + Math.floor(perView / 2);
              return (
                <div
                  key={t.handle}
                  className="shrink-0 px-2"
                  style={{ width: cardWidth || undefined }}
                >
                  <motion.article
                    animate={{
                      scale: reduce ? 1 : active ? 1 : 0.97,
                      opacity: active ? 1 : 0.7,
                    }}
                    transition={{ duration: 0.3 }}
                    className={`relative flex h-full flex-col rounded-2xl border p-6 transition-colors duration-300 ${
                      active
                        ? "border-neutral-300 bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900"
                        : "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950"
                    }`}
                  >
                    <p className="text-sm leading-relaxed text-neutral-950 sm:text-base dark:text-white">
                      " {t.text} "
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-8">
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
                        <img
                          src={t.avatar}
                          alt=""
                          width={80}
                          height={80}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-neutral-950 dark:text-white">
                          {t.name}
                        </p>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                          {t.handle}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </motion.div>
        </div>

        <div className="mt-10 flex items-center gap-3">
          <button
            type="button"
            onClick={prev}
            disabled={safeIndex === 0}
            className={roundButton}
            aria-label="Previous"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={next}
            disabled={safeIndex === maxIndex}
            className={roundButton}
            aria-label="Next"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </section>
  );
}
