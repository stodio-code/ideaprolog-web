# Product Requirements Document (PRD)
## Redesign & Pengembangan Portal Korporasi PT Ideaprolog Indonesia (`www.ideaprolog.com`)

| Atribut | Detail |
|---|---|
| **Nama Proyek** | Redesign UI/UX & Penambahan Fitur Portal Korporasi PT Ideaprolog Indonesia |
| **Domain & Repositori** | `www.ideaprolog.com` · Repo lokal: `ideaprolog-web` |
| **Klien** | PT Ideaprolog Indonesia (Founder & Dirut: Dr. Ir. Nandang Sutisna, S.H., M.B.A.) |
| **Perwakilan Klien** | Ibrahim (Review & Koordinasi) · Dr. Nandang Sutisna (Final Approval) |
| **Pelaksana** | Stodio (`stodio.id`) |
| **Versi Dokumen** | v1.0 — 1 Desember 2026 |
| **Target Timeline** | 5–7 Hari Kerja (Sprint Kilat) |
| **Estimasi Budget** | Rp6.000.000 – Rp7.000.000 |

---

## 1. Ringkasan Eksekutif

**PT Ideaprolog Indonesia (`www.ideaprolog.com`)** adalah entitas komersial B2B/B2G yang menjadi pilar ketiga dalam ekosistem digital Dr. Ir. Nandang Sutisna, S.H., M.B.A., melengkapi situs personal (`nandangsutisna.com`) dan lembaga riset independen (`publicprocurement.or.id`). Situs ini berfungsi sebagai pintu masuk komersial resmi bagi instansi pemerintah (K/L/PD), BUMN, BUMD, dan korporasi swasta yang membutuhkan pendampingan teknis tata kelola pengadaan, manajemen risiko proyek/HPS & audit kontrak, serta pelatihan terakreditasi melalui **Idea Training Center**.

### Problem Statement
PT Ideaprolog Indonesia (`ideaprolog.com`) menghadapi tantangan rendahnya *traffic* website, konversi CTA yang menurun hingga tidak ada, serta tampilan dan informasi layanan yang belum mencerminkan pembaruan bisnis saat ini, yang berdampak pada minimnya prospek komersial yang masuk secara organik. Proyek ini bertujuan untuk merombak desain antarmuka, menyelaraskan struktur konten sesuai 3 pilar layanan terbaru, serta menghadirkan fitur konversi yang terarah dan terukur sehingga dapat meningkatkan jumlah permintaan proposal (RFP) konsultansi dan pendaftar program *In-House* maupun *Public Training*.

### Tujuan Proyek
* **Tujuan Bisnis:** Meningkatkan jumlah permintaan proposal (RFP) konsultansi dan pendaftar *In-House/Public Training*, yang bermuara pada pertumbuhan omset tahunan serta peningkatan kepercayaan (*trust*) dari klien lama dan baru.
* **Tujuan Digital:** Meningkatkan *traffic* organik yang relevan serta mendongkrak rasio konversi pada seluruh titik CTA (Form RFP, Pendaftaran Training, Klik WhatsApp, dan Unduh Silabus/Company Profile PDF).

---

## 2. Scope Definition

### IN SCOPE (Termasuk dalam Proyek)
* Rombak total desain UI/UX website `ideaprolog.com` (Bahasa Indonesia) dengan gaya modern, presisi, dan interaktif mengacu pada referensi `https://www.stodio.id/` serta palet warna korporat `#0F2342` dan `#0D6E6E`.
* Pengembangan **6 halaman utama**: Beranda, Tentang Kami, Layanan Konsultansi, Idea Training Center, Portofolio & Klien, dan Hubungi Kami.
* Implementasi fitur **Filter Jadwal Training Interaktif** pada halaman Idea Training Center.
* Implementasi **Form Permintaan Proposal (RFP)** dan **Form Pendaftaran Training** dengan routing notifikasi ke email (`ideaprolog@gmail.com`) dan integrasi WhatsApp (`628111185577`).
* Implementasi fitur **Download Silabus & Company Profile (PDF)** menggunakan aset yang sudah tersedia di folder proyek.
* Optimasi SEO dasar (Meta Title, Meta Description, Open Graph, struktur heading semantik, sitemap, dan tautan sinergi ekosistem ke `nandangsutisna.com` serta `publicprocurement.or.id`).
* Setup **Tracking & Analitik** (Google Analytics 4, Google Tag Manager, Google Search Console, event tracking konversi, serta template Spreadsheet Log Qualified Leads) yang dieksekusi di tahap akhir setelah *review* final dan website *live* di Vercel.

