import { existsSync } from "node:fs";
import path from "node:path";
import { PdfDownloadLink, type PdfDownloadLinkProps } from "./pdf-download-link";

/** Cek keberadaan file PDF di `public/` (server, saat render/build). */
export function pdfExists(href: string): boolean {
  return existsSync(path.join(process.cwd(), "public", href));
}

/**
 * Tombol unduh PDF (FR-03) untuk server component.
 * Memeriksa file di `public/` saat build, sehingga tombol tidak pernah mengarah ke 404
 * sebelum PDF resmi diunggah.
 */
export function PdfDownloadButton(props: Omit<PdfDownloadLinkProps, "available">) {
  return <PdfDownloadLink {...props} available={pdfExists(props.href)} />;
}
