import { Heart } from "lucide-react";
import { wedding } from "@/data/wedding";
import { WaxDivider } from "@/components/ui/WaxPattern";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-encre py-16 text-ivoire sm:py-20">
      <div className="mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
        <span className="font-serif-romantic text-4xl italic text-[var(--color-or-clair)] sm:text-5xl">
          {wedding.couple.monogram}
        </span>

        <WaxDivider className="mt-6 text-[var(--color-or-clair)]" />

        <p className="mt-6 font-display text-xl text-ivoire sm:text-2xl">
          {wedding.footer.thankYou}
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ivoire/70">
          {wedding.footer.text}
        </p>

        <p className="mt-6 font-sans text-xs uppercase tracking-[0.3em] text-[var(--color-or-clair)]">
          {wedding.footer.hashtag}
        </p>

        <div className="mt-10 flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.2em] text-ivoire/50">
          <span>{wedding.event.displayDate}</span>
          <Heart size={10} className="fill-current" />
          <span>
            {wedding.event.city}, {wedding.event.country}
          </span>
        </div>
      </div>
    </footer>
  );
}
