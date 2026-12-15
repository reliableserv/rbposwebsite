"use client";

import { useState, useEffect, useId, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const testimonials = [
  {
    text: "I went from juggling four half-finished planning docs to one place my whole studio actually opens in the morning. That alone paid for the year.",
    name: "Marco Alvarez",
    handle: "@marcoalvarez",
    date: "3:12 PM, May 14",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    text: "What sold me wasn't a feature list, it was how quietly the thing gets out of my way when I'm trying to think.",
    name: "Priya Sen",
    handle: "@priyasenwrites",
    date: "9:40 AM, May 2",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
  {
    text: "I've been through three different project tools this year. This is the first one the team stopped complaining about by week two.",
    name: "Jordan Ellis",
    handle: "@jordan_ellis",
    date: "6:05 PM, Mar 22",
    avatar:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=200&q=80",
  },
  {
    text: "Onboarding took one afternoon and a single Loom. A month in, I'm still finding small touches that feel like someone cared.",
    name: "Hannah Weiss",
    handle: "@hannahweiss",
    date: "11:18 AM, Apr 9",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    text: "We replaced a spreadsheet, two apps, and a standing meeting with this. Nobody has asked for any of them back.",
    name: "Owen Park",
    handle: "@owenpark",
    date: "2:47 PM, May 1",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
  },
];

const trustAvatars = [
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80",
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SocialProof10() {
  const id = useId();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const [viewportWidth, setViewportWidth] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);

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
    "grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-neutral-200 bg-white text-neutral-950 transition-[background-color,transform] duration-200 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:active:scale-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-900 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950 dark:disabled:hover:bg-neutral-950";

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
            The quietest tool on our team, and somehow the one everybody relies on
            most.
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 text-balance sm:text-lg dark:text-neutral-400">
            A thousand small studios, indie teams, and solo founders have moved
            their weekly planning here. Here&rsquo;s what they had to say.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3">
            <div className="flex -space-x-2">
              {trustAvatars.map((src, i) => (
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
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Trusted by more than 1,000 small teams
            </p>
          </div>
        </motion.div>

        <div ref={viewportRef} className="mt-12 w-full overflow-hidden sm:mt-16">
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
            {testimonials.map((t, i) => {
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
                      {t.text}
                    </p>
                    <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <a
                        href="#"
                        className="group inline-flex items-center gap-1 rounded-full font-medium text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 dark:text-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
                      >
                        View post
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          strokeWidth={1.75}
                        />
                      </a>
                      <span className="text-neutral-500 dark:text-neutral-400">{t.date}</span>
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
                          className="h-full w-full object-cover"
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
