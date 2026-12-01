import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";

const tones = {
  white: "bg-white",
  muted: "bg-surface-muted",
  navy: "bg-navy-950 text-white",
} as const;

/** Seksi halaman dengan ritme vertikal yang seragam. */
export function Section({
  id,
  tone = "white",
  labelledBy,
  className,
  children,
}: {
  id?: string;
  tone?: keyof typeof tones;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-24 py-20 sm:py-28", tones[tone], className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
