# Histori Obrolan — Optimasi Ads Pelatihan Terbaru (Form)

- **Tanggal**: 2026-12-08
- **Topik**: Merombak form `/program/pelatihan-terbaru` + `/program/mandiri-belajar`, lalu memasang konversi Google Ads (submit form → WhatsApp) untuk kampanye `pelatihan-terbaru`.
- **Repo**: `/Users/mohslamet/web-pendidik-cendekia` (Next.js 16 App Router, React 19, Tailwind v4, Cloudflare Workers/OpenNext).

## Tujuan
- Iklan Google Ads `/program/pelatihan-terbaru` kembali berjalan dengan strategi **Search → Maximize Conversions**, konversi = **submit formulir → buka WhatsApp**.
- Urutan: rapikan arsitektur web dulu, lalu pengaturan/tracking Ads.

## Kepemilikan & Kebijakan Iklan (penting)
- 3 iklan berbeda pemilik. `/program/pelatihan-terbaru` + `/sertifikatwebinar` berbagi **satu akun Google Ads**; `/pelatihanguru` akun **berbeda**.
- Jangan pakai ID milik `/pelatihanguru`: `GTM-TJDSV9JH`, `AW-18564792599`, label `PRclCOnqgrUdEJeCsZRF`.
- GA4 global `G-BQV1L2C594` tetap site-wide (`src/app/layout.tsx`). GA4 terpisah `/sertifikatwebinar`: `G-R48XP79CRQ` (halaman itu saja).

## Perubahan UI/UX (selesai)
- Form pelatihan-terbaru: **2 kolom** (identitas kiri, tema kanan), hanya **2 tema mendatang** (9 & 23 Des), tombol submit di tengah bawah membentang 2 kolom.
- Konten "Detail Kegiatan"/accordion lama **dihapus**; hero "Lihat Detail" **dihapus** (tombol "Daftar Sekarang" tetap).
- Blok CTA biru "Ajukan Fasilitas Pelatihan yang Telah Lalu" → `/program/mandiri-belajar#formulir`.
- Form mandiri-belajar: identitas + **dropdown multi-pilih tema lalu** (11 & 25 Nov), tombol **"Kirim Pengajuan"**. Kartu 3 flyer (termasuk 9 Des) dipertahankan.
- **Pesan sukses dikembalikan**: setelah submit tampil "Terima kasih! … telah terkirim" + tombol **"Edit atau Daftarkan Orang Lain"** (reset form). Berlaku di kedua form.
- Tampilan form pelatihan-terbaru: **putih bersih** (kartu `bg-white` + garis atas orange, mirip `/sertifikatwebinar`), teks/label **biru tua** (`text-biru`), **border tiap kolom orange** (`border-buah/50`).

## File Kode
- `src/data/tema-pelatihan.ts` — sumber tema (`status: "mendatang" | "lalu"`), `TEMA_MENDATANG`, `TEMA_LALU`.
- `src/lib/pendaftaran.ts` — `validasiIdentitas`, `buatPesanWa`, `lacakKonversi` (event Ads + GA4; value hanya dikirim jika diisi).
- `src/components/FormulirPelatihanTerbaru.tsx` — form 2 kolom + status sukses.
- `src/components/PengajuanMandiriBelajar.tsx` — form pengajuan + status sukses.
- `src/app/program/pelatihan-terbaru/page.tsx` — section form, CTA biru, tracking Ads.
- `src/app/program/mandiri-belajar/page.tsx` — memakai komponen pengajuan.
- `src/components/GoogleTagIklan.tsx` — memuat config gtag untuk ID iklan per halaman.
- Tidak diubah: `/pelatihanguru`, `/sertifikatwebinar`, `src/data/jadwal.ts`, `src/data/wilayah.ts`.

## Tracking Konversi (terpasang & terverifikasi)
- Data source dipilih: **"Gunakan tag Google yang ditemukan di situs Anda"** → `G-BQV1L2C594` / `GT-K4THHJBR` (sudah terpasang, tanpa ubah kode).
- Aksi konversi: **"Mengirim formulir lead"** (kategori Submit lead form).
  - **Conversion ID**: `AW-18548000764`
  - **Conversion label**: `6MRcCKPJp8cdEPyPsIxF`
  - Value: `100000` (diisi di Ads; event tidak mengirim value manual → pakai nilai default ini)
  - Count: One; click-through window 30–90 hari.
- Implementasi: `TRACKING_PENDAFTARAN` di halaman + `GoogleTagIklan` (config `AW-...`) + prop `tracking` diteruskan ke form.
- Event `conversion` **hanya dikirim di handler submit** (`kirim()`), **bukan saat halaman dibuka**. Status Ads kini: **"Tindakan konversi ini mengirimkan data ke Google Ads"**.
- Catatan: panel troubleshoot sempat menampilkan "ID Konversi" `18548000764` lalu `7934174371`; itu **ID internal aksi**, bukan `AW-` di kode. **Jangan ubah kode** — label sama dan data sudah terdeteksi. Verifikasi bila perlu di aksi konversi → Tag setup (`send_to: 'AW-18548000764/6MRcCKPJp8cdEPyPsIxF'`).
- Konversi lain di akun: **"Tayangan halaman"** `7885361036` / `l1YQCIyfhLAdEPyPsIxF` → jadikan **secondary/keluarkan** dari goal kampanye (jangan jadi primary).

## Deploy
- Commit `c760076` — revisi form (sukses message, hapus Lihat Detail, form putih/orange).
- Commit `3aeec27` — pasang konversi Google Ads form pelatihan-terbaru.
- Deploy Cloudflare terakhir: version `40ff3c2b-d8ea-4852-a3f9-e921abee970c`. Verifikasi live: tag `AW-18548000764` + label ada di `/program/pelatihan-terbaru`.

## Pengaturan Kampanye Google Ads (checklist)
1. **Sasaran konversi (per kampanye)**: Settings → Conversion goals → "Campaign-specific" → primary **hanya** "Mengirim formulir lead"; "Tayangan halaman" jangan dicentang.
2. **Strategi bid**: Maximize conversions; **jangan** set Target CPA dulu.
3. **Jaringan**: matikan Search Partners & Display expansion.
4. **Lokasi**: Indonesia, opsi "Presence"; **Bahasa**: Indonesia.
5. **Anggaran** harian realistis.
6. **Kata kunci** (contoh): pelatihan guru online, diklat guru, pelatihan canva guru, pelatihan AI guru, webinar guru. Negatif: gratis, lowongan, cpns, beasiswa.
7. **Iklan RSA**: Final URL `https://pendidikcendekia.id/program/pelatihan-terbaru` + sitelink/callout.
8. Jika volume konversi nol, pertimbangkan "Maksimalkan klik" 1–2 minggu lalu ganti ke Maximize conversions.

## Langkah Berikutnya
- Pastikan cuplikan event di Ads cocok dengan `AW-18548000764/6MRcCKPJp8cdEPyPsIxF`.
- Susun draf kata kunci + judul/deskripsi RSA untuk kampanye ini (opsional).
- File yang belum di-commit (sengaja): folder ini, `Rancangan Postingan Sertifikat PC.html`, beberapa flyer `.webp`.
