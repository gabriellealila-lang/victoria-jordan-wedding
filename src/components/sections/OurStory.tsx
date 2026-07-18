"use client";

import { wedding } from "@/data/wedding";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WaxDivider } from "@/components/ui/WaxPattern";

export function OurStory() {
  return (
    <section id="notre-histoire" className="relative bg-ivoire py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        {/* Ouverture — mot de bienvenue */}
        <Reveal className="flex flex-col items-center">
          <span className="eyebrow">{wedding.welcome.eyebrow}</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-encre sm:text-5xl">
            {wedding.welcome.title}
          </h2>
          <WaxDivider className="mt-6" />
          <p className="mt-6 max-w-xl font-sans text-sm leading-relaxed text-encre-douce sm:text-base">
            {wedding.welcome.text}
          </p>
        </Reveal>
      </div>

      {/* Frise chronologique */}
      <div className="mx-auto mt-24 max-w-4xl px-6">
        <SectionHeading eyebrow={wedding.story.eyebrow} title={wedding.story.title} />

        <ol className="relative mt-16 flex flex-col gap-12 sm:gap-0">
          {/* Ligne verticale dorée */}
          <span
            aria-hidden="true"
            className="absolute left-4 top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-transparent via-[var(--color-or)]/60 to-transparent sm:block sm:left-1/2 sm:-translate-x-1/2"
          />

          {wedding.story.milestones.map((milestone, index) => {
            const isEven = index % 2 === 0;
            return (
              <Reveal
                as="li"
                key={milestone.year}
                delay={index * 0.05}
                className={cn(
                  "relative flex flex-col gap-4 sm:grid sm:grid-cols-2 sm:items-center sm:gap-12 sm:py-8",
                  !isEven && "sm:[&>*:first-child]:order-2"
                )}
              >
                <div className={isEven ? "sm:text-right" : "sm:text-left"}>
                  <div
                    className={cn(
                      "glass-panel inline-flex flex-col rounded-2xl px-6 py-5 text-left",
                      isEven ? "sm:items-end sm:text-right" : "sm:items-start sm:text-left"
                    )}
                  >
                    <span className="font-serif-romantic text-3xl italic text-gradient-or">
                      {milestone.year}
                    </span>
                    <h3 className="mt-2 font-display text-xl text-encre">{milestone.title}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-encre-douce">
                      {milestone.text}
                    </p>
                  </div>
                </div>

                {/* Marqueur central */}
                <span className="absolute left-4 top-1 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[var(--color-or)] bg-ivoire sm:left-1/2" />

                <div aria-hidden="true" className="hidden sm:block" />
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
