# Histori Obrolan — Perbaikan Konversi Ads (Sertifikat Webinar vs Pelatihan Terbaru)

- **Tanggal**: 2026-12-10
- **Topik**: Membenahi konversi Google Ads yang salah jadi "default akun" untuk `/sertifikatwebinar`, memindahkan konversi submit-form ke halaman yang tepat, dan memastikan tag benar-benar terkirim.
- **Repo**: `/Users/mohslamet/web-pendidik-cendekia` (Next.js 16 App Router, React 19, Tailwind v4, Cloudflare Workers/OpenNext).
- **Lanjutan dari**: `opt_ads_1.md` (konversi form pelatihan-terbaru) & `post_ads_sertifikat.md` (halaman campaign sertifikatwebinar).

## Masalah Awal
- User mengatur aksi konversi **"Mengirim formulir lead"** (submit form) untuk `/sertifikatwebinar`, tapi terpasang sebagai **"default akun"**.
- Akibatnya postingan utama `/program/pelatihan-terbaru` ikut terdampak: muncul **"Situs Anda tidak memiliki tag Google"** dan sasaran konversinya berubah.

## Keputusan Strategi (final)
- **`/sertifikatwebinar`** = kampanye **konversi**:
  - Sasaran konversi: **Khusus kampanye** → "Mengirim formulir lead" (hanya ini)
  - Bidding: **Maximize conversions**
- **`/program/pelatihan-terbaru`** = kampanye **traffic**:
  - Sasaran konversi: **Default akun** → "Tayangan halaman" (hanya ini)
  - Bidding: **Maximize clicks** (Batas bid CPC maksimum 600)
- Pastikan "Mengirim formulir lead" **TIDAK** masuk default akun (agar pelatihan-terbaru tidak ikut mengejar lead).

## Detail Aksi Konversi (dari Google Ads)
- Nama: **Mengirim formulir lead**
- ID jenis konversi (internal): **7934174371** (bukan label)
- Sumber: **Situs** (website / Google tag)
- Hitung: Satu konversi; klik 90 hari; view 3 hari; lihat 1 hari
- Nilai: default Rp1 (tidak perlu kirim `value`)
- **ID tag + label di kode**: `AW-18548000764 / 6MRcCKPJp8cdEPyPsIxF` (mengacu `opt_ads_1.md`)

## Perubahan Kode (selesai & live)
- `src/app/sertifikatwebinar/page.tsx`
  - Tambah `googleAdsId: "AW-18548000764"` + `conversionLabel: "6MRcCKPJp8cdEPyPsIxF"` ke `tracking` (selain GA4 `G-R48XP79CRQ`).
  - Teruskan `tracking` (`googleAdsId`, `conversionLabel`) ke komponen `SertifikatWebinar`.
- `src/components/SertifikatWebinar.tsx`
  - Import `lacakKonversi` dari `@/lib/pendaftaran`.
  - Props baru opsional `tracking`.
  - Di `kirim()`: setelah `lacakKlik()`, panggil `lacakKonversi({ googleAdsId, conversionLabel })` → kirim `gtag('event','conversion',{send_to})` **hanya saat submit** (bukan saat halaman dibuka).
- `src/app/program/pelatihan-terbaru/page.tsx`
  - Hapus konversi lead (`TRACKING_PENDAFTARAN` + `conversionLabel`).
  - Tetap muat **Google tag saja** (`GOOGLE_ADS_ID = "AW-18548000764"`) agar deteksi tag/"tayangan halaman" tetap sehat.
  - Hapus prop `tracking` dari `FormulirPelatihanTerbaru` → tidak lagi mengirim konversi lead.
- Tidak diubah: `/pelatihanguru` (akun lain: `GTM-TJDSV9JH` / `AW-18564792599`), `src/lib/pendaftaran.ts`, `GoogleTagIklan.tsx`.

## Commit & Deploy
- Commit: `c4744f5` — "pindahkan konversi lead ke sertifikatwebinar, cabut konversi dari pelatihan-terbaru"
- Deploy Cloudflare (OpenNext): version `e6a9b066-2431-4852-9c55-21a0e733bfb3`
- Cek: `tsc --noEmit` lolos; eslint tanpa error (hanya warning lama `<img>` / `useMemo`).

## Verifikasi Live (terverifikasi)
- `/sertifikatwebinar` (plain & cache-buster): memuat `AW-18548000764` (2×), label `6MRcCKPJp8cdEPyPsIxF`, GA4 `G-R48XP79CRQ`; bundle baru `2t5eml3z_5u3n` berisi event `conversion` + `send_to`.
- `/program/pelatihan-terbaru`: memuat `AW-18548000764`, **tanpa** label `6MRc...` (benar).
- Bundel live diverifikasi memuat:
  ```js
  i=window.gtag, i?.("event","klik_form_whatsapp",...),
  (0,r.lacakKonversi)({googleAdsId:d?.googleAdsId, conversionLabel:d?.conversionLabel}),
  window.open("https://wa.me/...")
  ```

