"use client";

import { wedding } from "@/data/wedding";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DressCode() {
  return (
    <section className="relative bg-ivoire py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow={wedding.dressCode.eyebrow}
          title={wedding.dressCode.title}
          text={wedding.dressCode.text}
        />

        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-wrap justify-center gap-6 sm:gap-8">
            {wedding.dressCode.palette.map((color) => (
              <div key={color.name} className="flex flex-col items-center gap-3">
                <span
                  className="h-16 w-16 rounded-full border border-black/5 shadow-[0_2px_10px_rgba(0,0,0,0.08)] sm:h-20 sm:w-20"
                  style={{ backgroundColor: color.hex }}
                  aria-hidden="true"
                />
                <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-encre-douce">
                  {color.name}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mx-auto mt-12 max-w-md text-center font-serif-romantic text-lg italic text-encre-douce">
            {wedding.dressCode.avoid}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