### OUT OF SCOPE (Tidak Termasuk dalam Proyek)
* Perubahan atau pembuatan identitas brand baru (*rebranding* logo).
* Versi multi-bahasa / Bahasa Inggris (*bilingual*).
* Penulisan *copywriting* baru dari nol, sesi pemotretan, atau perancangan ulang isi dokumen PDF silabus/company profile.
* Sistem manajemen blog/artikel rutin (CMS berita), portal *e-learning*/LMS, dan integrasi *payment gateway* online.

---

## 3. Target Audiens & User Personas

| Persona | Peran & Instansi | Kebutuhan Utama | Hambatan (Pain Points) | Aksi yang Diharapkan |
|---|---|---|---|---|
| **1. Pengambil Keputusan Pengadaan (B2G)** | PPK, Pokja Pemilihan, Kepala UKPBJ di Kementerian/Lembaga/Pemda | Pendampingan penyusunan HPS yang akuntabel, *probity advisory*, dan kepastian hukum agar aman dari temuan audit BPK/BPKP. | Khawatir terhadap risiko kriminalisasi kebijakan & kurangnya referensi konsultan yang paham regulasi LKPP secara praktis. | Membaca detail Layanan Konsultansi, mengunduh Company Profile, lalu mengirim Form RFP atau menghubungi via WhatsApp. |
| **2. Eksekutif & Pengawas Korporasi (B2B)** | Direksi, Komisaris, SPI, VP Procurement BUMN/BUMD & Swasta | Penyusunan SOP/pedoman pengadaan internal yang lincah namun sesuai GCG serta perlindungan Direksi (*Business Judgment Rule*). | Proses pengadaan lambat atau terlalu kaku; butuh mitra strategis berintegritas tinggi untuk audit/review kontrak proyek besar. | Meninjau profil Dr. Nandang Sutisna & portofolio sektor, lalu menjadwalkan konsultasi awal/RFP. |
| **3. Pengelola SDM / L&D** | HRD, Learning & Development, Sekretariat Divisi Pengadaan | Mencari jadwal *Public Training* atau merancang *In-House Training* & persiapan sertifikasi BNSP/Internasional bagi tim. | Sulit menemukan jadwal kelas yang cocok, silabus tidak langsung tersedia, dan alur permintaan penawaran *in-house* berbelit. | Menggunakan Filter Jadwal Training, mengunduh Silabus PDF, dan mengisi Form Pendaftaran / Permintaan In-House Training. |

---

## 4. User Stories

