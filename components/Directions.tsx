import ScrollReveal from "./ScrollReveal";
import { siteConfig } from "@/lib/siteConfig";

const mapsLink = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const embedSrc = (q: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

function MapCard({
  title,
  name,
  address,
  query,
  delay,
}: {
  title: string;
  name?: string;
  address: string;
  query: string;
  delay: number;
}) {
  return (
    <ScrollReveal delay={delay}>
      <div className="h-full overflow-hidden rounded-sm border border-forest/10 bg-ivory shadow-[0_18px_40px_rgba(46,58,40,0.10)]">
        {/* The map picture. The invisible link on top makes the whole map tappable. */}
        <a
          href={mapsLink(query)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${title} in Google Maps`}
          className="relative block aspect-[4/3] w-full"
        >
          <iframe
            src={embedSrc(query)}
            title={`Map of ${title}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="pointer-events-none absolute inset-0 h-full w-full border-0"
          />
          <span className="absolute bottom-3 right-3 rounded-sm bg-wine-deep px-3 py-1.5 text-xs font-semibold text-ivory shadow-md">
            Tap to open in Google Maps
          </span>
        </a>

        <div className="p-6 text-center sm:p-7">
          <h3 className="font-display text-2xl font-semibold text-wine-deep">{title}</h3>
          {name && <p className="mt-2 font-semibold text-forest">{name}</p>}
          <p className="mt-1.5 text-forest/80">{address}</p>
          <a
            href={mapsLink(query)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center rounded-sm border border-wine-deep bg-wine-deep px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-wine"
          >
            Get directions
          </a>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function Directions() {
  return (
    <section id="directions" className="scroll-mt-20 border-y border-forest/10 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6 sm:px-7">
        <ScrollReveal className="mx-auto mb-12 max-w-xl text-center sm:mb-14">
          <h2 className="font-display text-[clamp(2rem,4vw,2.9rem)] font-semibold text-wine-deep">
            Get directions
          </h2>
          <p className="mt-3.5 text-lg text-forest/80">
            Tap a map to open it in Google Maps and find your way to us.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <MapCard
            title="Church venue"
            name={siteConfig.venue.name}
            address={siteConfig.venue.address}
            query={siteConfig.mapsQuery}
            delay={0}
          />
          <MapCard
            title="Reception venue"
            name={siteConfig.reception.name}
            address={siteConfig.reception.address}
            query={siteConfig.receptionMapsQuery}
            delay={0.1}
          />
        </div>
      </div>
    </section>
  );
}