## Insiden Cache (akar "Tag Assistant kosong")
- Saat tes, Tag Assistant menampilkan `klik_form_whatsapp` tapi **tidak** ada `conversion` → tanda browser menjalankan **bundle lama** (versi lama hanya punya klik, belum ada `lacakKonversi`).
- Penyebab: HTML halaman di-cache lama. Header: `cache-control: s-maxage=31536000` (**1 tahun** di edge). Setelah deploy, HTML lama tetap tersaji sampai di-purge.
- Solusi: **Purge Everything** di Cloudflare (user sudah melakukannya manual). Setelah purge, server menyajikan versi baru di URL biasa.

## Cloudflare (catatan akses & setelan)
- Token OAuth `wrangler` (login `pendidikcendekia@gmail.com`) hanya punya **`zone (read)`**:
  - Purge via API → gagal: `10000 Authentication error`.
  - Baca `zone settings` → gagal: `9109 Unauthorized`.
  - Zone ID: `c9780e27c837bf7c31084daf28bcd2d9`.
  - Untuk purge/ubah setelan via API perlu **API Token** dengan izin Zone → **Cache Purge (Purge)** + Zone Settings (Edit) + Zone (Read).
- Setelan dari header publik (sudah benar):
  - `http://` → `https://` 301; `www` → apex 301; HSTS aktif (`max-age=2592000`); `x-content-type-options: nosniff`; proxy Cloudflare.
- Rekomendasi setelan untuk kebutuhan iklan:
  - SSL/TLS **Full (Strict)**, **Always Use HTTPS ON**, **Automatic HTTPS Rewrites ON**.
  - **Rocket Loader = OFF** (bisa merusak/menunda JS `gtag`).
  - Bot Fight Mode / Super Bot Fight **jangan memblokir Googlebot/AdsBot**.
  - Security Level jangan "I'm Under Attack".
  - **Purge Everything tiap selesai deploy**, atau buat **Cache Rule "Bypass cache"** untuk `/sertifikatwebinar` dan `/program/pelatihan-terbaru` (karena `s-maxage=1 tahun`).

## Catatan Penting soal Tag Assistant
- Tag Assistant **tidak** memunculkan notifikasi "konversi berhasil". Pesan "Tag Assistant Terhubung" hanya konfirmasi sesi debug.
- Hit harus dilihat **di panel Tag Assistant** (tagassistant.google.com) atau **Network tab** (cari request ke `googleadservices.com` / `googleads.g.doubleclick.net` dengan `label=6MRc...`), atau cek `window.dataLayer` di Console.
- Uji cepat di Console: `gtag('event','conversion',{send_to:'AW-18548000764/6MRcCKPJp8cdEPyPsIxF'})` (muncul `undefined` = normal).

## Status Akhir
- **Konfigurasi sudah tepat** (kode + campaign + cache). Tidak ada yang perlu diubah lagi.
- Satu-satunya yang belum 100% terbukti: kecocokan **label** `6MRcCKPJp8cdEPyPsIxF` dengan aksi konversi yang dipilih (kemungkinan besar cocok, mengacu `opt_ads_1.md`).
- Tinggal **menunggu data**: konversi hanya tercatat bila ada **klik iklan nyata → submit form**; data masuk beberapa jam s/d 24–48 jam.
- Cara memastikan final: setelah ada submit nyata, cek **Google Ads → Tujuan → Konversi → status "Mengirim formulir lead"**.
  - Berubah "Merekam konversi / Aktif" → tuntas.
  - Tetap tidak ada konversi padahal ada submit nyata → cek `/cek` label di Tag setup, ganti 1 baris di `sertifikatwebinar/page.tsx`.
- Jika `/sertifikatwebinar` masih 0 konversi dalam 1–2 minggu, pertimbangkan sementara **Maximize clicks** lalu pindah ke **Maximize conversions**.

## Langkah Berikutnya (opsional)
- Konfirmasi label lewat **event snippet** di aksi konversi (Tag setup) → cocokkan dengan `6MRcCKPJp8cdEPyPsIxF`.
- Buat **Cache Rule bypass** untuk 2 halaman iklan agar tak perlu purge manual tiap deploy.
- (Opsional) Beri API token Cloudflare ber-scope agar purge + audit setelan bisa dikerjakan dari sini.
