"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";

// Burgundy is read from the wedding colours in siteConfig.
const burgundy =
  siteConfig.colours.palette.find((c) => c.name === "Burgundy")?.hex ?? "#6E1423";

// One block of text. It is repeated so it is wider than any screen.
function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex shrink-0 items-center">
          <span className="font-display whitespace-nowrap px-6 text-lg font-semibold tracking-wide text-white sm:px-8 sm:text-2xl">
            {siteConfig.weddingDateDisplay}
          </span>
          <span className="text-sm text-white/70">&#9670;</span>
          <span className="font-display whitespace-nowrap px-6 text-lg font-semibold tracking-wide text-white sm:px-8 sm:text-2xl">
            {siteConfig.location}
          </span>
          <span className="text-sm text-white/70">&#9670;</span>
        </div>
      ))}
    </div>
  );
}

export default function DateMarquee() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label={`${siteConfig.weddingDateDisplay}, ${siteConfig.location}`}
      className="overflow-hidden py-4 sm:py-5"
      style={{ background: burgundy }}
    >
      {/* Moves left to right, forever. The row holds two identical groups,
          so sliding from -50% to 0% loops with no visible jump. */}
      <motion.div
        className="flex w-max"
        animate={reduce ? undefined : { x: ["-50%", "0%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      >
        <Group />
        <Group hidden />
      </motion.div>
    </section>
  );
}