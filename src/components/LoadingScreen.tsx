"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { wedding } from "@/data/wedding";
import { WaxBackdrop } from "@/components/ui/WaxPattern";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelTopRef = useRef<HTMLDivElement>(null);
  const panelBottomRef = useRef<HTMLDivElement>(null);
  const monogramRef = useRef<HTMLDivElement>(null);
  const counter = useRef({ value: 0 });

  useEffect(() => {
    const tl = gsap.timeline();

    // Progression du compteur — rythme volontairement irrégulier
    // pour éviter l'effet "barre de chargement" mécanique.
    tl.to(counter.current, {
      value: 100,
      duration: 2.6,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(counter.current.value)),
    });

    // Sortie : le monogramme se dissout pendant que deux rideaux
    // ivoire se referment puis balaient l'écran vers le haut/bas.
    tl.to(
      monogramRef.current,
      { opacity: 0, y: -12, duration: 0.5, ease: "power1.in" },
      "-=0.15"
    )
      .to(
        panelTopRef.current,
        { yPercent: -100, duration: 0.9, ease: "expo.inOut" },
        ">-0.1"
      )
      .to(
        panelBottomRef.current,
        { yPercent: 100, duration: 0.9, ease: "expo.inOut" },
        "<"
      )
      .to(overlayRef.current, { pointerEvents: "none", duration: 0 })
      .call(() => onComplete());

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={overlayRef} className="fixed inset-0 z-[100]">
      <div
        ref={panelTopRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-ivoire"
        style={{ willChange: "transform" }}
      />
      <div
        ref={panelBottomRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-ivoire"
        style={{ willChange: "transform" }}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-ivoire">
        <WaxBackdrop className="opacity-[0.06]" />

        <div ref={monogramRef} className="relative z-10 flex flex-col items-center gap-6">
          {/* Monogramme dessiné au trait */}
          <svg viewBox="0 0 220 120" className="h-24 w-44 sm:h-28 sm:w-52">
            <motion.text
              x="110"
              y="78"
              textAnchor="middle"
              fontFamily="var(--font-serif-romantic)"
              fontSize="72"
              fill="none"
              stroke="var(--color-or)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] as const }}
            >
              {wedding.couple.monogram}
            </motion.text>
          </svg>

          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-[var(--color-or)]/50" />
            <span className="eyebrow tracking-[0.4em] text-encre-douce">
              {progress.toString().padStart(2, "0")}
            </span>
            <span className="h-px w-10 bg-[var(--color-or)]/50" />
          </div>

          <p className="font-sans text-[0.65rem] uppercase tracking-[0.3em] text-encre-douce/70">
            {wedding.event.city} · {wedding.event.displayDate}
          </p>
        </div>
      </div>
    </div>
  );
}
