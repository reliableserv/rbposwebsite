"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { faqItems } from "../../data/home-data";
import Divider from "../layout/divider";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950";

export default function Faq11() {
  const id = useId();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const entry = faqItems[active];

  const onKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const last = faqItems.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="relative flex min-h-[var(--rb-section-min-h,100vh)] w-full items-center overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-3xl"
        >
          <h2
            id={`${id}-heading`}
            className="text-3xl font-medium leading-[1.08] tracking-tight text-neutral-950 text-balance sm:text-4xl lg:text-5xl dark:text-white"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
            Quick answers about our services, experience, and support setup.
          </p>
        </motion.div>

        <Divider />

        <div className="mt-12 grid gap-8 sm:mt-16 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.06 }}
            className="flex flex-col lg:col-span-5"
          >
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Questions"
              className="flex flex-col gap-2 lg:-mx-4 lg:gap-1"
            >
              {faqItems.map((item, index) => {
                const selected = index === active;
                return (
                  <div
                    key={item.question}
                    className="rounded-2xl bg-neutral-50 lg:rounded-none lg:bg-transparent dark:bg-neutral-900 lg:dark:bg-transparent"
                  >
                    <button
                      ref={(node) => {
                        tabs.current[index] = node;
                      }}
                      type="button"
                      role="tab"
                      id={`${id}-tab-${index}`}
                      aria-selected={selected}
                      aria-controls={`${id}-panel`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActive(index)}
                      onKeyDown={(event) => onKeyDown(event, index)}
                      className={`relative flex w-full cursor-pointer items-center justify-between gap-6 rounded-2xl px-5 py-5 text-left text-base font-medium transition-colors duration-200 sm:px-6 sm:text-lg lg:rounded-xl lg:px-4 lg:py-4 ${focusRing} ${
                        selected
                          ? "text-neutral-950 dark:text-white"
                          : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          aria-hidden="true"
                          layoutId={`${id}-highlight`}
                          transition={{
                            duration: reduce ? 0 : 0.4,
                            ease: EASE,
                          }}
                          className="absolute inset-0 hidden rounded-xl bg-neutral-100 lg:block dark:bg-neutral-900"
                        />
                      )}
                      <span className="relative">{item.question}</span>
                      <Plus
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className={`relative h-5 w-5 shrink-0 text-neutral-500 dark:text-neutral-400 transition-transform duration-300 lg:hidden ${
                          selected ? "rotate-45" : "rotate-0"
                        }`}
                      />
                      <ArrowRight
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className={`relative hidden h-4 w-4 shrink-0 transition-all duration-300 lg:block ${
                          selected
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-1 opacity-0"
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {selected && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: reduce ? 0 : 0.35,
                            ease: EASE,
                          }}
                          className="overflow-hidden lg:hidden"
                        >
                          <div className="space-y-3 pb-6 pl-5 pr-16 sm:pl-6 sm:pr-[4.25rem]">
                            <p
                              key={item.answer}
                              className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400"
                            >
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
            <p className="mt-auto pt-10 text-sm text-neutral-500 dark:text-neutral-400">
              Not here? Write to{" "}
              <a
                href="mailto:nica@reliablebposervices.com"
                className={`rounded-sm font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors duration-200 hover:decoration-neutral-950 dark:text-white dark:decoration-neutral-700 dark:hover:decoration-white ${focusRing}`}
              >
                nica@reliablebposervices.com
              </a>
              , a person replies within four hours.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
            id={`${id}-panel`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${active}`}
            className="hidden min-h-[30rem] flex-col rounded-2xl bg-neutral-50 p-10 lg:col-span-7 lg:flex dark:bg-neutral-900"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="flex flex-1 flex-col"
              >
                <h3 className="text-xl font-medium tracking-tight text-neutral-950 sm:text-2xl dark:text-white">
                  {entry.question}
                </h3>
                <div className="mt-5 max-w-xl space-y-4">
                  <p
                    key={entry.answer}
                    className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400"
                  >
                    {entry.answer}
                  </p>
                  {entry.contactEmail && (
                    <p className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
                      Email:{" "}
                      <a
                        href={`mailto:${entry.contactEmail}`}
                        className={`rounded-sm font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors duration-200 hover:decoration-neutral-950 dark:text-white dark:decoration-neutral-700 dark:hover:decoration-white ${focusRing}`}
                      >
                        {entry.contactEmail}
                      </a>
                    </p>
                  )}
                  {entry.contactPhone && (
                    <p className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
                      Phone:{" "}
                      <a
                        href={`tel:${entry.contactPhone}`}
                        className={`rounded-sm font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors duration-200 hover:decoration-neutral-950 dark:text-white dark:decoration-neutral-700 dark:hover:decoration-white ${focusRing}`}
                      >
                        {entry.contactPhone}
                      </a>
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
