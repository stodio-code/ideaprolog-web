"use client";

import Link from "next/link";
import { type KeyboardEvent, useId, useRef, useState } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { Pillar } from "@/data/services";
import { cn } from "@/lib/cn";
import { PillarScene } from "./pillar-scenes";

/** Tiga pilar sebagai tab; ilustrasi animasi di bawahnya berganti sesuai pilar aktif. */
export function PillarExplorer({ pillars }: { pillars: Pillar[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const current = pillars[active];

  function onKeyDown(e: KeyboardEvent) {
    const keys = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const last = pillars.length - 1;
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? last
          : e.key === "ArrowRight" || e.key === "ArrowDown"
            ? (active + 1) % pillars.length
            : (active - 1 + pillars.length) % pillars.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="mt-14">
      <div role="tablist" aria-label="Pilar layanan" onKeyDown={onKeyDown} className="grid gap-4 md:grid-cols-3">
        {pillars.map((p, i) => {
          const selected = i === active;
          return (
            <button
              key={p.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${p.slug}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "group relative flex h-full flex-col rounded-3xl p-6 text-left transition-[background-color,box-shadow,transform] duration-300 ease-out sm:p-7",
                selected
                  ? "bg-white shadow-[0_24px_48px_-30px_rgba(15,35,66,0.45)] ring-2 ring-teal-600"
                  : "bg-white/60 ring-1 ring-slate-200 hover:-translate-y-0.5 hover:bg-white hover:ring-slate-300",
              )}
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden
                  className={cn(
                    "size-2.5 shrink-0 rounded-full transition-colors duration-300",
                    selected ? "bg-teal-600" : "bg-slate-300 group-hover:bg-slate-400",
                  )}
                />
                <span className="text-xl leading-snug font-bold tracking-tight text-navy-900">{p.title}</span>
              </span>
              <span className="mt-3 block leading-relaxed text-ink-muted">{p.summary}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${current.slug}`}
        className="mt-6 rounded-[2rem] bg-surface-muted p-4 ring-1 ring-slate-200/80 sm:p-6"
      >
        <PillarScene key={current.slug} slug={current.slug} />
        <div className="mt-5 flex flex-col gap-3 border-t border-slate-200/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-muted">{current.points.join(", ")}</p>
          <Link
            href={current.href}
            className="group/link inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full text-sm font-semibold text-teal-700 underline decoration-teal-300 underline-offset-4 transition-colors hover:decoration-teal-600 sm:self-auto"
          >
            {current.cta}
            <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
