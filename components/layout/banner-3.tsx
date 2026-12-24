"use client";

import { useId, useRef, useState, useEffect, type KeyboardEvent } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { ChevronDown, Cookie } from "lucide-react";
import Link from "next/link";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STORAGE_KEY = "rbpos-cookie-consent";
const CONSENT_VERSION = 1;

type Category = {
  key: string;
  label: string;
  description: string;
  locked?: boolean;
};

type Choices = Record<string, boolean>;

const categories: Category[] = [
  {
    key: "necessary",
    label: "Strictly necessary",
    description: "Keeps you signed in and secure. Always on.",
    locked: true,
  },
  {
    key: "analytics",
    label: "Analytics",
    description:
      "Anonymous visit counts and page speed, so we know what to fix.",
  },
  {
    key: "marketing",
    label: "Marketing",
    description:
      "Shows which campaigns bring people here. Never sold or shared.",
  },
];

const primary =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-900";

const secondary =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-5 text-sm font-medium text-neutral-950 transition-colors duration-200 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-900";

const ring =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-900";

const initialChoices = (value: boolean): Choices =>
  Object.fromEntries(categories.map((c) => [c.key, c.locked ? true : value]));

function readPreferences(): Choices | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return null;

    const parsed = JSON.parse(saved);

    if (
      !parsed ||
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.analytics !== "boolean" ||
      typeof parsed.marketing !== "boolean"
    ) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return {
      necessary: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
    };
  } catch {
    return null;
  }
}

