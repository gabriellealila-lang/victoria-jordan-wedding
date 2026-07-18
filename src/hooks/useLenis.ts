"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * Initialise Lenis pour un défilement fluide et premium.
 * `enabled` permet de suspendre le scroll (ex: pendant l'écran
 * de chargement) sans démonter/remonter toute la logique.
 */
export function useLenis(enabled: boolean = true) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let frameId: number;
    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }
    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (enabled) {
      lenisRef.current.start();
    } else {
      lenisRef.current.stop();
    }
  }, [enabled]);

  return lenisRef;
}
