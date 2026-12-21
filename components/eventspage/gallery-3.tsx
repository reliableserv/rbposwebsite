"use client";

import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { collections, type GalleryCollection } from "./collection";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Gallery3Props {
  collections: GalleryCollection[];
}

export default function Gallery3({ collections }: Gallery3Props) {
  const id = useId();
  const reduce = useReducedMotion() ?? false;

  const [tab, setTab] = useState(0);
  const [selected, setSelected] = useState(0);

  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Get active collection
  const collection = collections[tab];

  // Convert image URLs into gallery photo objects
  const photos = collection.images.map((image, index) => ({
    photo: image,
    title: `${collection.label}`,
    alt: `${collection.label} photograph ${index + 1}`,
    place: collection.place,
    year: "",
    note: collection.descriptions,
  }));

  // Get selected photo
  const featured = photos[selected];

  // Switch collection
  const choose = (index: number) => {
    setTab(index);
    setSelected(0);
  };

  // Keyboard navigation for tabs
  const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = collections.length - 1;
    let next = tab;

    if (event.key === "ArrowRight") {
      next = tab === last ? 0 : tab + 1;
    } else if (event.key === "ArrowLeft") {
      next = tab === 0 ? last : tab - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    } else {
      return;
    }

    event.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  };

  return (
    <section
      aria-labelledby={id}
      className="relative flex min-h-[var(--rb-section-min-h,100vh)] w-full flex-col justify-center overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-3xl"
        >
          <h2
            id={id}
            className="text-3xl font-medium leading-[1.08] tracking-tight text-yellow-300 sm:text-4xl lg:text-5xl dark:text-white"
          >
            Moments that bring us together
          </h2>

          {/* Tabs */}
          <div className="mt-8">
            <div
              role="tablist"
              aria-label="Event collections"
              onKeyDown={onTabKey}
              className="inline-flex rounded-full bg-neutral-100 p-1 dark:bg-neutral-900"
            >
              {collections.map((item, index) => {
                const active = index === tab;

                return (
                  <button
                    key={item.label}
                    ref={(node) => {
                      tabs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${index}`}
                    aria-selected={active}
                    aria-controls={`${id}-panel`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => choose(index)}
                    className={`relative h-9 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white ${
                      active
                        ? "text-neutral-950 dark:text-white"
                        : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`${id}-pill`}
                        transition={{
                          duration: reduce ? 0 : 0.4,
                          ease: EASE,
                        }}
                        className="absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] dark:bg-neutral-800 dark:shadow-none"
                      />
                    )}

                    <span className="relative">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Gallery */}
        <motion.div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${tab}`}
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.6,
            ease: EASE,
            delay: 0.06,
          }}
          className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-12 lg:gap-8"
        >
          {photos.length > 0 && featured ? (
            <>
              {/* Featured Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100 sm:aspect-[16/10] lg:col-span-8 lg:aspect-auto lg:h-[600px] dark:bg-neutral-800">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={featured.photo}
                    src={featured.photo}
                    alt={featured.alt}
                    width={1800}
                    height={1200}
                    decoding="async"
                    draggable={false}
                    initial={{
                      opacity: 0,
                      scale: reduce ? 1 : 1.03,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 0.6,
                      ease: EASE,
                    }}
                    className="absolute inset-0 h-full w-full object-cover dark:brightness-90"
                  />
                </AnimatePresence>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-neutral-950/[0.06] dark:ring-white/[0.08]"
                />
              </div>

              {/* Information and Thumbnails */}
              <div className="flex flex-col gap-8 lg:col-span-4">
                {/* Photo Information */}
                <div className="relative min-h-[112px]">
                  <AnimatePresence initial={false} mode="wait">
                    <motion.div
                      key={featured.photo}
                      initial={{
                        opacity: 0,
                        y: reduce ? 0 : 6,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: reduce ? 0 : -6,
                      }}
                      transition={{
                        duration: 0.25,
                        ease: EASE,
                      }}
                      aria-live="polite"
                    >
                      <h3 className="text-xl font-medium tracking-tight text-neutral-950 sm:text-2xl dark:text-white">
                        {featured.title}
                      </h3>

                      <p className="mt-1 text-sm tabular-nums text-neutral-500 dark:text-neutral-400">
                        {featured.place} {featured.year}
                      </p>

                      <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
                        {featured.note}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Thumbnails */}
                <AnimatePresence initial={false} mode="wait">
                  <motion.ul
                    key={collection.label}
                    aria-label={`${collection.label} photographs`}
                    className="mt-auto grid grid-cols-4 gap-3 sm:gap-4 lg:grid-cols-2"
                  >
                    {photos.map((photo, index) => {
                      const active = index === selected;

                      return (
                        <motion.li
                          key={photo.photo}
                          initial={{
                            opacity: 0,
                            y: reduce ? 0 : 8,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            transition: {
                              duration: 0.45,
                              ease: EASE,
                              delay: index * 0.05,
                            },
                          }}
                          exit={{
                            opacity: 0,
                            transition: {
                              duration: 0.15,
                            },
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => setSelected(index)}
                            aria-pressed={active}
                            aria-label={`Show ${photo.title}`}
                            className={`group relative block aspect-square w-full cursor-pointer overflow-hidden rounded-2xl bg-neutral-100 outline-none transition-shadow duration-200 focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-neutral-800 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950 ${
                              active
                                ? "ring-2 ring-neutral-950 ring-offset-2 ring-offset-white dark:ring-white dark:ring-offset-neutral-950"
                                : ""
                            }`}
                          >
                            <img
                              src={photo.photo}
                              alt=""
                              width={600}
                              height={600}
                              loading="lazy"
                              decoding="async"
                              draggable={false}
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] dark:brightness-90"
                            />

                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-neutral-950/[0.06] dark:ring-white/[0.08]"
                            />
                          </button>
                        </motion.li>
                      );
                    })}
                  </motion.ul>
                </AnimatePresence>
              </div>
            </>
          ) : (
            /* Empty State */
            <div className="flex min-h-[400px] w-full items-center justify-center rounded-2xl bg-neutral-100 lg:col-span-12 dark:bg-neutral-900">
              <div className="text-center">
                <p className="text-lg font-medium text-neutral-900 dark:text-white">
                  No photos available
                </p>
                <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                  There are currently no images in {collection.label}.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
