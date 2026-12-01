import type { ReactNode } from "react";
import { Container } from "./container";

/** Intro navy di awal setiap halaman (header transparan di atasnya). */
export function PageIntro({
  title,
  lead,
  kicker,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  /** Konteks singkat di atas judul, mis. nama halaman induk. */
  kicker?: ReactNode;
  /** Tombol aksi atau konten tambahan di bawah lead. */
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pt-[calc(8rem+env(safe-area-inset-top))] pb-16 sm:pt-40 sm:pb-20">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_70%_at_15%_0%,rgba(13,110,110,0.32),transparent_70%),radial-gradient(40%_60%_at_90%_10%,rgba(61,86,131,0.35),transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(rgba(148,166,198,0.35)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(60%_80%_at_20%_10%,black,transparent)]"
      />
      <Container>
        <div className="max-w-3xl animate-enter">
          {kicker && <p className="text-sm font-semibold text-teal-300">{kicker}</p>}
          <h1 className="mt-3 bg-gradient-to-b from-white from-40% to-navy-200 bg-clip-text pb-[0.1em] text-[clamp(2.25rem,1.4rem+3.4vw,3.75rem)] leading-[1.06] font-bold tracking-[-0.035em] text-balance text-transparent">
            {title}
          </h1>
          {lead && (
            <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-pretty text-navy-200">{lead}</p>
          )}
        </div>
        {children && <div className="mt-9 animate-enter [animation-delay:120ms]">{children}</div>}
      </Container>
    </section>
  );
}
