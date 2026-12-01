# Sprint Task Breakdown — `ideaprolog-web`
**Target Waktu:** 5–7 Hari Kerja  
**Referensi Utama:** `PRD.md`

---

## Hari 1 — Audit Aset, Fondasi UI & Layout Global
- [x] Inspeksi `package.json`, `next.config.ts`, `CLAUDE.md`, dan struktur folder `src/`.
- [x] Audit seluruh file di `_migration_assets/` dan `public/` (logo, foto pimpinan/tim/kegiatan, file PDF silabus & company profile).
- [x] Rapikan dan salin aset terpakai ke `public/images/` dan `public/documents/`. _(Catatan: PDF Company Profile & Silabus belum ada di aset; folder `public/documents/` disiapkan dan tombol unduh aktif otomatis saat file ditambahkan.)_
- [x] Konfigurasi `Plus Jakarta Sans` (atau `Inter`) via `next/font/google` di `src/app/layout.tsx`.
- [x] Setup design tokens warna korporat di Tailwind/CSS (`#0F2342` Primary, `#0D6E6E` Accent, `#F8FAFC` Surface).
- [x] Buat helper `src/lib/analytics.ts` (`trackEvent` aman meski env GTM/GA4 masih kosong) dan `src/lib/whatsapp.ts` (generator link `628111185577`).
- [x] Bangun komponen global:
  - [x] `Header` (sticky, responsif mobile drawer, 6 menu utama, CTA *Minta Penawaran / Jadwal Training* + event `cta_header_click`).
  - [x] `Footer` (navigasi, kontak bisnis, tautan ekosistem `nandangsutisna.com` & `publicprocurement.or.id` + event `ecosystem_link_click`).
  - [x] `FloatingWhatsApp` (event `click_whatsapp`).
- [x] Bangun komponen UI dasar (`Button`, `Card`, `Badge`, `SectionHeading`, `PdfDownloadButton` + event `file_download_pdf`).

---

## Hari 2 — Halaman Beranda, Tentang Kami, Layanan & Portofolio
- [x] Siapkan file data terstruktur:
  - [x] `src/data/services.ts` (3 pilar layanan & 4 paket layanan konsultansi).
  - [x] `src/data/portfolio.ts` (rekam jejak lintas sektor & studi kasus NDA-safe).
- [x] Bangun halaman **Beranda (`/`)**:
  - [x] Hero Section (gaya modern & animasi halus ala `stodio.id`, 2 CTA utama). _(Dikerjakan di Fase 1.)_
  - [x] Corporate Metrics Bar (4 indikator kapabilitas). _(Ditempatkan di blok Mengapa Ideaprolog; posisi setelah Hero diganti marquee klien sesuai arahan.)_
  - [x] Grid 3 Pilar Layanan Utama.
  - [x] Blok *Mengapa Ideaprolog* (BJR, kepemimpinan Dr. Nandang Sutisna, nilai kejujuran & integritas tinggi).
  - [x] Highlight Portofolio & tombol Download Company Profile PDF.
  - [x] Banner CTA Penutup.
- [x] Bangun halaman **Tentang Kami (`/tentang-kami`)**: profil perusahaan, mandat komersial, nilai inti, metodologi kerja, profil Dr. Nandang Sutisna & tim ahli.
- [x] Bangun halaman **Layanan Konsultansi (`/layanan-konsultansi`)**: detail 4 paket layanan, tombol Download Company Profile PDF, dan CTA Minta Proposal (RFP) per layanan.
- [x] Bangun halaman **Portofolio & Klien (`/portofolio`)**: rekam jejak sektor strategis & ringkasan studi kasus. _(Studi kasus ditampilkan sebagai lingkup pendampingan per sektor; menunggu studi kasus yang disetujui klien.)_

---

