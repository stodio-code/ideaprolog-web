import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const surface =
  "rounded-3xl bg-white p-6 ring-1 ring-slate-200/80 sm:p-8";

/** Kartu konten. Dengan `href`, seluruh kartu menjadi tautan dan terangkat 2px saat di-hover. */
export function Card({
  children,
  href,
  className,
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  if (!href) return <div className={cn(surface, className)}>{children}</div>;
  return (
    <Link
      href={href}
      className={cn(
        surface,
        "group block transition-[transform,box-shadow] duration-300 ease-out",
        "hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(15,35,66,0.35)] hover:ring-slate-300",
        className,
      )}
    >
      {children}
    </Link>
  );
}
