"use client";

import { useState } from "react";
import { Gift, Copy, Check } from "lucide-react";
import { wedding } from "@/data/wedding";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Gifts() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(wedding.gifts.bankDetails.iban);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Le presse-papier peut être indisponible (permissions navigateur) —
      // l'IBAN reste visible et copiable manuellement.
    }
  }

  return (
    <section className="relative bg-champagne/40 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-6">
        <SectionHeading
          eyebrow={wedding.gifts.eyebrow}
          title={wedding.gifts.title}
          text={wedding.gifts.text}
        />

        <Reveal delay={0.15}>
          <div className="glass-panel mt-14 flex flex-col items-center gap-4 rounded-2xl p-8 text-center sm:p-10">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-or)]/40 text-[var(--color-or-fonce)]">
              <Gift size={22} strokeWidth={1.3} />
            </span>
            <h3 className="font-display text-2xl text-encre">{wedding.gifts.registryName}</h3>
            <p className="max-w-sm text-sm leading-relaxed text-encre-douce">
              {wedding.gifts.registryNote}
            </p>

            <div className="mt-4 w-full rounded-xl border border-[var(--color-or)]/25 bg-ivoire/70 p-5 text-left">
              <dl className="flex flex-col gap-2 font-sans text-sm text-encre">
                <div className="flex justify-between gap-4">
                  <dt className="text-encre-douce">Titulaire</dt>
                  <dd className="text-right">{wedding.gifts.bankDetails.accountName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-encre-douce">Banque</dt>
                  <dd>{wedding.gifts.bankDetails.bank}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-encre-douce">IBAN</dt>
                  <dd className="flex items-center gap-2">
                    <span className="font-mono text-xs sm:text-sm">
                      {wedding.gifts.bankDetails.iban}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      aria-label="Copier l'IBAN"
                      className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--color-or-fonce)] transition-colors hover:bg-[var(--color-or)]/10"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
