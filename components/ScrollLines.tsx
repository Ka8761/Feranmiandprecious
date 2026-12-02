"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

// Soft, curvy lines that run down the whole page, BEHIND the content.
// Each line is "written" with a pen as you scroll: the stroke is traced
// from top to bottom, and the pen tip follows the bottom edge of your screen.
// Edit, add or remove entries freely.
const lines = [
  {
    d: "M 80 0 C 220 300, -60 600, 120 900 S 20 1500, 140 1800 S -20 2400, 110 2700 S 60 3500, 130 4000",
    color: "#6E1423",
    opacity: 0.4,
  },
  {
    d: "M 920 0 C 780 350, 1060 700, 880 1050 S 980 1650, 860 2000 S 1040 2600, 890 2900 S 940 3600, 870 4000",
    color: "#C9A24B",
    opacity: 0.6,
  },
  {
    d: "M 270 0 C 360 250, 180 500, 290 850 S 210 1400, 300 1750 S 190 2300, 280 2650 S 230 3500, 310 4000",
    color: "#C9A24B",
    opacity: 0.4,
  },
  {
    d: "M 730 0 C 640 300, 790 600, 710 950 S 800 1500, 700 1850 S 790 2400, 720 2750 S 780 3500, 690 4000",
    color: "#6E1423",
    opacity: 0.32,
  },
];

// Where the pen tip sits on the screen, as a fraction of the screen height.
// 1 = right at the bottom edge of the screen, 0.8 = a little above it.
const LEAD = 0.9;

// Line thickness on screen, in pixels.
const LINE_PX = 1.6;

function Line({
  d,
  color,
  opacity,
  strokeWidth,
  progress,
  staggerIndex,
}: {
  d: string;
  color: string;
  opacity: number;
  strokeWidth: number;
  progress: ReturnType<typeof useTransform<number, number>>;
  staggerIndex: number;
}) {
  // Each line trails slightly behind the previous one, so they feel hand drawn.
  const pathLength = useTransform(progress, (p) => {
    const lag = staggerIndex * 0.02;
    return Math.min(1, Math.max(0.0001, p - lag));
  });

  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeOpacity={opacity}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      style={{ pathLength }}
    />
  );
}

export default function ScrollLines() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 140, damping: 30, mass: 0.3 });

  // Page and screen size, measured in the browser.
  const dims = useRef({ page: 1_000_000, view: 800 });
  const tick = useMotionValue(0);
  const [strokeWidth, setStrokeWidth] = useState(3);

  useEffect(() => {
    const measure = () => {
      const width = Math.max(window.innerWidth, 1);
      dims.current = {
        page: Math.max(document.documentElement.scrollHeight, 1),
        view: window.innerHeight,
      };
      // The drawing is stretched to the page, so scale the stroke to keep it
      // the same thickness on every screen.
      setStrokeWidth((LINE_PX * 1000) / width);
      tick.set(tick.get() + 1);
    };

    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);

    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      ro.disconnect();
    };
  }, [tick]);

  // 0 → 1: how much of each line has been written so far.
  const progress = useTransform([smoothY, tick], ([y]: number[]) => {
    const { page, view } = dims.current;
    return Math.min(1, (y + view * LEAD) / page);
  });

  return (
    // Behind everything (-z-10), stretched over the full page height.
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <svg className="h-full w-full" viewBox="0 0 1000 4000" preserveAspectRatio="none">
        {lines.map((l, i) =>
          reduce ? (
            <path
              key={l.d}
              d={l.d}
              fill="none"
              stroke={l.color}
              strokeOpacity={l.opacity}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
          ) : (
            <Line
              key={l.d}
              d={l.d}
              color={l.color}
              opacity={l.opacity}
              strokeWidth={strokeWidth}
              progress={progress}
              staggerIndex={i}
            />
          )
        )}
      </svg>
    </div>
  );
}