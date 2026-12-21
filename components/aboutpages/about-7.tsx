"use client";

import { motion, useReducedMotion } from "motion/react";
import { teamMembers } from "../../data/home-data";
import { Mail, Phone, Linkedin } from "lucide-react";
import Divider from "../layout/divider";

const institutions = ["acmecorp", "boltshift", "catalog"];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function About7() {
  const reduce = useReducedMotion();
  const y = reduce ? 0 : 16;

  return (
    <section className="relative flex w-full min-h-[var(--rb-section-min-h,100vh)] items-start overflow-hidden bg-white px-4 py-24 dark:bg-neutral-950 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-3xl"
        >
          <h2 className="text-3xl font-medium leading-[1.08] tracking-tight text-green-500 dark:text-white sm:text-4xl md:text-5xl">
            Meet Our Team
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
            Meet the dedicated professionals behind Reliable BPO Services,
            committed to delivering exceptional service and building lasting
            partnerships.
          </p>
        </motion.div>

        <Divider />
        {/* Team Members */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-3">
          {teamMembers.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                ease: EASE,
                delay: Math.min(i, 6) * 0.06,
              }}
              className="group flex flex-col gap-4"
            >
              {/* Profile Image */}

              {/* Profile Image */}
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-900">
                <img
                  src={d.imageSrc}
                  alt={d.name}
                  width={600}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain object-center p-3 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Member Information */}
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-medium tracking-tight text-neutral-950 dark:text-white">
                  {d.name}
                </h3>

                <p className="text-sm leading-snug text-neutral-600 dark:text-neutral-400">
                  {d.role}
                </p>
              </div>

              {/* Contact Information */}
              <div className="flex flex-col gap-3 border-t border-neutral-200 pt-4 dark:border-neutral-800">
                {/* Email */}
                <a
                  href={`mailto:${d.email}`}
                  className="flex items-center gap-3 text-sm text-neutral-600 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
                >
                  <Mail size={17} className="shrink-0" />
                  <span className="break-all">{d.email}</span>
                </a>

                {/* Phone */}
                <a
                  href={d.telephone}
                  className="flex items-center gap-3 text-sm text-neutral-600 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
                >
                  <Phone size={17} className="shrink-0" />
                  <span>{d.telephone.replace("tel:", "")}</span>
                </a>

                {/* LinkedIn */}
                {d.linkedin && (
                  <a
                    href={d.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${d.name} on LinkedIn`}
                    className="flex items-center gap-3 text-sm text-neutral-600 transition-colors hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-400"
                  >
                    <Linkedin size={17} className="shrink-0" />
                    <span>LinkedIn Profile</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
