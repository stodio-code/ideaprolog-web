/**
 * Katalog Idea Training Center (PRD FR-02).
 * Nama 4 kelas unggulan dari PRD; format layanan dari Profil Perusahaan 2026.
 *
 * TODO(sebelum live): jadwal di bawah adalah CONTOH (`placeholder: true`).
 * Ganti tanggal, metode, dan lokasi dengan jadwal resmi Idea Training Center.
 * Silabus: letakkan PDF di `public/documents/silabus/<slug>.pdf`; tombol unduh aktif otomatis.
 */

export type TrainingTopic = "risiko-hukum" | "hps" | "kontrak" | "bumn-bjr";
export type TrainingFormat = "public" | "in-house" | "sertifikasi";
export type TrainingMethod = "online" | "offline" | "on-demand";

export const topicOptions: { value: TrainingTopic; label: string }[] = [
  { value: "risiko-hukum", label: "Risiko Hukum & Korupsi" },
  { value: "hps", label: "HPS / Owner's Estimate" },
  { value: "kontrak", label: "Manajemen Kontrak" },
  { value: "bumn-bjr", label: "Tata Kelola BUMN & BJR" },
];

export const formatOptions: { value: TrainingFormat; label: string }[] = [
  { value: "public", label: "Public Training" },
  { value: "in-house", label: "In-House Training" },
  { value: "sertifikasi", label: "Persiapan Sertifikasi" },
];

export const methodOptions: { value: TrainingMethod; label: string }[] = [
  { value: "online", label: "Online" },
  { value: "offline", label: "Offline" },
  { value: "on-demand", label: "Sesuai permintaan" },
];

export type TrainingSession = {
  id: string;
  format: TrainingFormat;
  method: TrainingMethod;
  /** Tanggal ISO (YYYY-MM-DD); null untuk jadwal sesuai permintaan. */
  start: string | null;
  end: string | null;
  location: string;
  placeholder: boolean;
};

export type TrainingProgram = {
  slug: string;
  title: string;
  topic: TrainingTopic;
  summary: string;
  outcomes: string[];
  audience: string;
  duration: string;
  silabus: { href: string; fileName: string };
  sessions: TrainingSession[];
};

const silabus = (slug: string) => ({
  href: `/documents/silabus/${slug}.pdf`,
  fileName: `Silabus ${slug}.pdf`,
});

