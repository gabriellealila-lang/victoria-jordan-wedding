"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { WaxBackdrop } from "@/components/ui/WaxPattern";
import { Reveal } from "@/components/ui/Reveal";

interface TimeLeft {
  jours: number;
  heures: number;
  minutes: number;
  secondes: number;
}

function computeTimeLeft(): TimeLeft {
  const diff = new Date(wedding.event.isoDate).getTime() - Date.now();
  const clamped = Math.max(diff, 0);

  return {
    jours: Math.floor(clamped / (1000 * 60 * 60 * 24)),
    heures: Math.floor((clamped / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((clamped / (1000 * 60)) % 60),
    secondes: Math.floor((clamped / 1000) % 60),
  };
}

function Digit({ value }: { value: number }) {
  const display = value.toString().padStart(2, "0");
  return (
    <div className="relative h-16 w-14 overflow-hidden sm:h-20 sm:w-20">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={display}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex items-center justify-center font-display text-4xl text-encre sm:text-6xl"
        >
          {display}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(computeTimeLeft());
    const initial = setTimeout(update, 0);
    const interval = setInterval(update, 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, []);

  const units: { label: string; value: number }[] = [
    { label: "Jours", value: timeLeft?.jours ?? 0 },
    { label: "Heures", value: timeLeft?.heures ?? 0 },
    { label: "Minutes", value: timeLeft?.minutes ?? 0 },
    { label: "Secondes", value: timeLeft?.secondes ?? 0 },
  ];

  return (
    <section className="relative overflow-hidden bg-champagne py-24 sm:py-32">
      <WaxBackdrop className="opacity-[0.05]" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <Reveal>
          <span className="eyebrow">Compte à rebours</span>
          <p className="mt-4 font-serif-romantic text-2xl italic text-encre-douce sm:text-3xl">
            Il ne reste plus que…
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="glass-panel mt-10 grid grid-cols-4 gap-3 rounded-2xl px-4 py-6 sm:gap-8 sm:px-12 sm:py-10">
            {units.map((unit) => (
              <div key={unit.label} className="flex flex-col items-center">
                <Digit value={unit.value} />
                <span className="mt-2 font-sans text-[0.6rem] uppercase tracking-[0.25em] text-encre-douce sm:text-xs">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
