import type { Metadata } from "next";
import { site } from "@/data/site";

/**
 * Metadata unik per halaman (PRD FR-06): title, description, canonical, Open Graph, Twitter.
 * Gambar OG: `src/app/opengraph-image.tsx`.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  /** Judul halaman tanpa nama perusahaan; template layout menambahkan " | PT Ideaprolog Indonesia". */
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : site.title;
  // Objek openGraph milik halaman tidak mewarisi gambar dari opengraph-image, jadi disebut eksplisit.
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: site.title };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}

/** Serialisasi JSON-LD yang aman untuk disisipkan ke <script> (escape "<"). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