* **US-01 (Kredibilitas 10 Detik Pertama):** Sebagai calon klien korporasi/instansi, saya ingin langsung memahami 3 pilar layanan, rekam jejak pengalaman, dan keunggulan PT Ideaprolog Indonesia di halaman Beranda agar saya yakin perusahaan ini layak diajak bekerja sama.
* **US-02 (Eksplorasi Layanan Konsultansi):** Sebagai Direksi/PPK, saya ingin membaca rincian 4 paket layanan konsultansi beserta ruang lingkupnya agar saya dapat mencocokkan kebutuhan organisasi saya sebelum meminta proposal.
* **US-03 (Filter Jadwal Training):** Sebagai tim HRD/calon peserta, saya ingin menyaring daftar program pelatihan di Idea Training Center berdasarkan topik, format (*Public / In-House / Sertifikasi*), dan metode (*Online / Offline*) agar saya cepat menemukan kelas yang relevan.
* **US-04 (Unduh Silabus & Company Profile):** Sebagai pengambil keputusan internal, saya ingin mengunduh file PDF Silabus Pelatihan atau Company Profile dengan satu klik agar saya bisa membagikannya ke atasan/tim untuk persetujuan anggaran.
* **US-05 (Konversi RFP & Pendaftaran Training):** Sebagai calon klien, saya ingin mengajukan permintaan proposal (RFP) atau pendaftaran training melalui form yang ringkas (dengan opsi langsung terhubung ke WhatsApp) agar tim PT Ideaprolog Indonesia bisa segera menindaklanjuti.
* **US-06 (Akses Ekosistem Terkait):** Sebagai pengunjung yang ingin memvalidasi rekam jejak pemikiran pimpinan, saya ingin dapat mengakses profil Dr. Nandang Sutisna (`nandangsutisna.com`) dan lembaga kajian PPI (`publicprocurement.or.id`) melalui tautan resmi di footer.

---

## 5. Arsitektur Informasi & Sitemap

Sapaan komunikasi di seluruh halaman menggunakan sudut pandang institusional **"Kami / PT Ideaprolog Indonesia"** untuk menonjolkan kapabilitas tim dan kelembagaan perusahaan.

### Struktur Navigasi Global
* **Header (Sticky, Glassmorphism/Clean ala `stodio.id`):** Logo PT Ideaprolog Indonesia | Menu: `Beranda`, `Tentang Kami`, `Layanan Konsultansi`, `Idea Training Center`, `Portofolio`, `Hubungi Kami` | CTA Kanan: **[Minta Penawaran / Jadwal Training]**.
* **Footer:** Identitas PT Ideaprolog Indonesia, navigasi 6 menu, kontak bisnis (`ideaprolog@gmail.com`, `info@ideaprolog.com`, `training@ideaprolog.com`, WhatsApp `0811-1185-577`, lokasi Bogor / Jakarta), tautan **Ekosistem Terkait** (`www.nandangsutisna.com` & `www.publicprocurement.or.id`), dan hak cipta `© 2026 PT Ideaprolog Indonesia`.

### Rincian 6 Halaman Utama