export default function Banner3() {
  const id = useId();
  const reduce = useReducedMotion();

  const [open, setOpen] = useState(true);
  const [expanded, setExpanded] = useState(false);

  const [choices, setChoices] = useState<Choices>(() => initialChoices(false));

  const [saved, setSaved] = useState("");

  const [initialized, setInitialized] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);

  const focusNext = useRef<"switch" | "reopen" | "title" | null>(null);

  // Restore previously saved preferences
  useEffect(() => {
    const preferences = readPreferences();

    if (preferences) {
      setChoices(preferences);
      setOpen(false);
    }

    setInitialized(true);
  }, []);

  const claim =
    (target: "switch" | "reopen" | "title") => (node: HTMLElement | null) => {
      if (!node || focusNext.current !== target) return;

      focusNext.current = null;

      window.requestAnimationFrame(() => node.focus({ preventScroll: true }));
    };

  // Save preferences to localStorage
  const finish = (next: Choices, message: string) => {
    const preferences: Choices = {
      necessary: true,
      analytics: next.analytics,
      marketing: next.marketing,
    };

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...preferences,
          version: CONSENT_VERSION,
          updatedAt: new Date().toISOString(),
        }),
      );
    } catch {
      console.error("Unable to save cookie preferences.");
    }

    setChoices(preferences);
    setSaved(message);
    setExpanded(false);

    focusNext.current = "reopen";
    setOpen(false);
  };

  const togglePreferences = () => {
    focusNext.current = expanded ? null : "switch";
    setExpanded((v) => !v);
  };

  const reopen = () => {
    focusNext.current = "title";
    setSaved("");
    setOpen(true);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && expanded) {
      event.stopPropagation();
      setExpanded(false);
      toggleRef.current?.focus({ preventScroll: true });
    }
  };

  const firstEditable = categories.findIndex((c) => !c.locked);

  // Prevent showing the banner before saved preferences are checked
  if (!initialized) return null;

  return (
    <section
      aria-labelledby={id}
      className="relative w-full overflow-hidden bg-white dark:bg-neutral-950"
    >
      <h2 id={id} className="sr-only">
        Cookie consent
      </h2>

      <p className="sr-only" aria-live="polite">
        {saved}
      </p>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
        <div className="mx-auto w-full max-w-[1400px]">
          <AnimatePresence mode="wait" initial={!reduce}>
            {open ? (
              <motion.div
                key="panel"
                role="dialog"
                aria-modal="false"
                aria-labelledby={`${id}-title`}
                aria-describedby={`${id}-desc`}
                onKeyDown={onKeyDown}
                initial={{
                  opacity: 0,
                  y: reduce ? 0 : 24,
                }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: reduce ? 0 : 24,
                }}
                transition={{
                  duration: 0.5,
                  ease: EASE,
                }}
                className="pointer-events-auto w-full rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.18)] sm:max-w-[28rem] sm:p-6 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none dark:ring-1 dark:ring-white/10"
              >
                <h3
                  ref={claim("title")}
                  id={`${id}-title`}
                  tabIndex={-1}
                  className="text-base font-medium tracking-tight text-neutral-950 focus:outline-none sm:text-lg dark:text-white"
                >
                  Cookies on RBPOS
                </h3>

                <p
                  id={`${id}-desc`}
                  className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400"
                >
                  We use cookies to ensure that we give you the best experience
                  on our website.{" "}
                  <Link
                    href="/legal-policies"
                    className={`rounded-sm font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-950 dark:text-white dark:decoration-neutral-600 dark:hover:decoration-white ${ring}`}
                  >
                    privacy policy
                  </Link>
                  .
                </p>

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      key="preferences"
                      id={`${id}-prefs`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: reduce ? 0 : 0.4,
                        ease: EASE,
                      }}
                      className="overflow-hidden"
                    >
                      <ul className="mt-5 flex flex-col gap-2">
                        {categories.map((category, index) => {
                          const on = choices[category.key];
                          const switchId = `${id}-${category.key}`;

                          return (
                            <li
                              key={category.key}
                              className="flex items-start gap-4 rounded-xl bg-neutral-50 p-4 dark:bg-neutral-800/60"
                            >
                              <label
                                htmlFor={switchId}
                                className={`min-w-0 flex-1 ${
                                  category.locked ? "" : "cursor-pointer"
                                }`}
                              >
                                <span className="block text-sm font-medium text-neutral-950 dark:text-white">
                                  {category.label}
                                </span>

                                <span
                                  id={`${switchId}-desc`}
                                  className="mt-1 block text-sm leading-relaxed text-neutral-500"
                                >
                                  {category.description}
                                </span>
                              </label>

                              <button
                                ref={
                                  index === firstEditable
                                    ? claim("switch")
                                    : undefined
                                }
                                id={switchId}
                                type="button"
                                role="switch"
                                aria-checked={on}
                                aria-describedby={`${switchId}-desc`}
                                disabled={category.locked}
                                onClick={() =>
                                  setChoices((c) => ({
                                    ...c,
                                    [category.key]: !c[category.key],
                                  }))
                                }
                                className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${ring} ${
                                  on
                                    ? "bg-neutral-950 dark:bg-white"
                                    : "bg-neutral-200 dark:bg-neutral-700"
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`h-5 w-5 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-transform duration-200 ease-out motion-reduce:transition-none dark:shadow-none ${
                                    on
                                      ? "translate-x-5 dark:bg-neutral-950"
                                      : "translate-x-0 dark:bg-neutral-300"
                                  }`}
                                />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:items-center">
                  <button
                    ref={toggleRef}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`${id}-prefs`}
                    onClick={togglePreferences}
                    className={`order-last col-span-2 inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full text-sm font-medium text-neutral-950 sm:order-none sm:mr-auto sm:justify-start dark:text-white ${ring}`}
                  >
                    Preferences
                    <ChevronDown
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className={`h-4 w-4 text-neutral-500 transition-transform duration-300 motion-reduce:transition-none ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expanded ? (
                    <button
                      type="button"
                      onClick={() => finish(choices, "Cookie choices saved.")}
                      className={secondary}
                    >
                      Save choices
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        finish(
                          initialChoices(false),
                          "Optional cookies rejected.",
                        )
                      }
                      className={secondary}
                    >
                      Reject all
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      finish(initialChoices(true), "All cookies accepted.")
                    }
                    className={primary}
                  >
                    Accept all
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="reopen"
                initial={{
                  opacity: 0,
                  y: reduce ? 0 : 12,
                }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: reduce ? 0 : 12,
                }}
                transition={{
                  duration: 0.4,
                  ease: EASE,
                }}
                className="pointer-events-auto inline-flex"
              >
                <button
                  ref={claim("reopen")}
                  type="button"
                  onClick={reopen}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-950 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.18)] transition-colors duration-200 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:shadow-none dark:ring-1 dark:ring-white/10 dark:hover:bg-neutral-800 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
                >
                  <Cookie
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  Cookie settings
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
