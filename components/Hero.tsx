"use client";

import { motion, type Variants } from "framer-motion";
import Countdown from "./Countdown";
import Photo from "./Photo";
import { siteConfig } from "@/lib/siteConfig";

const rise: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: "easeOut" },
  }),
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-20 pt-20 sm:pb-24 sm:pt-24"
    >
      {/* The two halves of a heart. Each flat edge faces the middle. */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="heartLeftHalf" clipPathUnits="objectBoundingBox">
            <path d="M 1 0.22 C 0.95 0.08, 0.78 0, 0.5 0 C 0.2 0, 0 0.14, 0 0.36 C 0 0.62, 0.45 0.82, 1 1 Z" />
          </clipPath>
          <clipPath id="heartRightHalf" clipPathUnits="objectBoundingBox">
            <path d="M 0 0.22 C 0.05 0.08, 0.22 0, 0.5 0 C 0.8 0, 1 0.14, 1 0.36 C 1 0.62, 0.55 0.82, 0 1 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-7">
        <div className="grid grid-cols-2 items-center gap-y-12 lg:grid-cols-[1fr_1.5fr_1fr] lg:gap-x-8 lg:gap-y-0">
          {/* Text: in the middle, centred. On phones it comes first, above the photos. */}
          <div className="order-first col-span-2 text-center lg:order-none lg:col-span-1">
            <motion.p
              custom={0.05}
              initial="hidden"
              animate="show"
              variants={rise}
              className="font-display text-lg italic text-sage"
            >
              We&apos;re getting married
            </motion.p>

            <motion.h1
              custom={0.15}
              initial="hidden"
              animate="show"
              variants={rise}
              className="font-display mt-2 text-[clamp(2.4rem,8vw,3.9rem)] font-semibold leading-[1.05] text-wine-deep"
            >
              {siteConfig.partnerOne}{" "}
              <span className="font-display italic text-wine">&amp;</span>{" "}
              {siteConfig.partnerTwo}
            </motion.h1>

            <motion.p
              custom={0.3}
              initial="hidden"
              animate="show"
              variants={rise}
              className="mx-auto mt-5 max-w-md text-lg text-forest/85"
            >
              Two families, one story, and a day we can&apos;t wait to share
              with the people we love. We&apos;d be so honoured to have you
              there.
            </motion.p>

            <motion.div
              custom={0.42}
              initial="hidden"
              animate="show"
              variants={rise}
              className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-2 text-base font-semibold text-forest"
            >
              <span>{siteConfig.weddingDateDisplay}</span>
              <span>{siteConfig.location}</span>
            </motion.div>

            <motion.div
              custom={0.54}
              initial="hidden"
              animate="show"
              variants={rise}
              className="mt-9 flex flex-wrap justify-center gap-4"
            >
              <a
                href="#rsvp"
                className="inline-flex items-center justify-center rounded-sm border border-wine-deep bg-wine-deep px-7 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-wine"
              >
                RSVP
              </a>
                            <a
                href="#directions"
                className="inline-flex items-center justify-center rounded-sm border border-wine-deep px-7 py-3.5 text-sm font-semibold text-wine-deep transition-colors hover:bg-wine-deep hover:text-ivory"
              >
                Get directions
              </a>
            </motion.div>

            <motion.div custom={0.66} initial="hidden" animate="show" variants={rise}>
              <Countdown />
            </motion.div>
          </div>

          {/* Left: Feranmi, left half of a heart (flat edge faces the text) */}
          <motion.div
            custom={0.3}
            initial="hidden"
            animate="show"
            variants={rise}
            className="lg:order-first"
            style={{ clipPath: "url(#heartLeftHalf)" }}
          >
            <Photo
              src={siteConfig.photos.him}
              alt={siteConfig.partnerTwo}
              imgClassName="object-top"
              className="aspect-[3/4] w-full"
            />
          </motion.div>

          {/* Right: Precious, right half of a heart (flat edge faces the text) */}
          <motion.div
            custom={0.4}
            initial="hidden"
            animate="show"
            variants={rise}
            style={{ clipPath: "url(#heartRightHalf)" }}
          >
            <Photo
              src={siteConfig.photos.her}
              alt={siteConfig.partnerOne}
              imgClassName="object-top"
              className="aspect-[3/4] w-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}