import { existsSync } from "node:fs";
import path from "node:path";
import { cn } from "@/lib/cn";
import { type ButtonSize, type ButtonVariant, buttonStyles } from "./button";
import { DownloadIcon } from "./icons";
import { TrackedAnchor } from "./tracked-link";

type Props = {
  /** Path publik, mis. `/documents/company-profile-ideaprolog.pdf`. */
  href: string;
  fileName: string;
  category: "company_profile" | "silabus";
  label: string;
  /** Halaman sumber untuk event; default: path halaman saat diklik. */
  sourcePage?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

/**
 * Tombol unduh PDF (FR-03) + event `file_download_pdf`.
 * Server component: memeriksa keberadaan file di `public/` saat render/build,
 * sehingga tombol tidak pernah mengarah ke 404 sebelum PDF resmi diunggah.
 */
export function PdfDownloadButton({
  href,
  fileName,
  category,
  label,
  sourcePage = "auto",
  variant = "secondary",
  size = "md",
  className,
}: Props) {
  const available = existsSync(path.join(process.cwd(), "public", href));

  if (!available) {
    return (
      <span
        className={cn(buttonStyles(variant, size, className), "cursor-not-allowed opacity-60 hover:translate-y-0")}
        aria-disabled="true"
        title="Dokumen sedang disiapkan"
      >
        <DownloadIcon className="size-4" />
        {label} (segera tersedia)
      </span>
    );
  }

  return (
    <TrackedAnchor
      href={href}
      download={fileName}
      className={buttonStyles(variant, size, className)}
      event="file_download_pdf"
      params={{ file_name: fileName, file_category: category, source_page: sourcePage }}
    >
      <DownloadIcon className="size-4" />
      {label}
      <span className="sr-only"> (PDF)</span>
    </TrackedAnchor>
  );
}
