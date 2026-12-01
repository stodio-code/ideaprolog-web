"use client";

import { useEffect, useRef } from "react";
import type { FlowStage } from "./procurement-flow";

/**
 * Bingkai visual Hero. Engine canvas dimuat terpisah (dynamic import) setelah
 * hidrasi agar tidak menunda headline (LCP). Animasi berhenti saat keluar layar,
 * saat tab tidak aktif, dan diganti satu bingkai diam bila pengguna memilih
 * `prefers-reduced-motion`.
 */
export function HeroVisual({ stages }: { stages: FlowStage[] }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!canvas || !frame) return;

    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const [{ createProcurementFlow }] = await Promise.all([
        import("./procurement-flow"),
        document.fonts?.ready ?? Promise.resolve(),
      ]);
      if (disposed) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      const flow = createProcurementFlow(canvas, {
        stages,
        reducedMotion: reduced.matches,
        fontFamily: getComputedStyle(document.body).fontFamily,
      });
      if (!flow) return;
      canvas.dataset.ready = "true";

      let inView = true;
      const sync = () => (inView && !document.hidden ? flow.start() : flow.stop());

      const io = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        sync();
      });
      io.observe(frame);

      const ro = new ResizeObserver(() => flow.resize());
      ro.observe(canvas);

      const finePointer = window.matchMedia("(pointer: fine)").matches;
      const onPointer = (e: PointerEvent) => {
        flow.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
      };
      if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });
      document.addEventListener("visibilitychange", sync);
      sync();

      cleanup = () => {
        flow.destroy();
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", sync);
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [stages]);

  return (
    <div
      ref={frameRef}
      className="relative overflow-hidden rounded-t-[2rem] bg-[radial-gradient(120%_90%_at_50%_0%,rgba(124,208,201,0.14),transparent_60%),linear-gradient(180deg,rgba(22,42,75,0.9),rgba(10,23,45,1))] ring-1 ring-inset ring-white/10 sm:rounded-t-[2.5rem]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/50 to-transparent" />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Ilustrasi siklus pengadaan: perencanaan, penyusunan HPS, pemilihan penyedia, kontrak, hingga audit, setiap tahap diperiksa dan tercentang."
        className="block h-[30rem] w-full opacity-0 transition-opacity duration-700 data-[ready=true]:opacity-100 sm:h-[26rem] lg:h-[28rem]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-950 to-transparent" />
    </div>
  );
}
