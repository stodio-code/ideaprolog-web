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
      className={[
        "relative",
        // Tanpa bingkai: tepi atas-bawah (dan kiri-kanan di layar lebar) memudar ke latar hero.
        "[mask-image:linear-gradient(to_bottom,transparent,#000_16%,#000_74%,transparent)]",
        "sm:[mask-image:linear-gradient(to_bottom,transparent,#000_16%,#000_74%,transparent),radial-gradient(ellipse_62%_120%_at_50%_50%,#000_62%,transparent_100%)]",
        "sm:[mask-composite:intersect] sm:[-webkit-mask-composite:source-in]",
      ].join(" ")}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Ilustrasi siklus pengadaan: perencanaan, penyusunan HPS, pemilihan penyedia, kontrak, hingga audit, setiap tahap diperiksa dan tercentang."
        className="block h-[32rem] w-full opacity-0 transition-opacity duration-700 data-[ready=true]:opacity-100 sm:h-[28rem] lg:h-[31rem]"
      />
    </div>
  );
}
