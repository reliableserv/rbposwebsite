"use client";

import { Linkedin, Twitter, SquarePen } from "lucide-react";
import { travelIndustryServices } from "@/data/home-data";

const services = travelIndustryServices.map((service) => service.title);

export function Footer6() {
  return (
    <div className="w-full flex flex-col bg-white dark:bg-neutral-950">
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="flex flex-col space-y-6">
            <h3 className="text-sm text-neutral-500 dark:text-neutral-400">
              Services
            </h3>
            <ul className="flex flex-col space-y-4">
              {services.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="rounded-md text-2xl font-medium tracking-tight text-neutral-950 transition-colors duration-200 hover:text-neutral-500 dark:text-white dark:hover:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col space-y-6">
            <h3 className="text-sm text-neutral-500 dark:text-neutral-400">
              Company
            </h3>
            <ul className="flex flex-col space-y-4">
              {[
                "Home",
                "Services",
                "About",
                "Legal & Policies",
                "Why Choose Us",
                "Events",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="rounded-md text-2xl font-medium tracking-tight text-neutral-950 transition-colors duration-200 hover:text-neutral-500 dark:text-white dark:hover:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col space-y-6">
            <h3 className="text-sm text-neutral-500 dark:text-neutral-400">
              Contact
            </h3>
            <ul className="flex flex-col space-y-4">
              <li key="Email">
                <a
                  href="mailto:nica@reliablebposervices.com"
                  className="rounded-md text-2xl font-medium tracking-tight text-neutral-950 transition-colors duration-200 hover:text-neutral-500 dark:text-white dark:hover:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
                >
                  Email
                </a>
              </li>
              <li key="phone">
                <a
                  href="tel:+639560239674"
                  className="rounded-md text-2xl font-medium tracking-tight text-neutral-950 transition-colors duration-200 hover:text-neutral-500 dark:text-white dark:hover:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
                >
                  Call
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start space-y-3">
            <img
              src="/reliableserviceslogo.png"
              alt="Reliable Services"
              width={200}
              height={80}
              className="h-auto w-[180px] max-w-none shrink-0 object-contain"
            />

            <p className="text-sm font-semibold tracking-wide text-neutral-700 dark:text-neutral-300">
              Reliable Services
            </p>

            <p className="max-w-xs text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              3rd Floor, SMC Building, Landco Business Park, F. Imperial Street,
              Legazpi City, Philippines, 4500.
            </p>
          </div>
        </div>
      </section>

      <div className="w-full py-10 px-4 sm:px-6 lg:px-8 bg-neutral-950 dark:bg-white">
        <div className="max-w-[1400px] mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 select-none">
            <img
              src="/rs-logo-1.webp"
              alt="Reliable Services"
              width={128}
              height={32}
              className="h-8 w-auto"
            />
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
            <span className="text-sm text-neutral-400 dark:text-neutral-600">
              © 2026 Reliable BPO Services. All rights reserved.
            </span>

            <div className="flex items-center gap-2">
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-white/10 dark:text-neutral-950 dark:hover:bg-neutral-950/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 dark:focus-visible:ring-neutral-950 dark:focus-visible:ring-offset-white"
              >
                <Linkedin className="h-5 w-5" strokeWidth={1.75} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-white/10 dark:text-neutral-950 dark:hover:bg-neutral-950/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 dark:focus-visible:ring-neutral-950 dark:focus-visible:ring-offset-white"
              >
                <Twitter className="h-5 w-5" strokeWidth={1.75} />
              </a>
              <a
                href="#"
                aria-label="Blog"
                className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-white/10 dark:text-neutral-950 dark:hover:bg-neutral-950/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 dark:focus-visible:ring-neutral-950 dark:focus-visible:ring-offset-white"
              >
                <SquarePen className="h-5 w-5" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer6;
