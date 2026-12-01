import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "PT Ideaprolog Indonesia — Konsultan Pengadaan, Manajemen Risiko & Idea Training Center";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Gambar Open Graph bermerek, diwarisi semua halaman. */
export default async function OpenGraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public/images/logo/ideaprolog-logo-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(70% 90% at 0% 0%, rgba(13,110,110,0.55), transparent 70%), #0a172d",
          color: "white",
        }}
      >
        <img src={logoSrc} width={264} height={72} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 980 }}>
            Mengamankan Eksekusi Proyek Strategis dengan Tata Kelola yang Tahan Uji Audit
          </div>
          <div style={{ fontSize: 28, color: "#c3cee2" }}>
            Konsultansi pengadaan, manajemen risiko & HPS, serta Idea Training Center
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#7cd0c9" }}>www.ideaprolog.com</div>
      </div>
    ),
    size,
  );
}
