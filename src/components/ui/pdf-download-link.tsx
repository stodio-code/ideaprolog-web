import { cn } from "@/lib/cn";
import { type ButtonSize, type ButtonVariant, buttonStyles } from "./button";
import { DownloadIcon } from "./icons";
import { TrackedAnchor } from "./tracked-link";

export type PdfDownloadLinkProps = {
  href: string;
  fileName: string;
  category: "company_profile" | "silabus";
  label: string;
  /** Hasil pemeriksaan file di server; false = tombol nonaktif "segera tersedia". */
  available: boolean;
  sourcePage?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

/** Tampilan tombol unduh PDF + event `file_download_pdf`. Aman dipakai di client component. */
export function PdfDownloadLink({
  href,
  fileName,
  category,
  label,
  available,
  sourcePage = "auto",
  variant = "secondary",
  size = "md",
  className,
}: PdfDownloadLinkProps) {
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
