"use client";

import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

// Soft, curvy lines that run down the whole page, BEHIND the content.
// They scroll with the page and are revealed downward as you scroll.
// Edit, add or remove entries freely.
const lines = [
  {
    d: "M 80 0 C 220 300, -60 600, 120 900 S 20 1500, 140 1800 S -20 2400, 110 2700 S 60 3500, 130 4000",
    color: "#6E1423",
    opacity: 0.14,
  },
  {
    d: "M 920 0 C 780 350, 1060 700, 880 1050 S 980 1650, 860 2000 S 1040 2600, 890 2900 S 940 3600, 870 4000",
    color: "#C9A24B",
    opacity: 0.22,
  },
  {
    d: "M 270 0 C 360 250, 180 500, 290 850 S 210 1400, 300 1750 S 190 2300, 280 2650 S 230 3500, 310 4000",
    color: "#C9A24B",
    opacity: 0.14,
  },
  {
    d: "M 730 0 C 640 300, 790 600, 710 950 S 800 1500, 700 1850 S 790 2400, 720 2750 S 780 3500, 690 4000",
    color: "#6E1423",
    opacity: 0.12,
  },
];

// How much of the page height is already showing when you are at the very top (percent).
const START = 22;

export default function ScrollLines() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  // Percent of the page still hidden at the bottom: shrinks to 0 as you scroll down.
  const hidden = useTransform(smooth, [0, 1], [100 - START, 0]);
  const clip = useMotionTemplate`inset(0 0 ${hidden}% 0)`;

  return (
    // Behind everything (-z-10), stretched over the full page height.
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      style={reduce ? undefined : { clipPath: clip, WebkitClipPath: clip }}
    >
      <svg className="h-full w-full" viewBox="0 0 1000 4000" preserveAspectRatio="none">
        {lines.map((l) => (
          <path
            key={l.d}
            d={l.d}
            fill="none"
            stroke={l.color}
            strokeOpacity={l.opacity}
            strokeWidth={0.8}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </motion.div>
  );
}
