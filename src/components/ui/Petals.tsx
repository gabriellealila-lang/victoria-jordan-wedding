"use client";

import { useEffect, useState } from "react";

type Petal = {
  left: string;
  delay: string;
  duration: string;
};

export function Petals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generatedPetals = Array.from({ length: 40 }).map(() => ({
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${Math.random() * 8 + 6}s`,
    }));

    setPetals(generatedPetals);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50">
      {petals.map((petal, index) => (
        <span
          key={index}
          className="petal absolute"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}
    </div>
  );
}