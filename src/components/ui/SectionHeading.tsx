import { cn } from "@/lib/utils";
import { WaxDivider } from "@/components/ui/WaxPattern";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <Reveal
      className={cn(
        "flex flex-col",
        isCenter ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-4 font-display text-4xl leading-tight text-encre sm:text-5xl">
        {title}
      </h2>
      <WaxDivider className={cn("mt-6", isCenter ? "" : "!ml-0")} />
      {text && (
        <p
          className={cn(
            "mt-6 max-w-xl font-sans text-sm leading-relaxed text-encre-douce sm:text-base",
            !isCenter && "max-w-2xl"
          )}
        >
          {text}
        </p>
      )}
    </Reveal>
  );
}
