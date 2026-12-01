import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "teal" | "navy" | "neutral" | "on-dark";

const tones: Record<BadgeTone, string> = {
  teal: "bg-teal-50 text-teal-700 ring-teal-200",
  navy: "bg-navy-50 text-navy-800 ring-navy-200",
  neutral: "bg-surface-sunken text-ink-muted ring-slate-200",
  "on-dark": "bg-white/6 text-teal-200 ring-white/15",
};

/** Label status atau kategori singkat (format training, sektor, dst.). */
export function Badge({
  children,
  tone = "teal",
  dot = false,
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {dot && <span aria-hidden className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