| Route | Halaman | Komponen & Blok Konten Utama |
|---|---|---|
| `/` | **Beranda** | 1. **Hero Section:** Tagline *"Mengamankan Eksekusi Proyek Strategis dengan Tata Kelola yang Efisien dan Tahan Uji Audit"*, sub-headline 3 pilar, 2 CTA (*Jelajahi Layanan Konsultansi* & *Program Idea Training Center*), serta animasi/visual eksekutif modern ala `stodio.id`.<br>2. **Corporate Metrics Bar:** 4 indikator kapabilitas (20+ Tahun Keahlian Terpadu, Lintas Sektor Strategis, Idea Training Center, Pendekatan Praktis & Terukur).<br>3. **Grid 3 Pilar Layanan:** Tata Kelola & Pedoman Pengadaan; Manajemen Risiko Proyek, HPS & Audit Kontrak; Idea Training Center.<br>4. **Mengapa Ideaprolog:** Proposisi nilai *Business Judgment Rule (BJR)*, kepemimpinan Dr. Ir. Nandang Sutisna, S.H., M.B.A., serta nilai **kejujuran dan integritas tinggi**.<br>5. **Highlight Portofolio & Sektor + Unduh Company Profile PDF.**<br>6. **CTA Penutup:** Ajakan diskusi pendampingan / *In-House Training*. |
| `/tentang-kami` | **Tentang Kami** | Profil PT Ideaprolog Indonesia, legalitas & mandat komersial dalam ekosistem digital, nilai inti (kejujuran & integritas tinggi), metodologi kerja praktis berbasis mitigasi risiko, serta profil pimpinan (Dr. Ir. Nandang Sutisna, S.H., M.B.A.) dan tim ahli. |
| `/layanan-konsultansi` | **Layanan Konsultansi** | Penjelasan mendalam 4 paket layanan unggulan:<br>1. Penyusunan Pedoman & SOP Pengadaan BUMN/BUMD/Swasta (selaras GCG).<br>2. *Probity Advisory* & Pendampingan Proyek Strategis.<br>3. Manajemen Risiko Hukum & Perlindungan Direksi (*BJR Framework*).<br>4. *Review* Kontrak & Pendampingan Sengketa Konstruksi/Pengadaan (sinergi dengan Idea Justitia Law Firm).<br>Dilengkapi tombol **Download Company Profile (PDF)** dan CTA **Minta Proposal (RFP)** per layanan. |
| `/training-center` | **Idea Training Center** | 1. **Filter Jadwal Training Interaktif** (Topik, Format: Public/In-House/Sertifikasi, Metode: Online/Offline).<br>2. **Katalog 4 Kelas Unggulan**:<br>• Kelas 1: Manajemen Risiko Hukum & Pencegahan Korupsi Pengadaan<br>• Kelas 2: Metodologi Penyusunan Owner's Estimate / HPS yang Akuntabel<br>• Kelas 3: Perancangan & Manajemen Kontrak Pengadaan Modern<br>• Kelas 4: Tata Kelola Pengadaan BUMN & Implementasi *Business Judgment Rule*<br>3. Setiap kartu kelas memiliki tombol **Download Silabus (PDF)** dan **Daftar / Minta Jadwal In-House** (otomatis mengisi nama kelas ke form/WhatsApp). |
| `/portofolio` | **Portofolio & Klien** | Rekam jejak lintas sektor (Energi, Infrastruktur, Perbankan, BUMN/BUMD, Kementerian/Pemda) dan ringkasan studi kasus pendampingan proyek strategis yang disusun secara profesional tanpa melanggar kerahasiaan klien (NDA-safe). |
| `/hubungi-kami` | **Hubungi Kami** | Tab/pilihan formulir terstruktur:<br>• **Form Permintaan Proposal (RFP)** untuk layanan konsultansi.<br>• **Form Konsultasi Jadwal In-House / Pendaftaran Public Training**.<br>Dilengkapi tombol kontak cepat WhatsApp (`628111185577`), email (`ideaprolog@gmail.com`), dan informasi sekretariat Bogor/Jakarta. |

---

## 6. Functional Requirements & Spesifikasi Event Tracking

Setiap fitur yang berhubungan dengan interaksi dan konversi **wajib** memanggil helper analitik (`trackEvent(eventName, params)`) yang mendorong data ke `window.dataLayer` (GTM/GA4) setelah tracking diaktifkan pasca-*live*.

### FR-01: Navigasi, Sinergi Ekosistem & Global CTA
* Navigasi responsif (desktop horizontal bar + mobile drawer menu yang mulus).
* Tautan keluar ke `nandangsutisna.com` dan `publicprocurement.or.id` dibuka di tab baru (`target="_blank" rel="noopener noreferrer"`).
* **Event Tracking:** `cta_header_click`, `ecosystem_link_click` (parameter: `destination_domain`).

### FR-02: Filter Jadwal Training Interaktif (`/training-center`)
* Data katalog pelatihan disimpan terstruktur pada `src/data/trainings.ts`.
* Penyaringan *real-time* (client-side, tanpa reload) berdasarkan:
  * **Kategori/Topik:** Semua, Risiko Hukum & Korupsi, HPS / Owner's Estimate, Manajemen Kontrak, Tata Kelola BUMN & BJR.
  * **Format Program:** Semua, Public Training, In-House Training, Persiapan Sertifikasi.
  * **Metode/Status Jadwal:** Semua, Online, Offline, Sesuai Permintaan (*On-Demand*).
