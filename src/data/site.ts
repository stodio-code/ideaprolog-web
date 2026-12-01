/**
 * Data global situs: navigasi, kontak, ekosistem, dan dokumen (PRD §5, FR-01, FR-03).
 * Konten halaman lama (sejarah, tim, unit bisnis) tetap di `company.ts`.
 */

export const site = {
  name: "PT Ideaprolog Indonesia",
  shortName: "Ideaprolog",
  // Domain utama yang aktif. Ganti ke https://www.ideaprolog.com bila www sudah punya DNS & dijadikan domain utama di Vercel.
  url: "https://ideaprolog.com",
  title: "PT Ideaprolog Indonesia — Konsultan Pengadaan, Manajemen Risiko & Idea Training Center",
  description:
    "Layanan konsultansi tata kelola pengadaan, penyusunan HPS, manajemen kontrak, dan pelatihan profesional untuk instansi pemerintah, BUMN, BUMD, dan korporasi.",
  logo: {
    color: "/images/logo/ideaprolog-logo.png",
    white: "/images/logo/ideaprolog-logo-white.png",
  },
  copyrightYear: 2026,
} as const;

export type NavItem = { href: string; label: string };

export const mainNav: NavItem[] = [
  { href: "/", label: "Beranda" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/layanan-konsultansi", label: "Layanan Konsultansi" },
  { href: "/training-center", label: "Idea Training Center" },
  { href: "/portofolio", label: "Portofolio" },
  { href: "/hubungi-kami", label: "Hubungi Kami" },
];

export const headerCta = {
  label: "Minta Penawaran / Jadwal Training",
  shortLabel: "Minta Penawaran",
  href: "/hubungi-kami",
} as const;

export const contactInfo = {
  emails: [
    { label: "Umum & proposal", address: "ideaprolog@gmail.com" },
    { label: "Informasi", address: "info@ideaprolog.com" },
    { label: "Idea Training Center", address: "lpp.ideatraining@gmail.com" },
  ],
  // Satu kantor untuk PT Ideaprolog Indonesia & Idea Training Center.
  office: {
    name: "Grha Ideaprolog",
    street: "Jalan Bukit Cimanggu City Raya K1/40",
    district: "Tanah Sareal, Kota Bogor",
  },
  mapsUrl: "https://maps.app.goo.gl/kVB6RMSPGwXFxYas6",
} as const;

export const ecosystemLinks = [
  {
    name: "Dr. Nandang Sutisna",
    description: "Profil, gagasan, dan karya pimpinan kami",
    href: "https://www.nandangsutisna.com",
    domain: "nandangsutisna.com",
  },
  {
    name: "Public Procurement Institute",
    description: "Lembaga riset independen pengadaan publik",
    href: "https://www.publicprocurement.or.id",
    domain: "publicprocurement.or.id",
  },
] as const;

/**
 * Dokumen unduhan (FR-03). Letakkan file di `public/documents/` dengan nama yang sama;
 * tombol unduh otomatis aktif begitu file ditemukan saat build.
 */
export const documents = {
  companyProfile: {
    href: "/documents/profil-perusahaan-ideaprolog-2026.pdf",
    fileName: "Profil Perusahaan IDEAPROLOG 2026.pdf",
    label: "Unduh Company Profile",
  },
} as const;
