# Instruksi Eksekusi Proyek untuk Claude Code (`ideaprolog-web`)

Salin dan kirimkan prompt di bawah ini kepada **Claude Code** di terminal/IDE pada root folder `ideaprolog-web`:

---

Halo Claude, kita akan melakukan redesign total dan penambahan fitur baru pada website korporasi **PT Ideaprolog Indonesia (`www.ideaprolog.com`)** di repositori `ideaprolog-web` ini.

Sebelum menulis kode apa pun, lakukan langkah-langkah berikut secara berurutan:

1. **Baca Dokumen Acuan:**
   - Baca `PRD.md`, `TASK.md`, `CLAUDE.md`, `package.json`, dan `next.config.ts`.
   - Jadikan `PRD.md` sebagai *single source of truth* untuk arsitektur 6 halaman, copywriting, palet warna (`#0F2342` & `#0D6E6E`), tipografi (`Plus Jakarta Sans` / `Inter`), fitur interaktif, dan spesifikasi event tracking.

2. **Audit Aset & Codebase Eksisting:**
   - Periksa seluruh isi folder `_migration_assets/`, `public/`, dan `src/`.
   - Buat daftar singkat aset yang tersedia (logo, foto pimpinan/tim/kegiatan, file PDF silabus & company profile) dan rencanakan pemindahannya ke `public/images/` dan `public/documents/` agar rapi dan mudah diakses.

3. **Aturan Implementasi Ketat:**
   - **Bahasa:** Seluruh konten antarmuka menggunakan Bahasa Indonesia dengan sapaan institusional *"Kami / PT Ideaprolog Indonesia"*.
   - **Arah Visual:** Modern, bersih, ruang putih lega, dan animasi hero/transisi halus mengacu pada estetika `https://www.stodio.id/` (hormati `prefers-reduced-motion`).
   - **Data Terpisah:** Simpan data layanan, katalog training, dan portofolio di `src/data/` agar mudah dikelola.
   - **Konversi & Integrasi:**
     - Form RFP dan Form Pendaftaran Training di `/hubungi-kami` mengirim email ke `ideaprolog@gmail.com` via Next.js API Route (`src/app/api/contact/route.ts`) dengan validasi dan proteksi *honeypot*.
     - Semua tombol WhatsApp dan tombol fallback sukses form mengarah ke `https://wa.me/628111185577?text=...` dengan pesan terformat otomatis.
   - **Analytics Hook:** Buat `src/lib/analytics.ts` (`trackEvent`) yang aman dipanggil meskipun `NEXT_PUBLIC_GTM_ID` / `NEXT_PUBLIC_GA_ID` di `.env.local` belum diisi. Pastikan seluruh event pada `PRD.md` (`training_filter_used`, `file_download_pdf`, `generate_lead_rfp`, `generate_lead_training`, `click_whatsapp`, `cta_header_click`, `ecosystem_link_click`) sudah terpasang pada komponennya masing-masing.
   - **Kualitas Kode:** Gunakan `next/image` untuk semua gambar agar Core Web Vitals optimal. Jangan memodifikasi/menghapus file kredensial `.env.local`.

4. **Cara Kerja:**
   - Mulailah dengan melaporkan hasil audit folder `_migration_assets/`, `public/`, dan `package.json`.
   - Setelah itu, kerjakan tugas secara bertahap mengikuti urutan di `TASK.md` mulai dari **Hari 1** hingga **Hari 4**, dan selalu jalankan `npm run lint` serta `npm run build` di akhir setiap tahap besar untuk memastikan tidak ada error TypeScript maupun build.