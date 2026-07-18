"use client";

import { MapPin, Navigation } from "lucide-react";
import { wedding } from "@/data/wedding";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Location() {
  return (
    <section className="relative bg-champagne/40 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading eyebrow={wedding.location.eyebrow} title={wedding.location.title} />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 sm:items-center">
          <Reveal className="glass-panel flex flex-col gap-5 rounded-2xl p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-or)]/40 text-[var(--color-or-fonce)]">
              <MapPin size={20} strokeWidth={1.4} />
            </span>
            <div>
              <h3 className="font-display text-2xl text-encre">{wedding.location.venueName}</h3>
              <p className="mt-1 text-sm text-encre-douce">{wedding.location.address}</p>
            </div>
            <p className="text-sm leading-relaxed text-encre-douce">{wedding.location.text}</p>

            <a
              href={wedding.location.mapsDirectionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--color-or)] px-6 py-3 font-sans text-xs uppercase tracking-[0.2em] text-ivoire transition-transform hover:scale-[1.03] hover:bg-[var(--color-or-fonce)]"
            >
              <Navigation size={14} />
              Itinéraire
            </a>
          </Reveal>

          <Reveal
            delay={0.1}
            className="aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-or)]/25 shadow-sm sm:aspect-square"
          >
            <iframe
              title={`Carte — ${wedding.location.venueName}`}
              src={wedding.location.mapsEmbedSrc}
              className="h-full w-full grayscale-[15%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
