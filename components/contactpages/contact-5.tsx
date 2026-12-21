"use client";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useState, useEffect } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { officeMapEmbedSrc, officeMapLink } from "@/data/home-data";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const slides = [
  {
    src: "/bldg.png",
    alt: "The building, office of realibale services in legazpi city , albay.",
  },
  {
    src: "/services/Travel-Industries-other-photo.webp",
    alt: "Inside the office of reliable services, employees working.",
  },
  {
    src: "/services/RBPOS-Staff.webp",
    alt: "Office and staffs of reliable services",
  },
];

export default function Contact5() {
  const reduce = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  const slideDuration = 5000;

  useEffect(() => {
    const timeout = setTimeout(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, slideDuration);

    return () => {
      clearTimeout(timeout);
    };
  }, [activeSlide, slideDuration]);

  const y = reduce ? 0 : 16;

  return (
    <section className="relative w-full overflow-hidden bg-white px-4 py-24 dark:bg-neutral-950 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="mb-16 lg:mb-32"
            >
              <p className="text-2xl font-semibold tracking-tight text-green-500 dark:text-white">
                RBPOS
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.06 }}
              className="mb-16 lg:mb-20"
            >
              <h2 className="text-4xl font-medium leading-[1.04] tracking-tight text-neutral-950 dark:text-white sm:text-5xl lg:text-6xl">
                Visit
                <br />
                <span className="text-yellow-300">Reliable BPO Services.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
                Have questions about our offerings and services or want to
                partner with us? We would love to hear from you. We are based in
                the Philippines and provide dedicated outsourcing support for
                travel-industry partners across Australia and beyond.
              </p>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
              className="mb-16 grid gap-8 sm:grid-cols-2 lg:mb-20"
            >
              <div>
                <dt className="mb-2 text-sm text-neutral-500 dark:text-neutral-400">
                  Office address
                </dt>
                <dd className="text-base text-neutral-950 dark:text-white">
                  3rd Floor, SMC Building,
                  <br />
                  Landco Business Park, F. Imperial Street, Legazpi City,
                  Philippines, 4500.
                  <br />
                  Philippines
                </dd>
              </div>

              <div className="space-y-4">
                <div>
                  <dt className="mb-2 text-sm text-neutral-500 dark:text-neutral-400">
                    Mail
                  </dt>
                  <dd>
                    <a
                      href="mailto:nica@reliablebposervices.com"
                      className="rounded-sm text-base text-neutral-950 transition-colors hover:text-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-white dark:hover:text-neutral-300 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
                    >
                      nica@reliablebposervices.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mb-2 text-sm text-neutral-500 dark:text-neutral-400">
                    Phone
                  </dt>
                  <dd>
                    <a
                      href="tel:+639560239674"
                      className="rounded-sm text-base tabular-nums text-neutral-950 transition-colors hover:text-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-white dark:hover:text-neutral-300 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
                    >
                      +639 560 239 674
                    </a>
                  </dd>
                </div>
              </div>
            </motion.dl>
            <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-3 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md md:p-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200">
                <iframe
                  title="Reliable Services (RBPOS) Office Location"
                  src={officeMapEmbedSrc}
                  className="h-[min(48svh,300px)] min-h-[260px] w-full md:h-[min(50svh,360px)]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <a
                href={officeMapLink}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-[0.95rem] font-semibold text-slate-700 transition-colors hover:text-brand-yellow"
              >
                Open in Google Maps
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* <motion.div
              initial={{ opacity: 0, y }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.18 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              <a
                href="#"
                className="group flex cursor-pointer items-center justify-between rounded-2xl bg-blue-600 p-6 transition-colors duration-200 hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-white dark:hover:bg-neutral-200 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
              >
                <span className="text-lg font-medium tracking-tight text-white dark:text-neutral-950">
                  Google Maps Link
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 dark:bg-neutral-950/10">
                  <ArrowRight
                    className="h-5 w-5 text-white transition-transform duration-200 group-hover:translate-x-0.5 dark:text-neutral-950"
                    strokeWidth={1.75}
                  />
                </span>
              </a>
            </motion.div> */}
          </div>

          <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative h-full"
          >
            <div className="absolute right-6 top-6 z-10 flex gap-2 sm:right-8 sm:top-8">
              {slides.map((slide, index) => (
                <div
                  key={slide.src}
                  className="h-0.5 w-6 overflow-hidden rounded-full bg-white/40 sm:w-8"
                >
                  {index < activeSlide ? (
                    <div className="h-full w-full bg-white" />
                  ) : index === activeSlide ? (
                    <motion.div
                      key={`progress-${activeSlide}-${index}`}
                      className="h-full origin-left bg-white"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: slideDuration / 1000,
                        ease: "linear",
                      }}
                    />
                  ) : null}
                </div>
              ))}
            </div>

            <div className="relative aspect-square overflow-hidden rounded-3xl bg-neutral-100 dark:bg-neutral-900 lg:aspect-auto lg:h-full lg:min-h-full">
              <AnimatePresence initial={false} custom={activeSlide}>
                <motion.img
                  key={activeSlide}
                  src={slides[activeSlide].src}
                  alt={slides[activeSlide].alt}
                  width={900}
                  height={1350}
                  decoding="async"
                  initial={{ x: reduce ? 0 : "100%", opacity: reduce ? 0 : 1 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: reduce ? 0 : "-100%", opacity: reduce ? 0 : 1 }}
                  transition={{
                    duration: reduce ? 0.3 : 1,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                  className="absolute h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-neutral-950/25 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
