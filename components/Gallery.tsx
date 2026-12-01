"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import Photo from "./Photo";
import { siteConfig } from "@/lib/siteConfig";

const hide = {
  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",
} as const;

// Fine tuning for individual photos, by position (0 = first photo).
// imgClassName "object-top" keeps the top of the photo in view.
// pushDown moves the picture down inside its card (percent), so heads are not cut.
const adjust: Record<number, { imgClassName?: string; pushDown?: number }> = {
  3: { imgClassName: "object-top", pushDown: 5 }, // bottom right photo
};

// One photo shown as a card. It starts face down and flips open to reveal
// the picture when scrolled into view. Tap or click it to flip it again.
function FlipCard({
  src,
  alt,
  delay,
  imgClassName,
  pushDown,
}: {
  src: string;
  alt: string;
  delay: number;
  imgClassName?: string;
  pushDown?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [toggled, setToggled] = useState(false);

  const open = reduce ? !toggled : inView !== toggled;

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label={`${alt}. Press to flip the card`}
      onClick={() => setToggled((t) => !t)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setToggled((t) => !t);
        }
      }}
      className="aspect-square cursor-pointer"
      style={{ perspective: 1200 }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        initial={{ rotateY: 180 }}
        animate={{ rotateY: open ? 0 : 180 }}
        transition={{
          duration: reduce ? 0 : 0.9,
          delay: toggled ? 0 : delay,
          ease: "easeInOut",
        }}
      >
        {/* Front: the photo */}
        <div className="absolute inset-0" style={hide}>
          <Photo
            src={src}
            alt={alt}
            imgClassName={imgClassName}
            pushDown={pushDown}
            className="h-full w-full rounded-sm border border-forest/10 shadow-[0_16px_34px_rgba(0,0,0,0.14)]"
          />
        </div>

        {/* Back: the face down card */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-sm border border-gold/60 shadow-[0_16px_34px_rgba(0,0,0,0.14)]"
          style={{ ...hide, transform: "rotateY(180deg)", background: "#6E1423" }}
        >
          <div className="flex h-[78%] w-[78%] items-center justify-center rounded-sm border border-gold/50">
            <span className="font-display text-3xl font-semibold tracking-wide text-white sm:text-4xl">
              P&amp;F
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6 sm:px-7">
        <ScrollReveal className="mx-auto mb-12 max-w-xl text-center sm:mb-14">
          <h2 className="font-display text-[clamp(2rem,4vw,2.9rem)] font-semibold text-wine-deep">
            A few of our favourites
          </h2>
          <p className="mt-3.5 text-lg text-forest/80">Snapshots from along the way.</p>
        </ScrollReveal>

        {/* Two on top of two */}
        <div className="mx-auto grid max-w-2xl grid-cols-2 gap-4 sm:gap-6">
          {siteConfig.gallery.map((g, i) => (
            <FlipCard
              key={g.src}
              src={g.src}
              alt={g.alt}
              delay={(i % 2) * 0.25 + Math.floor(i / 2) * 0.15}
              imgClassName={adjust[i]?.imgClassName}
              pushDown={adjust[i]?.pushDown}
            />
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-forest/60">Tap a photo to flip it.</p>
      </div>
    </section>
  );
}