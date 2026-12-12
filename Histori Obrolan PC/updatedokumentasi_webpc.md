# Histori Obrolan — Update Dokumentasi & Konten Web Utama

- **Tanggal**: 2026-12-06
- **Topik**: Penyesuaian web utama (beranda + program/pelatihan-terbaru), bukan halaman campaign `/sertifikatwebinar`.
- **Repo**: `/Users/mohslamet/web-pendidik-cendekia`

## Perubahan
1. **Blok Dokumentasi Kegiatan (beranda)**
   - Komponen baru `src/components/DokumentasiKegiatan.tsx` + animasi marquee di `src/app/globals.css`.
   - Aset: `/assets/Elemen/dokumentasi-1.webp` s.d. `dokumentasi-6.webp` (dipush).
   - Layout: rasio kartu 280×158 (sesuai referensi HTML), gambar bergeser horizontal (seamless), tanpa teks caption di bawah gambar.
   - Posisi: di bawah section 1 (hero) dan di atas blok “Pelatihan Terbaru”.
   - Header tengah seperti blok lain: label “REKAM JEJAK PELAKSANAAN”, judul “Dokumentasi Kegiatan Pelatihan”, deskripsi “Suasana sesi pembelajaran daring bersama narasumber dan peserta guru dari berbagai daerah.”

2. **Beranda — Pelatihan Terbaru**
   - Hero section 1: flyer diganti ke `/assets/flyer/pamflet-paket-des-26.webp`.
   - Kartu “Pelatihan Terbaru” jadi 3 (Canva AI dihapus, kartu merapat):
     - Pemanfaatan AI Gemini untuk Efisiensi Kerja Guru dan Tendik — 25 Nov 2026 — `pamflet-251126.webp` — WA Gemini.
     - Bedah Hasil Asesmen - Langkah Praktis Menyusun Peta Kebutuhan Belajar Murid — 09 Des 2026 — `pamflet-091226.webp` — WA Bedah Asesmen.
     - Desain Pembelajaran Mendalam : Mewujudkan Peta Kebutuhan Murid ke Rencana Ajar Berbantuan AI — 23 Des 2026 — `pamflet-231226.webp` — WA Desain Pembelajaran Mendalam.

3. **Program > Pelatihan Terbaru — “Pelatihan Lainnya”**
   - Urutan ditukar: “Bedah Hasil Asesmen…” di atas (09 Des 2026, `newthumbnail-091226.webp`).
   - Bawah diganti (karena Gemini 25 Nov sudah berlalu): “Desain Pembelajaran Mendalam…” 23 Des 2026, `thumbnail-231226.webp`, pesan WA disesuaikan.
   - Logika: 2 pelatihan lainnya = 2 pelatihan terbaru.

## Catatan
- 3 gambar yang dikirim user di chat tidak bisa dibaca model; penyesuaian pakai nama file yang disebut user (`pamflet-paket-des-26.webp`, `pamflet-231226.webp`, `thumbnail-231226.webp`).
- `src/data/jadwal.ts` belum diubah (masih ada Canva/Coming Soon) — perlu konfirmasi jika mau diselaraskan.

## Commit/Deploy
- `dd93ef2` update homepage and pelatihan-terbaru content (pushed)
- `db9556e` move dokumentasi section on homepage (pushed)
- Deploy Cloudflare sukses, version `cbf8820c-2ffe-4966-97ea-29cc55510919`.