* Tersedia tombol **"Reset Filter"** dan *empty state* dengan CTA permintaan *In-House Training*.
* Klik **"Daftar / Minta Jadwal"** mengarahkan ke `/hubungi-kami?tab=training&program=<slug>` dengan nama program terisi otomatis.
* **Event Tracking:** `training_filter_used` (`filter_type`, `filter_value`, `results_count`), `training_card_cta_click` (`program_name`, `program_format`).

### FR-03: Download Silabus & Company Profile (PDF)
* File PDF resmi disimpan di `public/documents/` (diambil dari aset lokal proyek).
* Tersedia tombol unduh untuk **Company Profile (PDF)** (Beranda, Tentang Kami, Layanan Konsultansi) dan **Silabus Program (PDF)** (masing-masing kartu di Idea Training Center).
* **Event Tracking:** `file_download_pdf` (`file_name`, `file_category`: `company_profile` | `silabus`, `source_page`).

### FR-04: Form Permintaan Proposal (RFP) & Pendaftaran Training (`/hubungi-kami`)
* **Field Form RFP:** Nama Lengkap (wajib), Jabatan, Nama Instansi/Perusahaan (wajib), Email Bisnis (wajib), Nomor WhatsApp (wajib), Pilihan Layanan Konsultansi, Ringkasan Kebutuhan Proyek (wajib).
* **Field Form Training:** Nama Lengkap (wajib), Nama Instansi/Perusahaan (wajib), Email (wajib), Nomor WhatsApp (wajib), Format (*Public / In-House / Sertifikasi*), Pilihan Program Pelatihan (*auto-fill* dari URL), Estimasi Jumlah Peserta, Catatan/Rencana Jadwal.
* **Mekanisme Pengiriman:** Validasi client & server + proteksi spam *honeypot*, kirim notifikasi ke email **`ideaprolog@gmail.com`**, lalu tampilkan pesan sukses beserta tombol **"Lanjutkan Konfirmasi via WhatsApp"** menuju `https://wa.me/628111185577?text=...`.
* **Event Tracking:** `generate_lead_rfp` (`service_category`, `organization_type`), `generate_lead_training` (`program_name`, `training_format`, `participant_count`).

### FR-05: Tombol WhatsApp Langsung (Floating & Inline CTA)
* Tombol WhatsApp melayang (*floating action button*) yang elegan dan terhubung ke **`628111185577`** dengan pesan pembuka otomatis.
* **Event Tracking:** `click_whatsapp` (`button_location`: `floating` | `contact_page` | `form_success` | `training_card`, `page_path`).

### FR-06: SEO Teknis & Metadata
* **Meta Title Utama:** `PT Ideaprolog Indonesia — Konsultan Pengadaan, Manajemen Risiko & Idea Training Center`
* **Meta Description Utama:** `Layanan konsultansi tata kelola pengadaan, penyusunan HPS, manajemen kontrak, dan pelatihan profesional untuk instansi pemerintah, BUMN, BUMD, dan korporasi.`
* Implementasi `sitemap.ts`, `robots.ts`, Open Graph tags, dan JSON-LD Schema (`Organization` & `Course`).

---

## 7. Standar Desain UI/UX & Panduan Visual

