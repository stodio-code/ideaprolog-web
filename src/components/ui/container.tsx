import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Satu garis tepi kiri-kanan untuk seluruh situs. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}
