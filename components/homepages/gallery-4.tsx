"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight } from "lucide-react";
import { travelIndustryServices } from "../../data/home-data";
import Link from "next/link";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const GROW = 7;
const INTENT_MS = 150;

const featuredServices = travelIndustryServices.slice(0, 4);

const lastIndex = featuredServices.length - 1;

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Gallery4() {
  const id = useId();
  const reduce = useReducedMotion() ?? false;

  const still: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.6 } },
  };

  const reveal = reduce ? still : item;

  const [active, setActive] = useState(0);
  const [entered, setEntered] = useState(false);

  const intent = useRef<ReturnType<typeof setTimeout> | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const clearIntent = () => {
    if (intent.current === null) return;

    clearTimeout(intent.current);
    intent.current = null;
  };

  const openNow = (index: number) => {
    clearIntent();
    setActive(index);
  };

  const openSoon = (index: number) => {
    clearIntent();

    if (index === active) return;

    intent.current = setTimeout(() => {
      intent.current = null;
      setActive(index);
    }, INTENT_MS);
  };

  useEffect(() => clearIntent, []);

  const onKeyDown = (event: ReactKeyboardEvent<HTMLUListElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    const moves: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: lastIndex,
    };

    const target = moves[event.key];

    if (target === undefined) return;

    event.preventDefault();

    buttons.current[Math.min(Math.max(target, 0), lastIndex)]?.focus();
  };

  const grow = reduce
    ? { duration: 0 }
    : { type: "spring" as const, bounce: 0, duration: 0.8 };

  return (
    <section
      aria-labelledby={id}
      className="relative flex min-h-[var(--rb-section-min-h,100vh)] w-full flex-col justify-center overflow-hidden bg-white px-4 py-20 sm:px-6 lg:px-8 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-3xl"
        >
          <h2
            id={id}
            className="text-balance text-3xl font-medium leading-[1.08] tracking-tight text-yellow-300 sm:text-4xl lg:text-5xl dark:text-white"
          >
            Explore Our Core Support Solutions
          </h2>

          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
            A quick look at the services our team delivers to help travel
            businesses stay efficient, organized, and ready to grow.
          </p>

          <motion.div
            variants={reveal}
            className="my-14 h-1 w-20 rounded-full bg-gradient-to-r from-yellow-400 via-blue-500 to-green-500 sm:my-5"
          />

          <a
            href="#"
            className="group mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-full text-sm font-medium text-neutral-950 transition-colors duration-200 hover:text-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-4 focus-visible:ring-offset-white sm:text-base dark:text-white dark:hover:text-neutral-300 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
          >
            Explore our services
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </a>
        </motion.div>

        {/* Featured Services Gallery */}
        <motion.ul
          aria-label="Featured travel industry services"
          onKeyDown={onKeyDown}
          onPointerLeave={clearIntent}
          onViewportEnter={() => setEntered(true)}
          viewport={{ once: true, amount: 0.35 }}
          className="@container mt-12 flex h-[620px] select-none flex-col gap-2 sm:mt-16 lg:h-[600px] lg:flex-row lg:gap-3"
        >
          {featuredServices.map((service, index) => {
            const open = entered && index === active;
            const captionId = `${id}-service-${index}`;

            return (
              <motion.li
                key={service.slug}
                initial={false}
                animate={{ flexGrow: open ? GROW : 1 }}
                transition={grow}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    openSoon(index);
                  }
                }}
                onPointerLeave={clearIntent}
                className="relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-[18px] bg-neutral-100 lg:rounded-[24px] dark:bg-neutral-900"
              >
                <Link
                  href="/services/#services"
                  className="absolute inset-0 z-10 cursor-pointer"
                  aria-label={`Explore ${service.title}`}
                >
                  {/* Service Image */}
                  <img
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    width={1100}
                    height={1100}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="absolute max-w-none object-cover max-lg:inset-x-0 max-lg:top-1/2 max-lg:h-[417px] max-lg:w-full max-lg:-translate-y-1/2 lg:inset-y-0 lg:left-1/2 lg:h-full lg:w-[calc((100cqw-2.25rem)*0.7)] lg:-translate-x-1/2 dark:brightness-90"
                  />
                </Link>

                {/* Image Gradient */}
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ opacity: open ? 1 : 0 }}
                  transition={{
                    duration: reduce ? 0 : open ? 0.6 : 0.25,
                    ease: EASE,
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-neutral-950/75 via-neutral-950/30 to-transparent"
                />

                {/* Service Information */}
                <motion.div
                  id={captionId}
                  aria-hidden={!open}
                  initial={false}
                  animate={{ opacity: open ? 1 : 0 }}
                  transition={{
                    duration: reduce ? 0 : open ? 0.45 : 0.15,
                    ease: EASE,
                    delay: open && !reduce ? 0.24 : 0,
                  }}
                  className="pointer-events-none absolute bottom-0 left-0 w-[min(30rem,100cqw)] p-5 sm:p-7"
                >
                  <h3 className="text-xl font-medium tracking-tight text-white sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-balance text-sm leading-relaxed text-white/90 sm:text-base">
                    {service.description}
                  </p>
                </motion.div>

                {/* Border Overlay */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-neutral-950/[0.06] dark:ring-white/[0.08]"
                />

                {/* Interactive Button */}
                <button
                  ref={(node) => {
                    buttons.current[index] = node;
                  }}
                  type="button"
                  aria-expanded={open}
                  aria-controls={captionId}
                  aria-label={service.title}
                  onClick={() => openNow(index)}
                  onFocus={() => openNow(index)}
                  className="absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:outline-none"
                />
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
