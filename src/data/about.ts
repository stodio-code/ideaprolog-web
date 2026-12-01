/**
 * Konten profil perusahaan (Beranda "Mengapa Ideaprolog" & /tentang-kami).
 * Sumber: Profil Perusahaan Ideaprolog 2026 dan PRD §5.
 */

/** Corporate Metrics (PRD Beranda blok 2) — ditampilkan di blok "Mengapa Ideaprolog". */
export const capabilityMetrics = [
  { value: "20+ tahun", label: "Keahlian terpadu", detail: "Pengalaman pimpinan kami di bidang pengadaan sejak di LKPP." },
  { value: "Lintas sektor", label: "Sektor strategis", detail: "Energi, infrastruktur, perbankan, BUMN/BUMD, dan pemerintahan." },
  { value: "BNSP & AAPM", label: "Idea Training Center", detail: "Pelatihan dan sertifikasi kompetensi pengadaan." },
  { value: "Praktis", label: "Pendekatan terukur", detail: "Rekomendasi yang bisa langsung dijalankan dan diaudit." },
] as const;

export const whyUs = [
  {
    title: "Kerangka Business Judgment Rule",
    text: "Kami membantu setiap keputusan pengadaan didukung analisis, dokumentasi, dan itikad baik, sehingga direksi dan pejabat pengadaan terlindungi saat diperiksa.",
  },
  {
    title: "Dipimpin praktisi regulasi pengadaan",
    text: "Dr. Ir. Nandang Sutisna, S.H., M.B.A. terlibat dalam lebih dari 100 penyusunan regulasi pengadaan, dari Perpres hingga Peraturan Direksi BUMN dan BUMD.",
  },
  {
    title: "Kejujuran dan integritas tinggi",
    text: "Kami menolak jalan pintas. Rekomendasi kami lugas, berbasis aturan, dan siap dipertanggungjawabkan di hadapan auditor.",
  },
] as const;

export const founderQuote = {
  text: "Ideaprolog bukan hanya sekedar lembaga pelatihan, namun suatu ide dan gagasan tentang dunia pengadaan yang ingin saya perjuangkan dengan keyakinan bahwa dunia pengadaan kita akan berjalan semakin baik.",
  author: "Dr. Ir. Nandang Sutisna, S.H., M.B.A.",
  role: "Founder & Direktur Utama",
} as const;

export const history = [
  {
    period: "2010",
    title: "Berawal dari LKPP",
    text: "Nandang Sutisna bekerja di LKPP sebagai penyusun regulasi PBJ dan banyak membantu BUMN/BUMD menyusun Perdir dan SOP PBJ.",
  },
  {
    period: "Peluang",
    title: "Kebutuhan yang belum terlayani",
    text: "Belum ada lembaga yang khusus melayani pengadaan BUMN/BUMD, BLU/BLUD, dan lembaga semi pemerintah yang regulasinya bersifat mandiri.",
  },
  {
    period: "2017",
    title: "PT Ideaprolog Indonesia berdiri",
    text: "Merespons banyaknya konsultasi dari BUMD dan BLUD yang kekurangan SDM dan keahlian pengadaan.",
  },
  {
    period: "Kini",
    title: "Berkembang menjadi tiga perusahaan",
    text: "PT Ideaprolog Indonesia, PT Idea Konsultindo Pratama, dan PT Idea Training Center yang saling melengkapi.",
  },
] as const;

export const vision =
  "Menjadi mitra pengadaan yang handal dengan memberikan kontribusi nyata pada penciptaan tata nilai pengadaan yang baik, melalui pengembangan strategi dan tata cara pengadaan yang cepat, sederhana, bersih, dan aman.";

export const mission =
  "Memberikan layanan yang profesional, berorientasi pada hasil, dan memberi solusi menyeluruh terhadap kebutuhan akan kinerja pengadaan yang baik serta berkontribusi pada peningkatan kinerja organisasi.";

export const values = [
  { title: "Kejujuran & integritas", text: "Lugas dalam rekomendasi, berpegang pada aturan, dan menolak jalan pintas." },
  { title: "Cepat & sederhana", text: "Prosedur yang lincah tanpa mengorbankan akuntabilitas." },
  { title: "Bersih & aman", text: "Setiap tahapan terdokumentasi dan tahan uji audit." },
  { title: "Unik, khas, dan solutif", text: "Solusi dirancang untuk karakter organisasi Anda, bukan templat." },
] as const;

/** Metodologi kerja praktis berbasis mitigasi risiko (urutan nyata). */
export const methodology = [
  { title: "Diagnosis", text: "Memetakan proses, regulasi, dan titik rawan pengadaan yang sedang berjalan." },
  { title: "Rancang", text: "Menyusun pedoman, SOP, HPS, atau kerangka risiko yang sesuai karakter organisasi." },
  { title: "Dampingi", text: "Mendampingi eksekusi pada tahapan kritis, dengan catatan risiko di setiap langkah." },
  { title: "Evaluasi", text: "Meninjau hasil dan kesiapan audit, lalu menyempurnakan dokumen dan kebiasaan kerja." },
] as const;

/** Peran ideaprolog.com dalam ekosistem digital Dr. Nandang Sutisna (PRD §1). */
export const ecosystemRoles = [
  {
    name: "nandangsutisna.com",
    role: "Profil & gagasan pribadi",
    text: "Pemikiran, karya, dan rekam jejak Dr. Nandang Sutisna.",
    href: "https://www.nandangsutisna.com",
  },
  {
    name: "publicprocurement.or.id",
    role: "Lembaga riset independen",
    text: "Kajian dan riset kebijakan pengadaan publik yang independen.",
    href: "https://www.publicprocurement.or.id",
  },
  {
    name: "ideaprolog.com",
    role: "Pintu komersial resmi",
    text: "Konsultansi, pendampingan, dan pelatihan untuk instansi dan korporasi.",
    href: null,
  },
] as const;

/** Urutan tim sesuai halaman "Tim Kami" Profil Perusahaan 2026. */
export const teamOrder = [
  "nandang-sutisna",
  "mirza-silatama",
  "noki-mulyanto-amin",
  "erwin-syahroni",
  "saepul-rizal",
  "agung-dwijosasongko",
  "ibrahim-trihaji",
] as const;