* **Referensi Estetika:** `https://www.stodio.id/` — modern, bersih, ruang putih lega, sudut membulat halus, hierarki tipografi tajam, animasi hero & *scroll-reveal* halus (menghormati `prefers-reduced-motion`).
* **Palet Warna:**
  * Primary: `#0F2342` (Biru Dongker Tua)
  * Accent: `#0D6E6E` (Hijau Toska / Teal Profesional)
  * CTA: tombol konversi utama (Minta Penawaran/Proposal, Minta In-House Training, Kirim Form) memakai warna tombol standar (navy atau putih) ditambah isyarat gerak tiap 5 detik: tombol berpendar tosca, kilau kaca menyapu kiri ke kanan, lalu bintang kecil berkelip di sudut; tanpa ikon panah. CTA header juga berdenyut (cincin tosca) 3 kali saat halaman dibuka. Semua gerak mati dengan prefers-reduced-motion.
  * Background/Surface: `#FFFFFF`, `#F8FAFC`, `#F1F5F9`
  * Text: `#0F172A` (utama), `#475569` (sekunder)
* **Tipografi:** `Plus Jakarta Sans` atau `Inter` via `next/font/google`.

---

## 8. Technical Requirements & Arsitektur Kode (`ideaprolog-web`)

* **Framework:** Next.js (App Router, `next.config.ts`) + TypeScript (`tsconfig.json`) + Tailwind CSS.
* **Hosting:** Vercel (`.vercel`), domain produksi `ideaprolog.com`.
* **Aset Eksisting:** Seluruh logo, foto, dan file PDF berada di folder `_migration_assets/` dan `public/`. Audit dan rapikan ke `public/images/` serta `public/documents/`.
* **Performa:** Target Core Web Vitals Hijau (`LCP < 2,5s`, `INP < 200ms`, `CLS < 0,1`), wajib gunakan `next/image`.
* **Keamanan:** Sanitasi input API, *honeypot* anti-spam, kredensial hanya di `.env.local` & Vercel Env Vars.

---

## 9. Pengukuran Dampak (Stodio Impact Framework V01)

* **North Star Metric:** **Qualified Leads** (RFP & inquiry/pendaftaran training valid).
* **Baseline & Target:** `[baseline belum ada]`. **30–60 hari pertama pasca-live** sebagai periode *baseline*; target 6–12 bulan ditetapkan di laporan bulan pertama.
* **Tracking Plan (Setup oleh Stodio pasca-review final & live):** GA4, GTM, GSC, PageSpeed Insights, dan Spreadsheet Log Qualified Leads.
* **Pelaporan:** Bulanan (*Monthly Scorecard*) ke Ibrahim & Dr. Nandang Sutisna; evaluasi target tiap kuartal.

| Area | KPI | Target | Actual | Status | Action |
|---|---|---|---|---|---|
| Acquisition | Total & Organic Visitors | `[pasca-baseline]` | | | |
| Engagement | Engagement Rate & Filter Training | `[pasca-baseline]` | | | |
| Conversion | Download PDF, Form RFP/Training, Klik WA | `[pasca-baseline]` | | | |
| North Star | Qualified Leads (RFP & Training valid) | `[pasca-baseline]` | | | |
| Performance | Core Web Vitals (LCP, INP, CLS) | Hijau | | | |

---

## 10. Timeline Sprint (5–7 Hari)

* **Hari 1:** Audit aset (`_migration_assets/` & `public/`), setup design tokens & layout global, bangun Hero & Beranda.
* **Hari 2:** Selesaikan halaman Beranda, Tentang Kami, Layanan Konsultansi, dan Portofolio & Klien + tombol Download Company Profile PDF.
* **Hari 3:** Bangun Idea Training Center (Filter Jadwal Interaktif + Download Silabus PDF) & Hubungi Kami (Form RFP/Training + API Email + WhatsApp).
* **Hari 4:** Polish animasi, responsivitas mobile, SEO (`sitemap.ts`, `robots.ts`, Metadata, JSON-LD), optimasi CWV, dan staging deploy ke Vercel.
* **Hari 5:** Review oleh Ibrahim, perbaikan revisi minor, dan Final Approval dari Dr. Nandang Sutisna.
* **Hari 6–7:** Go-Live produksi di `ideaprolog.com`, pasang GA4/GTM/GSC, uji penembakan seluruh event tracking, dan serah terima Monthly Scorecard & Log Lead.