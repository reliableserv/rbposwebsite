"use client";

import { useId } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  ShieldCheck,
  Award,
  FileText,
  Download,
  LockKeyhole,
  CheckCircle2,
} from "lucide-react";

const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const buildHalftone = () => {
  const rand = mulberry32(7);
  const size = 360;
  const step = 12;
  const colors = ["#FACC15", "#3B82F6", "#22C55E"];

  const dots: {
    x: number;
    y: number;
    r: number;
    o: number;
    color: string;
  }[] = [];

  for (let y = step / 2; y < size; y += step) {
    for (let x = step / 2; x < size; x += step) {
      const density = Math.max(0, 1 - Math.hypot(x, y) / size);
      if (rand() > density * 1.15) continue;

      dots.push({
        x: Math.round((x + (rand() - 0.5) * 6) * 10) / 10,
        y: Math.round((y + (rand() - 0.5) * 6) * 10) / 10,
        r: Math.round((0.7 + density * 2.1 + rand() * 0.4) * 100) / 100,
        o: Math.round((0.3 + density * 0.55) * 100) / 100,
        color: colors[Math.floor(rand() * colors.length)],
      });
    }
  }

  return dots;
};

const halftoneDots = buildHalftone();

const panel: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const field: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const HalftoneField = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 360 360" aria-hidden="true" className={className}>
    {halftoneDots.map((dot, i) => (
      <circle
        key={i}
        cx={dot.x}
        cy={dot.y}
        r={dot.r}
        opacity={dot.o}
        fill={dot.color}
      />
    ))}
  </svg>
);

const policies = [
  {
    title: "Information Security Policy",
    documentNumber: "RBPOS - POL - 002",
    version: "001",
    description:
      "Committed to protecting the confidentiality, integrity, and availability of information through effective security management and risk mitigation.",
    highlights: [
      "Information confidentiality and data protection",
      "Information security risk management",
      "Incident reporting and business continuity",
    ],
    href: "/policies/information-security-policy-v001.pdf",
    icon: ShieldCheck,
    accent: "green",
  },
  {
    title: "Quality Policy",
    documentNumber: "RBPOS - POL - 003",
    version: "001",
    description:
      "Dedicated to delivering dependable, innovative, and value-driven solutions that consistently meet or exceed customer expectations.",
    highlights: [
      "Measurable quality objectives and KPIs",
      "Regulatory and contractual compliance",
      "Continual improvement and customer satisfaction",
    ],
    href: "/policies/quality-policy-v001.pdf",
    icon: Award,
    accent: "blue",
  },
];

export default function LegalPolicies() {
  const id = useId();
  const reduceMotion = useReducedMotion();

  const still: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.6 } },
  };

  const reveal = reduceMotion ? still : item;

  return (
    <section
      aria-labelledby={`${id}-welcome`}
      className="relative w-full overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          variants={panel}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative overflow-hidden rounded-[2.5rem] border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900"
        >
          {/* Decorative halftone backgrounds */}
          <motion.div
            variants={field}
            className="pointer-events-none absolute -left-10 -top-10 w-40 sm:w-72"
          >
            <HalftoneField className="h-auto w-full opacity-80" />
          </motion.div>

          <motion.div
            variants={field}
            className="pointer-events-none absolute -right-14 -top-14 w-48 sm:w-96"
          >
            <HalftoneField className="h-auto w-full rotate-90" />
          </motion.div>

          <motion.div
            variants={field}
            className="pointer-events-none absolute -bottom-12 -left-12 w-44 sm:w-80"
          >
            <HalftoneField className="h-auto w-full -rotate-90" />
          </motion.div>

          <motion.div
            variants={field}
            className="pointer-events-none absolute -bottom-10 -right-10 w-40 sm:w-72"
          >
            <HalftoneField className="h-auto w-full rotate-180 opacity-70" />
          </motion.div>

          {/* Main Content */}
          <motion.div
            variants={list}
            className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 py-16 sm:px-10 sm:py-24 lg:py-28"
          >
            <motion.h2
              id={`${id}-welcome`}
              variants={reveal}
              className="text-center text-4xl leading-[1.08] tracking-tight text-green-600 text-balance sm:text-5xl md:text-6xl dark:text-white"
            >
              Our commitment to quality, security, and trust
            </motion.h2>

            <motion.p
              variants={reveal}
              className="mt-7 max-w-3xl text-center text-base leading-relaxed text-neutral-600 text-balance sm:text-lg dark:text-neutral-400"
            >
              At Reliable Services, we are committed to maintaining high
              standards of quality and protecting the information entrusted to
              us by our clients and stakeholders. Explore our corporate policies
              and download the official documents below.
            </motion.p>

            {/* Divider */}
            <motion.div
              variants={reveal}
              className="my-12 h-1 w-20 rounded-full bg-gradient-to-r from-yellow-400 via-blue-500 to-green-500 sm:my-16"
            />

            {/* Policy Cards */}
            <div className="grid w-full gap-6 md:grid-cols-2">
              {policies.map((policy, index) => {
                const Icon = policy.icon;

                return (
                  <motion.article
                    key={policy.documentNumber}
                    variants={reveal}
                    className="group flex h-full flex-col rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-300 hover:shadow-xl sm:p-9 dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-green-800"
                  >
                    {/* Icon and document type */}
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`flex size-14 items-center justify-center rounded-2xl ${
                          index === 0
                            ? "bg-yellow-100 text-yellow-400 dark:bg-green-950 dark:text-green-400"
                            : "bg-green-100 text-green-600 dark:bg-blue-950 dark:text-blue-400"
                        }`}
                      >
                        <Icon size={28} strokeWidth={1.8} />
                      </div>

                      <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-green-700 dark:border-green-900 dark:bg-green-950/40 dark:text-green-400">
                        Public Document
                      </span>
                    </div>

                    {/* Document Information */}
                    <div className="mt-7">
                      <h3 className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
                        {policy.title}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
                        {policy.description}
                      </p>
                    </div>

                    {/* Key Highlights */}
                    <div className="mt-7 flex-1">
                      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500 dark:text-neutral-400">
                        Policy Highlights
                      </p>

                      <ul className="space-y-3">
                        {policy.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                          >
                            <CheckCircle2
                              size={17}
                              className="mt-0.5 shrink-0 text-green-600 dark:text-green-400"
                            />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Document Metadata */}
                    <div className="mt-8 border-t border-neutral-200 pt-5 dark:border-neutral-800">
                      <div className="flex flex-wrap justify-between gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                        <div>
                          <p className="font-medium">Document Number</p>
                          <p className="mt-1 text-neutral-800 dark:text-neutral-200">
                            {policy.documentNumber}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="font-medium">Version</p>
                          <p className="mt-1 text-neutral-800 dark:text-neutral-200">
                            {policy.version}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Download Button */}
                    <a
                      href={policy.href}
                      download
                      className="mt-7 inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-950"
                    >
                      <Download size={18} />
                      Download Policy
                    </a>
                  </motion.article>
                );
              })}
            </div>

            {/* Footer Note */}
            <motion.div
              variants={reveal}
              className="mt-12 flex max-w-2xl items-start gap-3 rounded-2xl border border-neutral-200 bg-white/70 p-5 text-left dark:border-neutral-800 dark:bg-neutral-950/50"
            >
              <FileText
                size={20}
                className="mt-0.5 shrink-0 text-green-600 dark:text-green-400"
              />

              <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                These documents outline our organizational commitments and
                standards. Our policies are reviewed periodically to ensure
                their continued suitability, adequacy, and effectiveness.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