## Hari 3 — Idea Training Center & Halaman Hubungi Kami (Konversi)
- [x] Siapkan data katalog pelatihan di `src/data/trainings.ts` (4 kelas unggulan lengkap dengan topik, format, metode, jadwal, dan path file PDF silabus). _(Jadwal masih contoh/placeholder; PDF silabus belum tersedia.)_
- [x] Bangun halaman **Idea Training Center (`/training-center`)**:
  - [x] Komponen `TrainingFilter` interaktif (Topik, Format: Public/In-House/Sertifikasi, Metode: Online/Offline) + tombol Reset Filter + event `training_filter_used`.
  - [x] Komponen `TrainingCard` dengan tombol **Download Silabus (PDF)** (`file_download_pdf`) dan **Daftar / Minta Jadwal In-House** (`training_card_cta_click`) yang mengarah ke `/hubungi-kami?tab=training&program=<slug>`.
  - [x] *Empty state* ramah dengan CTA langsung ke permintaan *In-House Training*.
- [x] Bangun halaman **Hubungi Kami (`/hubungi-kami`)**:
  - [x] Tab switcher antara **Form Permintaan Proposal (RFP)** dan **Form Pendaftaran / Jadwal Training**.
  - [x] Dukungan *auto-fill* query URL (`?tab=training&program=...` atau `?tab=rfp&service=...`).
  - [x] Validasi field + proteksi spam *honeypot*.
- [x] Bangun API Route `src/app/api/contact/route.ts` untuk pengiriman email ke `ideaprolog@gmail.com`. _(Via Gmail SMTP/nodemailer; aktif setelah `GMAIL_USER` & `GMAIL_APP_PASSWORD` diisi.)_
- [x] Implementasikan state sukses form dengan tombol **"Lanjutkan Konfirmasi via WhatsApp"** (`628111185577`) + penembakan event `generate_lead_rfp`, `generate_lead_training`, dan `click_whatsapp`.

---

## Hari 4 — Polish UI, Animasi, SEO Teknis & Staging Vercel
- [x] Sempurnakan responsivitas di seluruh breakpoint (Mobile 360px, Tablet 768px, Desktop 1280px+).
- [x] Cek dan haluskan animasi *scroll-reveal* & hero (pastikan `prefers-reduced-motion` dihormati). _(Sengaja tanpa scroll-reveal per section; animasi hero, marquee, dan menu berhenti saat reduced motion.)_
- [x] Pasang Metadata SEO unik di setiap halaman (`title`, `description`, Open Graph).
- [x] Buat `src/app/sitemap.ts`, `src/app/robots.ts`, dan JSON-LD Schema (`Organization` & `Course`).
- [x] Audit performa gambar (`next/image`) dan jalankan `npm run lint` serta `npm run build` hingga 0 error.
- [x] Deploy preview/staging ke Vercel dan uji seluruh alur (filter, download PDF, submit form, redirect WhatsApp). _(Preview Ready; alur UI diuji lokal; form di preview 503 sampai env Gmail diisi di Vercel.)_

---

## Hari 5 — Review Klien & Final Approval
- [x] Kirim link staging Vercel ke **Ibrahim** untuk review menyeluruh. _(https://ideaprolog-8s03r2wkj-stodiomasadepan-3984s-projects.vercel.app — perlu login Vercel.)_
- [ ] Eksekusi revisi minor dari hasil review.
- [ ] Presentasi/review final bersama **Dr. Ir. Nandang Sutisna, S.H., M.B.A.** untuk *Final Approval*.

---

## Hari 6–7 — Go-Live Produksi & Setup Tracking Analitik
- [ ] Deploy ke produksi di Vercel dan verifikasi domain `www.ideaprolog.com` (DNS & SSL).
- [ ] Konfigurasi Environment Variables produksi (kredensial email, `NEXT_PUBLIC_GTM_ID` / `NEXT_PUBLIC_GA_ID`).
- [ ] Pasang & verifikasi **Google Tag Manager (GTM)**, **Google Analytics 4 (GA4)**, dan **Google Search Console (GSC)** + submit sitemap.
- [ ] Uji penembakan seluruh event tracking (`training_filter_used`, `file_download_pdf`, `generate_lead_rfp`, `generate_lead_training`, `click_whatsapp`) melalui GTM Preview / GA4 DebugView.
- [ ] Uji Core Web Vitals di PageSpeed Insights (target Hijau).
- [ ] Serah terima template **Spreadsheet Log Qualified Leads** dan **Monthly Scorecard** kepada tim PT Ideaprolog Indonesia.