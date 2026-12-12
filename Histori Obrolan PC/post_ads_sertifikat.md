# Histori Obrolan — Post Ads Sertifikat Webinar

- **Tanggal**: 2026-12-06
- **Topik**: Membuat landing page campaign affiliate `/sertifikatwebinar` (dedicated campaign / unlisted route) untuk iklan Google Ads.
- **Repo**: `/Users/mohslamet/web-pendidik-cendekia` (Next.js 16 App Router, React 19, Tailwind v4, Cloudflare Workers/OpenNext).

## Ringkasan Pekerjaan
- Sumber desain: `Rancangan Postingan Sertifikat PC.html` (dari user). Section "dokumentasi kegiatan" dihapus sesuai permintaan.
- Dibuat route campaign terpisah (bukan `src/data/iklan.ts`, jadi tidak masuk sitemap):
  - `src/app/sertifikatwebinar/page.tsx` — metadata `robots: noindex, nofollow` (googleBot juga), tanpa canonical.
  - `src/components/SertifikatWebinar.tsx` — konversi HTML ke komponen React/TS (form WA, pilih tema, lightbox, FAQ, arsip kegiatan).
  - `src/components/SertifikatWebinar.module.css` — styling adaptasi brand `#16528F`, `#F75624`, `#FFF2DE`.

## Perubahan Konten/Perbaikan
- Hero flyer diganti ke `https://pendidikcendekia.id/assets/flyer/flyersertifikatwebinar.webp`.
- 4 tema (badge tanggal saja; "Pilih Semua (4 Tema)"), dipakai di form + arsip + pesan WA:
  1. Eksplorasi dan Pemanfaatan Canva AI — 11 November 2026
  2. Pemanfaatan AI Gemini untuk Efisiensi Kerja Guru dan Tendik — 25 November 2026
  3. Bedah Hasil Asesmen : Langkah Praktis Menyusun Peta Kebutuhan Belajar Murid — 9 Desember 2026
  4. Desain Pembelajaran Mendalam : Mewujudkan Peta Kebutuhan Murid ke Rencana Ajar Berbantuan AI — 23 Desember 2026
- Blok sertifikat/fasilitas diperkecil; arsip kegiatan jadi 4 kartu, deskripsi dihapus, judul/tanggal disamakan.
- Fix logo rusak: `public/assets/logo/logo-pc.webp` hilang (404) dipulihkan.

## Tracking / Kebijakan Iklan (penting)
- Halaman affiliate **beda kepemilikan** dari `/pelatihanguru`. ID `GTM-TJDSV9JH` / `AW-18564792599` milik `/pelatihanguru` → **tidak dipakai** di `/sertifikatwebinar`.
- Konversi submit-form (conversionLabel/AW) **dihapus** karena tujuan kampanye: **Traffic situs → Penelusuran (Search) → Maximize clicks**. Untuk Traffic, klik tercatat via auto-tagging (`gclid`); tidak perlu tag konversi form.
- GA4 web utama `G-BQV1L2C594` tetap global (tidak bikin iklan ditolak, hanya data tercampur). 
- GA4 terpisah dipasang **hanya** di `/sertifikatwebinar`: `G-R48XP79CRQ` (aliran data "sertifikat webinar", URL domain utama `https://pendidikcendekia.id`). Dipasang via `GoogleTagIklan`.
- Saat publish/pengaitan GA: jangan pilih "Pendidik Cendekia Web (G-BQV1L2C594)"; pilih "Gunakan tag Google lain" → `G-R48XP79CRQ` (atau lewati, opsional untuk Traffic).

## Kelayakan Google Ads
- Live HTTPS 200, mobile-friendly, konten relevan, CTA jelas, form WA berfungsi.
- Identitas brand + kontak WA + kebijakan privasi ada. `noindex,nofollow`, tidak di sitemap.
- Setelan: Tujuan Traffic situs → Search → Maximize clicks (opsional max CPC) → Final URL `https://pendidikcendekia.id/sertifikatwebinar`. Jangan pakai konversi submit form.
- Catatan: kelolosan tetap tergantung review kebijakan Google Ads (klaim/isi iklan sesuai halaman).

## Aset Iklan (disiapkan)
**Keyword (15):** pelatihan guru 32 jp; e sertifikat guru 32 jp; sertifikat pelatihan guru; belajar mandiri guru; diklat guru online 32 jp; pelatihan guru bersertifikat; webinar guru bersertifikat; materi pelatihan guru; rekaman webinar guru; program belajar mandiri guru; pelatihan gtk bersertifikat; diklat gtk 32 jp; e sertifikat bernomor guru; modul pelatihan guru; pengembangan diri guru 32 jp.

**Judul (≤30, 10):** E-Sertifikat Guru 32 JP (23); Pelatihan Guru Mandiri 32 JP (28); Belajar Mandiri Guru 32 JP (26); Akses Rekaman Pelatihan Guru (28); Diklat Guru Online 32 JP (24); Sertifikat Pelatihan Guru (25); Program Mandiri Guru 32 JP (26); E-Sertifikat Bernomor 32 JP (27); Materi & Modul Guru 32 JP (25); Pelatihan Guru Bersertifikat (28).

**Deskripsi (≤90):** "Akses rekaman, modul, dan e-sertifikat bernomor 32 JP. Ajukan fasilitas belajar mandiri." (88); "Belajar materi pelatihan guru kapan saja. Lengkap rekaman, modul, dan draf laporan 32 JP." (89); "Terlewat webinar? Pelajari ulang materinya dan ajukan e-sertifikat 32 JP resmi bernomor." (88); "Dapatkan akses materi, undangan, presensi, dan e-sertifikat 32 JP. Proses mudah via WA." (87).

**Tambahan keyword (saran perluas jangkauan):** "pelatihan guru 32 jp", "diklat guru 32 jp", "sertifikat diklat guru 32 jp", "e sertifikat pelatihan guru", "pelatihan guru bersertifikat 32 jp", "diklat guru bersertifikat", "pelatihan online guru bersertifikat", "sertifikat pengembangan diri guru", "pengembangan kompetensi guru 32 jp", "diklat nasional guru", "belajar mandiri guru bersertifikat", "program belajar mandiri guru", "pelatihan guru tanpa zoom", "rekaman webinar pelatihan guru", "akses materi pelatihan guru", "modul pelatihan guru 32 jp", "pelatihan ai untuk guru", "pelatihan canva ai untuk guru", "pelatihan gemini untuk guru", "pelatihan pembelajaran mendalam guru", "pelatihan asesmen pembelajaran guru", "pelatihan perangkat ajar guru", "pelatihan gtk bersertifikat", "diklat gtk 32 jp", "laporan pengembangan diri guru".

## Commit/Deploy
- `ab4be1f` add sertifikatwebinar campaign page
- `870b779` update sertifikatwebinar content and layout
- `7a43473` restore missing logo-pc asset
- `f943a60` align sertifikatwebinar tracking for traffic campaign
- `4584902` remove shared ad tag from sertifikatwebinar
- `14719d1` add GA4 tag for sertifikatwebinar campaign
