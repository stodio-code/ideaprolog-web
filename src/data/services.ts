/**
 * Pilar & paket layanan PT Ideaprolog Indonesia.
 * Sumber: PRD §5 (struktur & nama layanan) dan Profil Perusahaan Ideaprolog 2026
 * (cakupan layanan konsultasi, pelatihan, dan hukum).
 */

export type Pillar = {
  slug: string;
  title: string;
  summary: string;
  points: string[];
  href: string;
  cta: string;
  image: { src: string; alt: string; width: number; height: number };
};

export const pillars: Pillar[] = [
  {
    slug: "tata-kelola",
    title: "Tata Kelola & Pedoman Pengadaan",
    summary:
      "Kami menyusun Peraturan Direksi, pedoman, dan SOP pengadaan yang lincah namun tetap selaras dengan prinsip GCG dan regulasi yang berlaku.",
    points: ["Perdir & SOP PBJ BUMN/BUMD", "SOP PBJ Pemerintah (K/L/D/I)", "Riset & benchmarking pengadaan"],
    href: "/layanan-konsultansi#pedoman-sop",
    cta: "Lihat layanan tata kelola",
    image: {
      src: "/images/kegiatan/rapat-konsultasi.jpg",
      alt: "Tim Ideaprolog dalam rapat konsultasi bersama klien",
      width: 1280,
      height: 720,
    },
  },
  {
    slug: "risiko-hps-audit",
    title: "Manajemen Risiko Proyek, HPS & Audit Kontrak",
    summary:
      "Kami mendampingi penyusunan HPS yang akuntabel, probity advisory proyek strategis, dan review kontrak agar keputusan Anda tahan uji audit.",
    points: ["Owner's estimate / HPS akuntabel", "Probity advisory proyek strategis", "Review kontrak & mitigasi sengketa"],
    href: "/layanan-konsultansi#probity-advisory",
    cta: "Lihat layanan risiko & audit",
    image: {
      src: "/images/kegiatan/diskusi-klien.png",
      alt: "Diskusi pendampingan pengadaan bersama klien",
      width: 720,
      height: 480,
    },
  },
  {
    slug: "training-center",
    title: "Idea Training Center",
    summary:
      "Public training, in-house training, dan persiapan sertifikasi BNSP & AAPM bagi pengelola pengadaan, diajar langsung oleh para praktisi.",
    points: ["Public & in-house training", "Sertifikasi BNSP & AAPM", "Webinar lintas lokasi"],
    href: "/training-center",
    cta: "Lihat program pelatihan",
    image: {
      src: "/images/kegiatan/presentasi-founder.png",
      alt: "Pemateri Ideaprolog menyampaikan materi pelatihan pengadaan di depan peserta",
      width: 720,
      height: 480,
    },
  },
];

export type ServicePackage = {
  slug: string;
  title: string;
  /** Nama pendek untuk pilihan form RFP & parameter `service`. */
  shortTitle: string;
  problem: string;
  summary: string;
  scope: string[];
  deliverables: string[];
  audience: string;
  synergy?: { label: string; href: string };
};

export const servicePackages: ServicePackage[] = [
  {
    slug: "pedoman-sop",
    title: "Penyusunan Pedoman & SOP Pengadaan BUMN/BUMD/Swasta",
    shortTitle: "Pedoman & SOP Pengadaan",
    problem: "Proses pengadaan lambat, terlalu kaku, atau belum memiliki dasar aturan internal yang jelas.",
    summary:
      "Kami menyusun Peraturan Direksi dan SOP pengadaan yang efektif, sesuai karakter organisasi Anda, dan selaras dengan prinsip Good Corporate Governance.",
    scope: [
      "Diagnosis proses dan regulasi pengadaan yang berjalan",
      "Penyusunan Perdir, pedoman, dan SOP PBJ BUMN/BUMD",
      "Penyusunan SOP PBJ sesuai prosedur K/L/D/I",
      "Sosialisasi dan pendampingan implementasi",
    ],
    deliverables: ["Draf Perdir & pedoman pengadaan", "SOP dan alur kerja", "Materi sosialisasi internal"],
    audience: "BUMN, BUMD, anak perusahaan, BLU/BLUD, dan korporasi swasta",
  },
  {
    slug: "probity-advisory",
    title: "Probity Advisory & Pendampingan Proyek Strategis",
    shortTitle: "Probity Advisory",
    problem: "Paket pengadaan bernilai besar membutuhkan kepastian proses yang adil, transparan, dan terdokumentasi.",
    summary:
      "Kami mendampingi organisasi yang belum memiliki organisasi pengadaan memadai, terutama untuk paket anggaran besar, dari perencanaan hingga penetapan pemenang.",
    scope: [
      "Review rencana dan strategi pengadaan",
      "Pendampingan penyusunan HPS / owner's estimate",
      "Pengawasan integritas proses pemilihan (probity)",
      "Rekomendasi tertulis pada setiap tahapan kritis",
    ],
    deliverables: ["Laporan probity per tahapan", "Kertas kerja HPS", "Catatan risiko & rekomendasi"],
    audience: "PPK, Pokja Pemilihan, UKPBJ, dan direksi pemilik proyek strategis",
  },
  {
    slug: "risiko-hukum-bjr",
    title: "Manajemen Risiko Hukum & Perlindungan Direksi (BJR Framework)",
    shortTitle: "Manajemen Risiko Hukum & BJR",
    problem: "Pengambil keputusan khawatir keputusan bisnis yang sah dikriminalisasi di kemudian hari.",
    summary:
      "Kami membangun kerangka Business Judgment Rule agar setiap keputusan pengadaan didukung analisis, dokumentasi, dan itikad baik yang dapat dipertanggungjawabkan.",
    scope: [
      "Pemetaan risiko hukum pada proses pengadaan",
      "Penyusunan kerangka dan dokumentasi BJR",
      "Review kebijakan kewenangan dan delegasi",
      "Pembekalan direksi, komisaris, dan SPI",
    ],
    deliverables: ["Peta risiko hukum", "Kerangka & template dokumentasi BJR", "Rekomendasi kebijakan"],
    audience: "Direksi, Komisaris, SPI, dan VP Procurement BUMN/BUMD",
  },
  {
    slug: "review-kontrak-sengketa",
    title: "Review Kontrak & Pendampingan Sengketa Konstruksi/Pengadaan",
    shortTitle: "Review Kontrak & Sengketa",
    problem: "Klausul kontrak yang lemah memicu klaim, perubahan pekerjaan, dan sengketa yang berlarut.",
    summary:
      "Kami me-review rancangan dan pelaksanaan kontrak pengadaan serta konstruksi, lalu mendampingi penyelesaian sengketa bersama Idea Justitia Law Firm.",
    scope: [
      "Review rancangan dan klausul kontrak",
      "Analisis perubahan pekerjaan, klaim, dan denda",
      "Pendampingan negosiasi dan penyelesaian sengketa",
      "Pendampingan hukum litigasi & non-litigasi",
    ],
    deliverables: ["Catatan review kontrak", "Analisis posisi & opsi penyelesaian", "Pendampingan hukum"],
    audience: "Pemilik proyek, PPK, dan penyedia pada kontrak konstruksi & proyek strategis",
    synergy: { label: "Bersinergi dengan Idea Justitia Law Firm", href: "https://ideajustitia.com/" },
  },
];
