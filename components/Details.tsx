import type { CSSProperties, ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";
import { siteConfig } from "@/lib/siteConfig";

const mapsLink = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// A card pinned to a board: slightly tilted, with a pin on a top corner.
// rotate = tilt in degrees, pin = which top corner holds the pin.
function PinnedCard({
  rotate,
  pin,
  delay,
  lift = false,
  children,
}: {
  rotate: number;
  pin: "left" | "right";
  delay: number;
  lift?: boolean;
  children: ReactNode;
}) {
  return (
    <ScrollReveal delay={delay} className={lift ? "md:translate-y-6" : ""}>
      <div
        style={{ "--tilt": `${rotate}deg` } as CSSProperties}
        className="relative h-full rotate-[var(--tilt)] rounded-sm border border-forest/10 bg-ivory p-8 pt-10 shadow-[0_16px_34px_rgba(0,0,0,0.14)] transition-transform duration-300 hover:rotate-0 sm:p-9 sm:pt-11"
      >
        {/* The pin */}
        <span
          aria-hidden="true"
          className={`absolute -top-3 z-10 block h-6 w-6 rounded-full ${
            pin === "left" ? "left-5" : "right-5"
          }`}
          style={{
            background:
              "radial-gradient(circle at 32% 30%, #E58A99 0%, #8E1F33 45%, #4A0B18 100%)",
            boxShadow:
              "0 5px 6px rgba(0,0,0,0.30), inset -2px -2px 3px rgba(0,0,0,0.25)",
          }}
        />
        {children}
      </div>
    </ScrollReveal>
  );
}

export default function Details() {
  return (
    <section id="details" className="border-y border-forest/10 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6 sm:px-7">
        <ScrollReveal className="mx-auto mb-14 max-w-xl text-center sm:mb-16">
          <h2 className="font-display text-[clamp(2rem,4vw,2.9rem)] font-semibold text-wine-deep">
            The details
          </h2>
          <p className="mt-3.5 text-lg text-forest/80">
            Everything you need to know before the big day.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-x-9 gap-y-12 md:grid-cols-2 md:pb-6">
          {/* Top left: pin at its top left */}
          <PinnedCard rotate={-2.5} pin="left" delay={0}>
            <h3 className="font-display text-2xl font-semibold text-wine-deep">
              Date &amp; time
            </h3>
            <p className="mt-3.5 text-forest/80">{siteConfig.weddingDateDisplay}</p>
            <p className="mt-1.5 text-forest/80">Ceremony begins at 11:00 AM</p>
            <p className="mt-1.5 text-forest/80">Kindly arrive at least 20 minutes early</p>
          </PinnedCard>

          {/* Top right: pin at its top right */}
          <PinnedCard rotate={2} pin="right" delay={0.08} lift>
            <h3 className="font-display text-2xl font-semibold text-wine-deep">
              Church venue
            </h3>
            <p className="mt-3.5 text-forest/80">{siteConfig.venue.address}</p>
            <p className="mt-1.5 text-forest/80">{siteConfig.venue.note}</p>
            <a
              href={mapsLink(siteConfig.mapsQuery)}
              target="_blank"
              rel="noopener"
              className="mt-3.5 inline-block text-sm font-semibold text-wine underline underline-offset-4"
            >
              Get directions
            </a>
          </PinnedCard>

          {/* Bottom left: pin at its top right */}
          <PinnedCard rotate={1.8} pin="right" delay={0.16}>
            <h3 className="font-display text-2xl font-semibold text-wine-deep">
              Reception venue
            </h3>
            <p className="mt-3.5 font-semibold text-forest">{siteConfig.reception.name}</p>
            <p className="mt-1.5 text-forest/80">{siteConfig.reception.address}</p>
            <p className="mt-3.5 text-sm font-semibold text-wine-deep">
              {siteConfig.reception.directionsTitle}
            </p>
            <p className="mt-1 text-forest/80">{siteConfig.reception.directions}</p>
            <a
              href={mapsLink(siteConfig.receptionMapsQuery)}
              target="_blank"
              rel="noopener"
              className="mt-3.5 inline-block text-sm font-semibold text-wine underline underline-offset-4"
            >
              Get directions
            </a>
          </PinnedCard>

          {/* Bottom right: pin at its top right */}
          <PinnedCard rotate={-2.2} pin="right" delay={0.24} lift>
            <h3 className="font-display text-2xl font-semibold text-wine-deep">
              {siteConfig.colours.title}
            </h3>
            <div className="mt-4 flex gap-5">
              {siteConfig.colours.palette.map((c) => (
                <div key={c.hex} className="flex flex-col items-center gap-1.5">
                  <span
                    className="h-[34px] w-[34px] rounded-full border border-forest/10"
                    style={{ background: c.hex }}
                  />
                  <span className="text-xs text-forest/70">{c.name}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-forest/80">{siteConfig.colours.note}</p>
          </PinnedCard>
        </div>
      </div>
    </section>
  );
}