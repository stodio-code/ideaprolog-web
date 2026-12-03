import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "accent" | "secondary" | "light" | "ghost-dark";
export type ButtonSize = "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-navy-900 text-white hover:bg-navy-800 shadow-[0_1px_0_rgba(255,255,255,0.08)_inset]",
  accent: "bg-teal-600 text-white hover:bg-teal-700",
  secondary: "bg-white text-navy-900 ring-1 ring-inset ring-slate-300 hover:ring-navy-300 hover:bg-surface-muted",
  light: "bg-white text-navy-900 hover:bg-teal-50 [--cta-shine:rgb(13_110_110/0.4)] [--cta-spark:var(--color-teal-500)]",
  "ghost-dark": "bg-white/8 text-white ring-1 ring-inset ring-white/15 hover:bg-white/14 hover:ring-white/25",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2 text-sm",
  lg: "min-h-12 px-6 py-2.5 text-[0.9375rem]",
};

/**
 * Isyarat perhatian untuk tombol konversi utama (proposal, kirim form, in-house training):
 * pendar tosca, kilau kaca menyapu, dan bintang kecil berkelip tiap 5 detik. Tambahkan lewat className. Lihat .cta-attn di globals.css.
 */
export const ctaAttention = "cta-attn";

/** Kelas tombol yang dipakai bersama oleh <Button>, <ButtonLink>, dan tautan khusus. */
export function buttonStyles(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(
    "group/button inline-flex items-center justify-center gap-2 rounded-full text-center font-semibold sm:whitespace-nowrap",
    "transition-[background-color,box-shadow,color,transform] duration-200 ease-out",
    "hover:-translate-y-px active:translate-y-0 active:scale-[0.98]",
    "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal-500",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; className?: string; children: ReactNode };

export function Button({ variant, size, className, ...props }: Common & ComponentProps<"button">) {
  return <button type="button" className={buttonStyles(variant, size, className)} {...props} />;
}

export function ButtonLink({ variant, size, className, ...props }: Common & ComponentProps<typeof Link>) {
  return <Link className={buttonStyles(variant, size, className)} {...props} />;
}

/** Ikon yang bergeser sedikit saat tombol di-hover. */
export function ButtonIcon({ children }: { children: ReactNode }) {
  return (
    <span className="-mr-1 inline-flex size-4 transition-transform duration-200 ease-out group-hover/button:translate-x-0.5">
      {children}
    </span>
  );
}
