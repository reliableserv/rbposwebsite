"use client";

import { motion, useReducedMotion } from "motion/react";
import { travelIndustryServices } from "../../data/home-data";
import Divider from "../layout/divider";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Features7() {
  const reduce = useReducedMotion();

  return (
    <section
      id="services"
      className="relative flex min-h-[var(--rb-section-min-h,100vh)] w-full items-start overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-20 sm:gap-24 lg:gap-28">
        {travelIndustryServices.map((service, i) => {
          const flipped = i % 2 === 1;

          return (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16"
            >
              {/* Image */}
              <div
                className={`aspect-4/3 overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-900 ${
                  flipped ? "md:order-2" : ""
                }`}
              >
                <img
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover dark:brightness-[0.85]"
                />
              </div>

              {/* Content */}
              <div className={`flex flex-col ${flipped ? "md:order-1" : ""}`}>
                <h3 className="text-2xl font-medium leading-tight tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl dark:text-white">
                  {service.title}
                </h3>
                <Divider />

                <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
                  {service.description}
                </p>

                {/* Offerings */}
                <div className="mt-8 flex flex-col gap-6">
                  {service.offerings.map((offering) => (
                    <div
                      key={`${service.slug}-${offering.number}`}
                      className="border-t border-neutral-200 pt-5 dark:border-neutral-800"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-sm font-medium text-neutral-400">
                          {offering.number}
                        </span>

                        <div className="flex flex-col">
                          <h4 className="text-base font-semibold text-neutral-900 dark:text-white">
                            {offering.title}
                          </h4>

                          <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                            {offering.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
