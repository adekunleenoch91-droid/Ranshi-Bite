"use client";

import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: string;
  highlight?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  align = "left",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <Reveal direction="up" blur={false}>
        <span className="eyebrow flex items-center gap-3 text-highlight">
          <span className="h-px w-8 bg-highlight/50" />
          {eyebrow}
        </span>
      </Reveal>
      <h2 className="font-display display-lg max-w-4xl text-white">
        <RevealText text={title} />
        {highlight && (
          <>
            {" "}
            <RevealText text={highlight} delay={0.1} gradient />
          </>
        )}
      </h2>
    </div>
  );
}
