"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { type Client, clients } from "@/data/clients";
import { cn } from "@/lib/cn";

/** Tinggi tampil menyeimbangkan bobot visual logo lebar vs. logo persegi. */
function logoHeight(c: Client) {
  const ratio = c.width / c.height;
  if (ratio >= 4) return "h-7 sm:h-8";
  if (ratio >= 1.8) return "h-9 sm:h-10";
  return "h-11 sm:h-12";
}

function LogoRow({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={cn(
        "flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20",
        hidden && "motion-reduce:hidden",
        "motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-12 motion-reduce:gap-y-8 motion-reduce:pr-0",
      )}
    >
      {clients.map((c) => (
        <li key={c.name} className="flex shrink-0 items-center">
          <Image
            src={c.logo}
            alt={hidden ? "" : c.name}
            width={c.width}
            height={c.height}
            sizes="200px"
            className={cn("w-auto max-w-44 object-contain", logoHeight(c))}
          />
        </li>
      ))}
    </ul>
  );
}

/** Daftar klien berjalan (Beranda, setelah Hero). */
export function ClientMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-labelledby="klien-title" className="border-b border-slate-200/70 bg-white py-14 sm:py-16">
      <Container className="flex items-center justify-between gap-6">
        <h2 id="klien-title" className="text-sm font-medium text-ink-muted sm:text-base">
          Dipercaya instansi pemerintah, BUMN, BUMD, dan korporasi
        </h2>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium text-ink-muted ring-1 ring-inset ring-slate-200 transition-colors hover:bg-surface-muted hover:text-navy-900 motion-reduce:hidden"
        >
          <span aria-hidden className="flex size-3 items-center justify-center gap-[3px]">
            {paused ? (
              <svg viewBox="0 0 12 12" className="size-3 fill-current">
                <path d="M3 1.5v9l7.5-4.5z" />
              </svg>
            ) : (
              <>
                <span className="h-3 w-[3px] rounded-sm bg-current" />
                <span className="h-3 w-[3px] rounded-sm bg-current" />
              </>
            )}
          </span>
          {paused ? "Putar" : "Jeda"}
          <span className="sr-only"> daftar klien berjalan</span>
        </button>
      </Container>

      <div className="group mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] motion-reduce:[mask-image:none]">
        <div
          className={cn(
            "flex w-max animate-marquee group-hover:[animation-play-state:paused]",
            paused && "[animation-play-state:paused]",
            "motion-reduce:w-full motion-reduce:animate-none motion-reduce:justify-center motion-reduce:px-5",
          )}
        >
          <LogoRow />
          <LogoRow hidden />
        </div>
      </div>
    </section>
  );
}
