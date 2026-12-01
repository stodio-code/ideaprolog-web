import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  partialPrefetching: true,
  // Pertahankan URL dari website WordPress lama agar tautan & SEO tidak putus.
  async redirects() {
    const oldProfiles: Record<string, string> = {
      "/mirzasilatama": "mirza-silatama",
      "/profil-nandang-sutisna": "nandang-sutisna",
      "/profil-saepul-rizal": "saepul-rizal",
      "/profil-agung-dwijosasongko": "agung-dwijosasongko",
      "/profil-noki-amin": "noki-mulyanto-amin",
      "/profil-erwin-syahroni": "erwin-syahroni",
      "/profil-rasiban-e-procurement": "rasiban",
      "/profil-yofie-permana": "yofie-permana",
      "/profil-pietra-azwar": "pietra-azwar",
      "/profil-ibrahim-trihaji": "ibrahim-trihaji",
    };
    // Profil yang tidak lagi tampil di Profil Perusahaan 2026 diarahkan ke bagian tim.
    const onPage = new Set([
      "nandang-sutisna",
      "mirza-silatama",
      "noki-mulyanto-amin",
      "erwin-syahroni",
      "saepul-rizal",
      "agung-dwijosasongko",
      "ibrahim-trihaji",
    ]);
    return [
      { source: "/timkami", destination: "/tentang-kami#tim", permanent: true },
      { source: "/tim-kami", destination: "/tentang-kami#tim", permanent: true },
      ...Object.entries(oldProfiles).map(([source, slug]) => ({
        source,
        destination: `/tentang-kami#${onPage.has(slug) ? slug : "tim"}`,
        permanent: true,
      })),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
