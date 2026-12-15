"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Plus } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Author = { name: string; role: string; photo: string };

const authors: Record<string, Author> = {
  kenji: {
    name: "Kenji Takahashi",
    role: "Head of platform",
    photo: "/demo-media/portrait-indigo.webp",
  },
  henrik: {
    name: "Henrik Lund",
    role: "Co-founder and CEO",
    photo: "/demo-media/portrait-silver.webp",
  },
  daniel: {
    name: "Daniel Osei",
    role: "Co-founder and CTO",
    photo: "/demo-media/portrait-teal.webp",
  },
  arjun: {
    name: "Arjun Mehta",
    role: "Platform engineer",
    photo: "/demo-media/portrait-ochre.webp",
  },
};

type Entry = {
  question: string;
  topic: string;
  updated: string;
  author: keyof typeof authors;
  answer: string[];
};

const entries: Entry[] = [
  {
    question: "Can we move our workspace over from Notion?",
    topic: "Getting started",
    updated: "Oct 14, 2026",
    author: "kenji",
    answer: [
      "Yes, and it usually takes an afternoon. Connect Notion from Settings, pick the teamspaces you want, and Fernhill brings over pages, databases, comments and the links between them.",
      "Large workspaces import in the background. You get an email listing anything we could not convert, page by page.",
    ],
  },
  {
    question: "How are seats billed when new people join?",
    topic: "Billing",
    updated: "Sep 30, 2026",
    author: "henrik",
    answer: [
      "You pay for the days each person has access. Someone added on day 10 of a 30-day cycle costs two thirds of a seat, shown as its own line on your next invoice.",
      "Removing a seat works the same way in reverse, as a credit against the following month.",
    ],
  },
  {
    question: "What happens to our docs if we stop paying?",
    topic: "Billing",
    updated: "Sep 30, 2026",
    author: "henrik",
    answer: [
      "Nothing is deleted. The workspace moves to the Free plan: everyone can still read and export every page, and three editors keep write access.",
      "Pick a paid plan again and version history, guests and integrations come back exactly as you left them.",
    ],
  },
  {
    question: "Where is our data stored?",
    topic: "Security",
    updated: "Nov 3, 2026",
    author: "daniel",
    answer: [
      "In Frankfurt or Virginia, chosen when you create the workspace. Everything is encrypted at rest with AES-256 and in transit with TLS 1.3.",
      "Business workspaces can pin backups to the same region, and the full subprocessor list lives in our trust center.",
    ],
  },
  {
    question: "Can we read your SOC 2 report?",
    topic: "Security",
    updated: "Nov 3, 2026",
    author: "daniel",
    answer: [
      "Yes. Our SOC 2 Type II report covers March 2025 to March 2026 and is shared under NDA from the trust center, usually within one business day.",
      "If your review needs a completed questionnaire, send it over and we return it within a week.",
    ],
  },
  {
    question: "Does Fernhill work with GitHub and Linear?",
    topic: "Integrations",
    updated: "Oct 22, 2026",
    author: "arjun",
    answer: [
      "Both connect in about a minute. Paste a pull request or issue link into any doc and it shows live status, assignee and review state as they change.",
      "Specs can also open Linear issues directly, so the plan and the work never drift apart.",
    ],
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950";

function Byline({ entry, size }: { entry: Entry; size: "sm" | "md" }) {
  const author = authors[entry.author];
  const box = size === "md" ? "h-10 w-10" : "h-8 w-8";
  return (
    <div className="flex min-w-0 items-center gap-3">
      <img
        src={author.photo}
        alt={`Portrait of ${author.name}`}
        width={80}
        height={80}
        loading="lazy"
        decoding="async"
        className={`${box} shrink-0 rounded-full bg-neutral-200 object-cover dark:bg-neutral-800`}
      />
      <div className="min-w-0 text-sm">
        <p className="truncate font-medium text-neutral-950 dark:text-white">
          {author.name}
        </p>
        <p className="truncate text-neutral-500 dark:text-neutral-400">{author.role}</p>
      </div>
    </div>
  );
}

export default function Faq11() {
  const id = useId();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [votes, setVotes] = useState<Record<number, "yes" | "no">>({});
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const entry = entries[active];
  const author = authors[entry.author];

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = entries.length - 1;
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
            Straight answers, signed by the team.
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
            No help bots. Every answer here was written by someone you can
            email directly.
          </p>
        </motion.div>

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
              {entries.map((item, index) => {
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
                          transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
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
                          selected ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {selected && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
                          className="overflow-hidden lg:hidden"
                        >
                          <div className="space-y-3 pb-6 pl-5 pr-16 sm:pl-6 sm:pr-[4.25rem]">
                            {item.answer.map((paragraph) => (
                              <p
                                key={paragraph}
                                className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400"
                              >
                                {paragraph}
                              </p>
                            ))}
                            <div className="pt-2">
                              <Byline entry={item} size="sm" />
                            </div>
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
                href="mailto:help@fernhill.example"
                className={`rounded-sm font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors duration-200 hover:decoration-neutral-950 dark:text-white dark:decoration-neutral-700 dark:hover:decoration-white ${focusRing}`}
              >
                help@fernhill.example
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
                <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                  {entry.topic}, updated {entry.updated}
                </p>
                <div className="mt-5 max-w-xl space-y-4">
                  {entry.answer.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-6 pt-10">
                  <Byline entry={entry} size="md" />
                  <div className="flex shrink-0 items-center gap-3">
                    {votes[active] ? (
                      <p
                        aria-live="polite"
                        className="inline-flex h-11 items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400"
                      >
                        <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} />
                        Thanks, {author.name.split(" ")[0]} reads every reply.
                      </p>
                    ) : (
                      <>
                        <span className="text-sm text-neutral-500 dark:text-neutral-400">Helpful?</span>
                        {(["yes", "no"] as const).map((vote) => (
                          <button
                            key={vote}
                            type="button"
                            onClick={() => setVotes((current) => ({ ...current, [active]: vote }))}
                            className={`inline-flex h-11 cursor-pointer items-center rounded-full border border-neutral-200 bg-white px-5 text-sm font-medium text-neutral-950 transition-colors duration-200 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800 ${focusRing}`}
                          >
                            {vote === "yes" ? "Yes" : "No"}
                          </button>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
