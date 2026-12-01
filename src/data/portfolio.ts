/**
 * Rekam jejak lintas sektor (PRD §5, /portofolio).
 * Daftar klien: halaman "Klien Kami" pada Profil Perusahaan Ideaprolog 2026.
 *
 * NDA-safe: halaman ini menyebut nama klien yang sudah dipublikasikan di
 * Company Profile, tetapi TIDAK mengaitkan klien tertentu dengan pekerjaan,
 * nilai, atau hasil tertentu. "Lingkup pendampingan" menjelaskan jenis
 * pekerjaan yang kami tangani di sektor tersebut.
 * TODO(klien): ganti/lengkapi dengan ringkasan studi kasus yang disetujui klien.
 */

export type Sector = {
  slug: string;
  name: string;
  description: string;
  clients: string[];
  scope: string[];
};

export const sectors: Sector[] = [
  {
    slug: "energi",
    name: "Energi",
    description: "Pengadaan bernilai besar dengan risiko teknis dan kepatuhan yang tinggi.",
    clients: ["PT Perusahaan Gas Negara Tbk", "PT Pertamina Gas"],
    scope: ["Pedoman & SOP pengadaan anak usaha", "Review kontrak dan mitigasi risiko", "Pelatihan pengelola pengadaan"],
  },
  {
    slug: "infrastruktur-transportasi",
    name: "Infrastruktur & Transportasi",
    description: "Proyek konstruksi dan layanan publik dengan kontrak jangka panjang.",
    clients: ["PT Kereta Api Indonesia (Persero)", "PT Angkasa Pura Aviasi", "PT Waskita Karya", "PT JIEP"],
    scope: ["Manajemen kontrak konstruksi", "Probity advisory proyek strategis", "Penyusunan HPS / owner's estimate"],
  },
  {
    slug: "perbankan",
    name: "Perbankan & Keuangan",
    description: "Pengadaan yang menuntut tata kelola dan dokumentasi yang ketat.",
    clients: ["Bank Indonesia", "Bank Aceh Syariah"],
    scope: ["Konsultansi dan agen pengadaan", "Penyempurnaan prosedur pengadaan internal", "Peningkatan kompetensi SDM pengadaan"],
  },
  {
    slug: "bumd",
    name: "BUMN & BUMD",
    description: "Perusahaan daerah layanan publik, dari air minum hingga pasar dan properti.",
    clients: [
      "Perumda PAM Jaya",
      "Perumda Pasar Jaya",
      "Perumda Sarana Jaya",
      "Perumda Dharma Jaya",
      "Perumda Tirta Pakuan Kota Bogor",
      "PT Tirta Asasta Depok",
      "Perumda Delta Tirta",
      "Perumda Tirta Bhagasasi",
      "PDAM Surya Sembada Kota Surabaya",
      "Perumda Tirta Kahuripan",
    ],
    scope: ["Perdir & SOP PBJ BUMD", "Pendampingan pengadaan paket anggaran besar", "Penerapan kerangka BJR"],
  },
  {
    slug: "pemerintah-korporasi",
    name: "Kementerian, Pemda & Korporasi",
    description: "Instansi pemerintah dan korporasi swasta yang memperkuat tata kelola pengadaannya.",
    clients: ["BAKTI Kominfo", "PT Astra International Tbk"],
    scope: ["SOP PBJ sesuai prosedur K/L/D/I", "Riset dan benchmarking pengadaan", "In-house training & sertifikasi"],
  },
];

export const clientTotalNote = "Dari Sabang sampai Merauke, dan puluhan klien lainnya.";

export type CaseStudy = {
  slug: string;
  sector: string;
  /** Deskripsi klien yang disamarkan (NDA-safe). */
  client: string;
  title: string;
  challenge: string;
  approach: string[];
  outcome: string;
  services: string[];
  /** true = studi kasus contoh; WAJIB diganti dengan studi kasus nyata yang disetujui klien sebelum live. */
  placeholder: boolean;
};

// TODO(sebelum live): ganti seluruh studi kasus contoh (placeholder: true) dengan studi kasus nyata.
export const caseStudies: CaseStudy[] = [
  {
    slug: "perdir-sop-bumd-air-minum",
    sector: "BUMN & BUMD",
    client: "BUMD air minum di Jawa Barat",
    title: "Menyusun Peraturan Direksi dan SOP pengadaan pertama perusahaan",
    challenge:
      "Pengadaan masih mengacu pada aturan pemerintah daerah yang tidak sesuai karakter korporasi, sehingga proses lambat dan rawan temuan.",
    approach: [
      "Diagnosis proses dan dokumen pengadaan tiga tahun terakhir",
      "Penyusunan Perdir, pedoman, dan SOP sesuai prinsip GCG",
      "Sosialisasi kepada direksi, SPI, dan pejabat pengadaan",
    ],
    outcome:
      "Perusahaan memiliki dasar aturan pengadaan sendiri dengan alur yang lebih ringkas dan pembagian kewenangan yang jelas.",
    services: ["Pedoman & SOP Pengadaan"],
    placeholder: true,
  },
  {
    slug: "probity-paket-konstruksi",
    sector: "Infrastruktur & Transportasi",
    client: "Pemilik proyek infrastruktur transportasi",
    title: "Probity advisory untuk paket konstruksi bernilai besar",
    challenge:
      "Paket pekerjaan konstruksi strategis membutuhkan proses pemilihan yang adil dan terdokumentasi karena menjadi perhatian publik dan auditor.",
    approach: [
      "Review strategi pengadaan dan rancangan dokumen pemilihan",
      "Pendampingan penyusunan HPS / owner's estimate",
      "Laporan probity pada setiap tahapan kritis pemilihan",
    ],
    outcome: "Seluruh tahapan pemilihan tercatat lengkap dengan rekomendasi tertulis yang siap ditunjukkan saat pemeriksaan.",
    services: ["Probity Advisory", "Penyusunan HPS"],
    placeholder: true,
  },
  {
    slug: "review-kontrak-epc-energi",
    sector: "Energi",
    client: "Anak usaha BUMN sektor energi",
    title: "Review kontrak EPC dan mitigasi potensi klaim",
    challenge:
      "Perubahan lingkup pekerjaan di tengah pelaksanaan memicu potensi klaim dan perbedaan tafsir klausul kontrak.",
    approach: [
      "Review klausul perubahan pekerjaan, denda, dan penyelesaian sengketa",
      "Analisis posisi para pihak dan opsi penyelesaian",
      "Pendampingan negosiasi bersama Idea Justitia Law Firm",
    ],
    outcome: "Perbedaan tafsir diselesaikan melalui negosiasi tanpa berlanjut ke proses sengketa formal.",
    services: ["Review Kontrak & Sengketa"],
    placeholder: true,
  },
  {
    slug: "kerangka-bjr-direksi-bumd",
    sector: "BUMN & BUMD",
    client: "BUMD sektor properti dan pengelolaan aset",
    title: "Kerangka Business Judgment Rule bagi direksi",
    challenge:
      "Direksi ragu mengambil keputusan pengadaan strategis karena khawatir keputusan bisnis yang sah dipersoalkan di kemudian hari.",
    approach: [
      "Pemetaan risiko hukum pada keputusan pengadaan strategis",
      "Penyusunan template dokumentasi analisis dan pertimbangan keputusan",
      "Pembekalan direksi, komisaris, dan SPI",
    ],
    outcome: "Setiap keputusan strategis kini didukung kajian dan dokumentasi yang dapat dipertanggungjawabkan.",
    services: ["Manajemen Risiko Hukum & BJR"],
    placeholder: true,
  },
];
