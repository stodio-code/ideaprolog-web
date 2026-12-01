import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Judul seksi (h2) dengan deskripsi opsional. */
export function SectionHeading({
  title,
  id,
  description,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  className,
}: {
  title: ReactNode;
  /** id judul, untuk `aria-labelledby` pada seksi. */
  id?: string;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
      <Tag
        id={id}
        className={cn(
          "text-[clamp(1.875rem,1.2rem+2.2vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance",
          dark ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed text-pretty",
            align === "center" && "mx-auto",
            "max-w-[62ch]",
            dark ? "text-navy-200" : "text-ink-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