export const trainingPrograms: TrainingProgram[] = [
  {
    slug: "risiko-hukum-pencegahan-korupsi",
    title: "Manajemen Risiko Hukum & Pencegahan Korupsi Pengadaan",
    topic: "risiko-hukum",
    summary:
      "Mengenali titik rawan pidana dan administrasi dalam setiap tahap pengadaan, lalu membangun kendali yang mencegahnya.",
    outcomes: [
      "Memetakan risiko hukum dari perencanaan hingga serah terima",
      "Membedakan kesalahan administrasi dan perbuatan pidana",
      "Menyusun dokumentasi yang melindungi pejabat pengadaan",
    ],
    audience: "PPK, Pokja Pemilihan, UKPBJ, SPI, dan direksi",
    duration: "2 hari",
    silabus: silabus("risiko-hukum-pencegahan-korupsi"),
    sessions: [
      { id: "rh-1", format: "public", method: "online", start: "2027-01-20", end: "2027-01-21", location: "Zoom", placeholder: true },
      { id: "rh-2", format: "public", method: "offline", start: "2027-03-10", end: "2027-03-11", location: "Bogor", placeholder: true },
      { id: "rh-3", format: "in-house", method: "on-demand", start: null, end: null, location: "Lokasi klien", placeholder: true },
    ],
  },
  {
    slug: "owners-estimate-hps",
    title: "Metodologi Penyusunan Owner's Estimate / HPS yang Akuntabel",
    topic: "hps",
    summary:
      "Menyusun HPS yang dapat dipertanggungjawabkan: sumber harga, metode perhitungan, dan dokumentasi yang tahan uji audit.",
    outcomes: [
      "Memilih sumber data harga yang sah dan relevan",
      "Menghitung HPS barang, jasa, dan pekerjaan konstruksi",
      "Menyiapkan kertas kerja HPS untuk pemeriksaan",
    ],
    audience: "PPK, tim penyusun HPS, dan pengelola pengadaan",
    duration: "3 hari",
    silabus: silabus("owners-estimate-hps"),
    sessions: [
      { id: "hps-1", format: "public", method: "offline", start: "2027-02-08", end: "2027-02-10", location: "Bogor", placeholder: true },
      { id: "hps-2", format: "public", method: "online", start: "2027-04-14", end: "2027-04-16", location: "Zoom", placeholder: true },
      { id: "hps-3", format: "in-house", method: "on-demand", start: null, end: null, location: "Lokasi klien", placeholder: true },
    ],
  },
  {
    slug: "manajemen-kontrak-pengadaan",
    title: "Perancangan & Manajemen Kontrak Pengadaan Modern",
    topic: "kontrak",
    summary:
      "Merancang klausul kontrak yang adil dan mengelola pelaksanaannya: perubahan pekerjaan, klaim, denda, hingga serah terima.",
    outcomes: [
      "Memilih jenis kontrak dan klausul yang tepat",
      "Mengelola perubahan pekerjaan dan klaim",
      "Mencegah serta menangani sengketa kontrak",
    ],
    audience: "PPK, manajer proyek, legal, dan tim pengadaan",
    duration: "3 hari",
    silabus: silabus("manajemen-kontrak-pengadaan"),
    sessions: [
      { id: "kt-1", format: "public", method: "online", start: "2027-02-24", end: "2027-02-26", location: "Zoom", placeholder: true },
      { id: "kt-2", format: "sertifikasi", method: "offline", start: "2027-03-22", end: "2027-03-26", location: "Bogor", placeholder: true },
      { id: "kt-3", format: "in-house", method: "on-demand", start: null, end: null, location: "Lokasi klien", placeholder: true },
    ],
  },
  {
    slug: "tata-kelola-bumn-bjr",
    title: "Tata Kelola Pengadaan BUMN & Implementasi Business Judgment Rule",
    topic: "bumn-bjr",
    summary:
      "Menerapkan pengadaan yang lincah namun sesuai GCG, dengan kerangka Business Judgment Rule untuk melindungi keputusan direksi.",
    outcomes: [
      "Memahami rezim pengadaan BUMN/BUMD yang mandiri",
      "Menyusun dokumentasi keputusan berbasis BJR",
      "Menyelaraskan Perdir, SOP, dan praktik di lapangan",
    ],
    audience: "Direksi, komisaris, SPI, dan VP Procurement BUMN/BUMD",
    duration: "2 hari",
    silabus: silabus("tata-kelola-bumn-bjr"),
    sessions: [
      { id: "bjr-1", format: "public", method: "offline", start: "2027-01-27", end: "2027-01-28", location: "Bogor", placeholder: true },
      { id: "bjr-2", format: "sertifikasi", method: "online", start: "2027-04-21", end: "2027-04-23", location: "Zoom", placeholder: true },
      { id: "bjr-3", format: "in-house", method: "on-demand", start: null, end: null, location: "Lokasi klien", placeholder: true },
    ],
  },
];

/** Layanan pelatihan (Profil Perusahaan 2026). */
export const trainingServices = [
  { title: "Public Training", text: "Belajar dari para ahli industri dan memperluas jaringan profesional." },
  { title: "In-House Training", text: "Materi, waktu, dan tempat ditentukan sesuai kebutuhan peserta atau institusi." },
  { title: "Sertifikasi BNSP & AAPM", text: "Kompetensi yang diakui secara nasional dan internasional." },
  { title: "Webinar", text: "Pelatihan online lintas lokasi untuk berbagi informasi dan membangun jaringan." },
] as const;

export function labelOf<T extends string>(options: { value: T; label: string }[], value: T): string {
  return options.find((o) => o.value === value)?.label ?? value;
}
