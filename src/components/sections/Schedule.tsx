"use client";

import { Church, Sparkles, GlassWater, UtensilsCrossed, PartyPopper } from "lucide-react";
import { wedding } from "@/data/wedding";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [Church, Sparkles, GlassWater, UtensilsCrossed, PartyPopper];

export function Schedule() {
  return (
    <section className="relative bg-ivoire py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow={wedding.schedule.eyebrow} title={wedding.schedule.title} />

        <ol className="relative mt-16 flex flex-col gap-8">
          <span
            aria-hidden="true"
            className="absolute left-[27px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-transparent via-[var(--color-or)]/50 to-transparent"
          />

          {wedding.schedule.events.map((event, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal as="li" key={event.time} delay={index * 0.06} className="relative flex gap-6">
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--color-or)]/40 bg-ivoire text-[var(--color-or-fonce)] shadow-sm">
                  <Icon size={20} strokeWidth={1.4} />
                </span>

                <div className="glass-panel flex-1 rounded-2xl px-6 py-5">
                  <span className="font-serif-romantic text-xl italic text-gradient-or">
                    {event.time}
                  </span>
                  <h3 className="mt-1 font-display text-lg text-encre sm:text-xl">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-encre-douce">
                    {event.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
