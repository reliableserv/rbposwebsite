"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const event = {
  title: "Ready to Scale?",
  summary:
    "Build a more reliable support operation for your travel business. Talk to Reliable Services about the finance, administration, help desk, and website support your business needs to grow with confidence.",
  cta: "Contact Us",
  href: "/contact",
  image: "/services/RBPOS-Staff.webp",
  alt: "Reliable Services support team",
};

const primary =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-blue-600 px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export default function Banner2() {
  const id = useId();
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby={id}
      className="relative w-full overflow-hidden bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 dark:bg-neutral-950"
    >
      <motion.article
        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: EASE }}
        className="group mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-2 rounded-[16px] border border-neutral-200 bg-white p-2 transition-colors duration-300 hover:border-neutral-300 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-stretch dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
      >
        {/* Feature Image */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-[8px] bg-neutral-100 lg:order-last lg:aspect-auto dark:bg-neutral-800">
          <img
            src={event.image}
            alt={event.alt}
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </div>

        {/* Content */}
        <div className="flex min-w-0 flex-col justify-center px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
          <h2
            id={id}
            className="text-2xl font-semibold tracking-tight text-green-600 sm:text-3xl lg:text-4xl"
          >
            {event.title}
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
            {event.summary}
          </p>

          {/* Contact Button */}
          <div className="mt-6">
            <a
              href={event.href}
              className={`${primary} w-full cursor-pointer sm:w-auto`}
            >
              {event.cta}
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </motion.article>
    </section>
  );
}
