"use client";

import { useMemo, useState } from "react";
import styles from "./SertifikatWebinar.module.css";

type Props = {
  wa: string;
  waTampil: string;
  googleAdsId?: string;
  conversionLabel?: string;
};

const temaList = [
  {
    value:
      "Batch 1: Pemanfaatan AI Gemini untuk Efisiensi Kerja Guru dan Tendik (32 JP)",
    label: "Pemanfaatan AI Gemini untuk Efisiensi Kerja Guru dan Tendik (32 JP)",
    badge: "Batch 1 • 32 JP",
    popular: false,
  },
  {
    value:
      "Batch 2: Penyusunan Perangkat Ajar & Asesmen Pembelajaran Mendalam (32 JP)",
    label:
      "Penyusunan Perangkat Ajar & Asesmen Pembelajaran Mendalam (32 JP)",
    badge: "Batch 2 • 32 JP",
    popular: true,
  },
  {
    value:
      "Batch 3: Pengembangan Media Pembelajaran Interaktif Berbasis Digital (32 JP)",
    label:
      "Pengembangan Media Pembelajaran Interaktif Berbasis Digital (32 JP)",
    badge: "Batch 3 • 32 JP",
    popular: false,
  },
];

const provinsiList = [
  "Aceh","Sumatera Utara","Sumatera Barat","Riau","Kepulauan Riau","Jambi",
  "Sumatera Selatan","Kepulauan Bangka Belitung","Bengkulu","Lampung","DKI Jakarta",
  "Banten","Jawa Barat","Jawa Tengah","DI Yogyakarta","Jawa Timur","Bali",
  "Nusa Tenggara Barat","Nusa Tenggara Timur","Kalimantan Barat","Kalimantan Tengah",
  "Kalimantan Selatan","Kalimantan Timur","Kalimantan Utara","Sulawesi Utara",
  "Gorontalo","Sulawesi Tengah","Sulawesi Barat","Sulawesi Selatan","Sulawesi Tenggara",
  "Maluku","Maluku Utara","Papua","Papua Barat","Papua Barat Daya","Papua Selatan",
  "Papua Tengah","Papua Pegunungan",
];

function fallbackDataUri(type: string): string {
  const svgMap: Record<string, string> = {
    cert: `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="594" viewBox="0 0 840 594">
  <rect width="840" height="594" fill="#ffffff"/>
  <rect x="18" y="18" width="804" height="558" fill="none" stroke="#16528f" stroke-width="6"/>
  <rect x="28" y="28" width="784" height="538" fill="none" stroke="#f75624" stroke-width="2"/>
  <rect x="28" y="28" width="784" height="86" fill="#16528f"/>
  <text x="420" y="68" fill="#ffb199" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">PENDIDIK CENDEKIA - PENGEMBANGAN KOMPETENSI GTK</text>
  <text x="420" y="95" fill="#ffffff" font-family="sans-serif" font-size="12" text-anchor="middle">Nomor Registrasi: 042/PC-DIKLAT/32JP/2026</text>
  <text x="420" y="175" fill="#16528f" font-family="sans-serif" font-size="34" font-weight="bold" text-anchor="middle" letter-spacing="2">SERTIFIKAT PELATIHAN</text>
  <text x="420" y="208" fill="#475569" font-family="sans-serif" font-size="15" text-anchor="middle">Diberikan kepada:</text>
  <text x="420" y="255" fill="#0f172a" font-family="sans-serif" font-size="26" font-weight="bold" text-anchor="middle">Nama Peserta, S.Pd.</text>
  <line x1="210" y1="268" x2="630" y2="268" stroke="#cbd5e1" stroke-width="2"/>
  <text x="420" y="305" fill="#334155" font-family="sans-serif" font-size="15" text-anchor="middle">Telah menyelesaikan Program Belajar Mandiri Pelatihan Nasional (32 JP)</text>
  <rect x="150" y="330" width="540" height="44" rx="8" fill="#eef5fc" stroke="#bfdbfe"/>
  <text x="420" y="357" fill="#16528f" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">Tema Pelatihan Pendidik Cendekia</text>
  <circle cx="200" cy="465" r="34" fill="#fff2de" stroke="#f75624" stroke-width="2"/>
  <text x="200" y="470" fill="#c2410c" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">32 JP</text>
  <text x="610" y="445" fill="#16528f" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">Ketua Penyelenggara</text>
  <line x1="520" y1="495" x2="700" y2="495" stroke="#16528f" stroke-width="1.5"/>
  <text x="610" y="515" fill="#334155" font-family="sans-serif" font-size="12" text-anchor="middle">Pendidik Cendekia</text>
</svg>`,
    flyer: `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="600" viewBox="0 0 480 600">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f3d6d"/><stop offset="100%" stop-color="#1a6fb5"/></linearGradient></defs>
  <rect width="480" height="600" fill="url(#g)"/>
  <rect x="28" y="28" width="424" height="544" rx="20" fill="none" stroke="#f75624" stroke-width="2" stroke-opacity="0.6"/>
  <rect x="52" y="64" width="250" height="32" rx="16" fill="#f75624"/>
  <text x="177" y="85" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">PROGRAM BELAJAR MANDIRI</text>
  <text x="52" y="165" fill="#ffffff" font-family="sans-serif" font-size="30" font-weight="bold">E-Sertifikat 32 JP</text>
  <text x="52" y="210" fill="#cbd5e1" font-family="sans-serif" font-size="16">Pendidik Cendekia</text>
  <rect x="52" y="260" width="376" height="180" rx="14" fill="#ffffff" fill-opacity="0.08"/>
  <text x="74" y="305" fill="#ffd7ca" font-family="sans-serif" font-size="15" font-weight="bold">&#10003; E-Sertifikat Bernomor &amp; Valid</text>
  <text x="74" y="340" fill="#f8fafc" font-family="sans-serif" font-size="15">&#10003; Rekaman Video Sesi Live</text>
  <text x="74" y="375" fill="#f8fafc" font-family="sans-serif" font-size="15">&#10003; Modul PDF &amp; Draf Laporan</text>
  <text x="74" y="410" fill="#f8fafc" font-family="sans-serif" font-size="15">&#10003; Undangan &amp; Daftar Hadir</text>
  <text x="240" y="525" fill="#94a3b8" font-family="sans-serif" font-size="14" text-anchor="middle">pendidikcendekia.id</text>
</svg>`,
  };
  const svg = svgMap[type] || svgMap.flyer;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export default function SertifikatWebinar({ wa, waTampil, googleAdsId, conversionLabel }: Props) {
  const [nama, setNama] = useState("");
  const [instansi, setInstansi] = useState("");
  const [provinsi, setProvinsi] = useState("");
  const [waPeserta, setWaPeserta] = useState("");
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState<number[]>([1]);
  const [error, setError] = useState("");
  const [viewer, setViewer] = useState<{ src: string; title: string; fallback: string } | null>(null);

  const allChecked = selected.length === temaList.length;

  function toggleTheme(index: number) {
    setSelected((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  }

  function toggleAll() {
    setSelected(allChecked ? [] : temaList.map((_, i) => i));
  }

  function openLightbox(src: string, title: string, fallback: string) {
    setViewer({ src, title, fallback });
  }

  function closeLightbox() {
    setViewer(null);
  }

  function selectThemeAndScroll(index: number) {
    setSelected((prev) => (prev.includes(index) ? prev : [...prev, index]));
    document.getElementById("formulir-pengajuan")?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => document.getElementById("namaLengkap")?.focus(), 450);
  }

  function lacakKonversi() {
    const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    gtag?.("event", "generate_lead", {
      event_category: "Mandiri_Belajar_Campaign",
      event_label: "WhatsApp_Submission",
      value: selected.length,
    });
    if (googleAdsId && conversionLabel) {
      gtag?.("event", "conversion", {
        send_to: `${googleAdsId}/${conversionLabel}`,
        value: 1.0,
        currency: "IDR",
      });
    }
  }

  function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!nama.trim() || !instansi.trim() || !provinsi || !waPeserta.trim() || !email.trim()) {
      setError("Mohon lengkapi Nama & Gelar, Asal Sekolah/Instansi, Provinsi, Nomor WhatsApp, dan Alamat Email.");
      return;
    }
    if (selected.length === 0) {
      setError("Silakan centang minimal satu tema pelatihan yang ingin diajukan.");
      return;
    }

    const temaDipilih = [...selected].sort((a, b) => a - b).map((i) => temaList[i].value);
    const formattedThemes = temaDipilih.map((t, i) => `${i + 1}. ${t}`).join("\n");

    const pesan = `Halo Admin Pendidik Cendekia, saya ingin mengajukan fasilitas *Program Belajar Mandiri & E-Sertifikat 32 JP* dengan data berikut:

*Nama & Gelar:* ${nama}
*Asal Instansi:* ${instansi}
*Provinsi:* ${provinsi}
*No. WhatsApp:* ${waPeserta}
*Email Aktif:* ${email}

*Tema Pelatihan yang Dipilih (${temaDipilih.length} Tema):*
${formattedThemes}

Mohon informasi langkah selanjutnya untuk akses rekaman materi dan penerbitan e-sertifikat. Terima kasih.`;

    lacakKonversi();
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(pesan)}`, "_blank", "noopener,noreferrer");
  }

  const heroFlyer = "https://pendidikcendekia.id/assets/flyer/contohsertifikat-091226.webp";
  const certImg = "https://pendidikcendekia.id/assets/flyer/contoh-sertifikat-1.webp";
  const batchFlyers = [
    { src: "https://pendidikcendekia.id/assets/flyer/pamflet-111126.webp", date: "BATCH 1 • 11 NOVEMBER 2026 • 32 JP", title: "Pemanfaatan AI Gemini untuk Efisiensi Kerja Guru dan Tendik", desc: "Praktik menyusun modul ajar, rubrik KKTP, soal asesmen, dan administrasi sekolah secara efisien." },
    { src: "https://pendidikcendekia.id/assets/flyer/pamflet-251126.webp", date: "BATCH 2 • 25 NOVEMBER 2026 • 32 JP", title: "Penyusunan Perangkat Ajar & Asesmen Pembelajaran Mendalam", desc: "Panduan sistematis merancang tujuan pembelajaran, aktivitas kelas bermakna, dan evaluasi." },
    { src: "https://pendidikcendekia.id/assets/flyer/pamflet-091226.webp", date: "BATCH 3 • 09 DESEMBER 2026 • 32 JP", title: "Pengembangan Media Pembelajaran Interaktif Berbasis Digital", desc: "Strategi merancang bahan tayang, kuis interaktif, dan LKPD digital yang meningkatkan partisipasi siswa." },
  ];

  return (
    <div className={styles.page}>
      <section className={styles.heroSection}>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroLeft}>
            <div className={styles.badgePill}><span className={styles.pulseDot} />AKSES MANDIRI 24 JAM &bull; E-SERTIFIKAT 32 JP</div>
            <h1 className={styles.heroH1}>E-Sertifikat Pelatihan Guru <span>32 JP</span> dan Pelajari Materi Secara Mandiri</h1>
            <p className={styles.heroDesc}>Terlewat sesi webinar live Zoom? Pelajari rekaman video dan modul materi sesuai waktu luang Anda, serta ajukan kelengkapan administrasi berupa e-sertifikat bernomor resmi dan draf laporan pengembangan diri.</p>
            <div className={styles.trustList}>
              <div className={styles.trustItem}><span className={styles.trustCheck}>&#10003;</span> E-Sertifikat Bernomor &amp; Valid</div>
              <div className={styles.trustItem}><span className={styles.trustCheck}>&#10003;</span> Akses Rekaman &amp; Modul</div>
              <div className={styles.trustItem}><span className={styles.trustCheck}>&#10003;</span> Draf Laporan Kegiatan</div>
            </div>
            <div className={styles.heroCtaRow}>
              <a href="#formulir-pengajuan" className={styles.btnHeroPrimary}>Isi Formulir Pengajuan <span aria-hidden="true">&darr;</span></a>
              <a href="#arsip-kegiatan" className={styles.btnHeroSecondary}>Lihat Daftar Tema</a>
            </div>
          </div>
          <div className={styles.heroRight}>
            <div className={styles.heroFlyerCard}>
              <div className={styles.heroFlyerMedia} onClick={() => openLightbox(heroFlyer, "Pamflet & Informasi Program Belajar Mandiri 32 JP", "flyer")}>
                <img src={heroFlyer} alt="Flyer Program Belajar Mandiri & E-Sertifikat 32 JP Pendidik Cendekia" onError={(e) => { e.currentTarget.src = fallbackDataUri("flyer"); }} />
              </div>
              <div className={styles.heroFlyerCaption}>
                <span>Fasilitas Belajar Mandiri Terpadu (32 JP)</span>
                <button type="button" className={styles.btnZoomInline} onClick={() => openLightbox(heroFlyer, "Pamflet & Informasi Program Belajar Mandiri 32 JP", "flyer")}>Perbesar Gambar</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.formSection} id="formulir-pengajuan">
        <div className={`${styles.container} ${styles.formContainerProportional}`}>
          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <span className={styles.formKicker}>Formulir Pengajuan Fasilitas</span>
              <h2 className={styles.formTitle}>Ajukan Akses &amp; E-Sertifikat Sekarang</h2>
              <p className={styles.formSub}>Lengkapi identitas Anda, lalu pilih satu atau beberapa tema pelatihan yang diinginkan.</p>
            </div>
            <form onSubmit={kirim} noValidate>
              <div className={styles.fieldGroup}>
                <label htmlFor="namaLengkap" className={styles.fieldLabel}>Nama Lengkap &amp; Gelar (Untuk Sertifikat) *</label>
                <input id="namaLengkap" className={styles.fieldInput} required placeholder="Contoh: Drs. Ahmad Fauzi, M.Pd." value={nama} onChange={(e) => setNama(e.target.value)} />
                <div className={styles.fieldHint}>Pastikan huruf kapital &amp; gelar akademik sudah tepat untuk pencetakan e-sertifikat.</div>
              </div>
              <div className={styles.fieldRow2}>
                <div>
                  <label htmlFor="asalInstansi" className={styles.fieldLabel}>Asal Sekolah / Instansi *</label>
                  <input id="asalInstansi" className={styles.fieldInput} required placeholder="Contoh: SMP Negeri 1 Banguntapan" value={instansi} onChange={(e) => setInstansi(e.target.value)} />
                </div>
                <div>
                  <label htmlFor="provinsiPeserta" className={styles.fieldLabel}>Provinsi *</label>
                  <select id="provinsiPeserta" className={styles.fieldInput} required value={provinsi} onChange={(e) => setProvinsi(e.target.value)}>
                    <option value="" disabled>-- Pilih Provinsi --</option>
                    {provinsiList.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>
              <div className={styles.fieldRow2}>
                <div>
                  <label htmlFor="noWaPeserta" className={styles.fieldLabel}>Nomor WhatsApp Aktif *</label>
                  <input id="noWaPeserta" type="tel" className={styles.fieldInput} required placeholder="0812xxxxxxxx" value={waPeserta} onChange={(e) => setWaPeserta(e.target.value)} />
                </div>
                <div>
                  <label htmlFor="emailPeserta" className={styles.fieldLabel}>Alamat Email Aktif *</label>
                  <input id="emailPeserta" type="email" className={styles.fieldInput} required placeholder="nama@guru.belajar.id" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              <div>
                <div className={styles.themeSelectorHead}>
                  <label className={styles.fieldLabel} style={{ marginBottom: 0 }}>Pilih Tema Pelatihan (Bisa lebih dari satu) *</label>
                  <label className={styles.selectAllLabel}>
                    <input type="checkbox" checked={allChecked} onChange={toggleAll} />
                    <span>Pilih Semua (3 Tema)</span>
                  </label>
                </div>
                <div className={styles.themeList}>
                  {temaList.map((t, i) => {
                    const checked = selected.includes(i);
                    return (
                      <label key={t.value} className={`${styles.themeItem} ${checked ? styles.themeItemChecked : ""}`}>
                        <input type="checkbox" checked={checked} onChange={() => toggleTheme(i)} />
                        <div>
                          <div className={styles.themeMeta}>
                            <span className={`${styles.themeBadge} ${t.popular ? styles.themeBadgePopular : ""}`}>{t.badge}</span>
                          </div>
                          <div className={styles.themeTitle}>{t.label}</div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
              {error && <div className={`${styles.formError} ${styles.formErrorVisible}`}>{error}</div>}
              <button type="submit" className={styles.btnWaSubmit}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.475 1.331 4.988L2 22l5.188-1.361a9.927 9.927 0 004.843 1.258h.004c5.515 0 9.968-4.453 9.968-9.969A9.932 9.932 0 0019.08 4.92 9.926 9.926 0 0012.031 2zm5.822 14.129c-.245.691-1.425 1.321-1.976 1.404-.506.076-1.147.108-1.852-.116-.428-.136-.977-.318-1.681-.622-2.956-1.276-4.887-4.252-5.035-4.449-.147-.197-1.202-1.599-1.202-3.051 0-1.452.761-2.165 1.031-2.46.27-.295.59-.369.786-.369.197 0 .393.002.565.01.181.009.424-.069.663.506.245.59.835 2.037.909 2.185.074.148.123.32.025.517-.098.197-.147.32-.295.492-.147.172-.31.384-.442.516-.147.147-.301.307-.129.602.172.295.764 1.26 1.64 2.041 1.127 1.005 2.077 1.317 2.372 1.464.295.148.467.123.639-.074.172-.197.737-.86.934-1.155.197-.295.393-.246.663-.148.27.098 1.72.811 2.015.959.295.147.491.221.565.344.074.123.074.713-.171 1.404z"/></svg>
                Kirim Pengajuan via WhatsApp
              </button>
              <div className={styles.formFootnote}>Terhubung langsung ke Admin Layanan Peserta ({waTampil})</div>
            </form>
          </div>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionKicker}>Bukti Dukung Administrasi GTK</span>
            <h2 className={styles.sectionTitle}>Contoh E-Sertifikat &amp; Kelengkapan Fasilitas</h2>
            <p className={styles.sectionSub}>Setiap pengajuan belajar mandiri dilengkapi dokumen administrasi terstruktur dan akses materi pembelajaran penuh.</p>
          </div>
          <div className={styles.certShowcase}>
            <div className={styles.certFrame}>
              <div className={styles.certFrameBar}>
                <span className={styles.certTag}>Sampel E-Sertifikat 32 JP</span>
                <button type="button" className={styles.btnCertZoom} onClick={() => openLightbox(certImg, "Contoh E-Sertifikat Resmi 32 JP Pendidik Cendekia", "cert")}>Perbesar</button>
              </div>
              <div className={styles.certImgContainer} onClick={() => openLightbox(certImg, "Contoh E-Sertifikat Resmi 32 JP Pendidik Cendekia", "cert")}>
                <img src={certImg} alt="Contoh E-Sertifikat Pelatihan Guru 32 JP Pendidik Cendekia" onError={(e) => { e.currentTarget.src = fallbackDataUri("cert"); }} />
              </div>
            </div>
            <div className={styles.facilityGrid}>
              {[
                ["01", "E-Sertifikat Bernomor (32 JP)", "Mencantumkan beban 32 Jam Pelajaran, nomor registrasi resmi lembaga, dan tanda tangan penyelenggara."],
                ["02", "Rekaman Video Sesi Live", "Akses penuh rekaman pemaparan narasumber dan diskusi tanya jawab untuk dipelajari kapan saja."],
                ["03", "Modul & Bahan Tayang PDF", "Salinan materi presentasi pemateri, contoh prompt/perangkat ajar siap pakai, dan panduan praktik."],
                ["04", "Undangan, Presensi & Laporan", "Surat undangan kegiatan, daftar hadir peserta, rekap materi, serta draf laporan pengembangan diri."],
              ].map(([num, title, desc]) => (
                <div key={num} className={styles.facilityCard}>
                  <div className={styles.facilityNum}>{num}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.archiveSection} id="arsip-kegiatan">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionKicker}>Katalog Program Mandiri</span>
            <h2 className={styles.sectionTitle}>Arsip Kegiatan Tersedia</h2>
            <p className={styles.sectionSub}>Pilih satu atau beberapa tema kegiatan yang telah terlaksana untuk dicentang otomatis pada formulir pengajuan di atas.</p>
          </div>
          <div className={styles.batchGrid}>
            {batchFlyers.map((b, i) => (
              <article key={b.date} className={styles.batchCard}>
                <div className={styles.batchPoster} onClick={() => openLightbox(b.src, b.title, "flyer")}>
                  <img src={b.src} alt={`Flyer ${b.title}`} onError={(e) => { e.currentTarget.src = fallbackDataUri("flyer"); }} />
                </div>
                <div className={styles.batchBody}>
                  <div>
                    <div className={styles.batchDate}>{b.date}</div>
                    <h3 className={styles.batchTitle}>{b.title}</h3>
                    <p className={styles.batchDesc}>{b.desc}</p>
                  </div>
                  <div className={styles.batchActions}>
                    <button type="button" className={styles.btnOutline} onClick={() => openLightbox(b.src, b.title, "flyer")}>Lihat Flyer</button>
                    <button type="button" className={styles.btnPrimarySm} onClick={() => selectThemeAndScroll(i)}>Centang Tema Ini di Formulir</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className={`${styles.container} ${styles.faqWrap}`}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionKicker}>Informasi Layanan</span>
            <h2 className={styles.sectionTitle}>Pertanyaan yang Sering Diajukan</h2>
          </div>
          {[
            ["Apakah peserta belajar mandiri tetap mendapatkan rekaman video dan modul materi?", "Ya. Setiap peserta program belajar mandiri memperoleh akses penuh rekaman video sesi pelatihan, file modul PDF/presentasi narasumber, serta contoh perangkat yang dibahas selama kegiatan."],
            ["Berapa lama proses penerbitan e-sertifikat 32 JP setelah pengajuan?", "Setelah pengajuan melalui WhatsApp terverifikasi oleh admin, akses rekaman materi dan tautan unduh e-sertifikat bernomor (32 JP), undangan, daftar hadir, serta draf laporan diproses maksimal 1x24 jam kerja."],
            ["Bagaimana jika terdapat kesalahan penulisan nama atau gelar pada e-sertifikat?", "Peserta dapat mengajukan perbaikan penulisan nama atau gelar akademik kepada admin layanan peserta Pendidik Cendekia tanpa biaya tambahan selama masa garansi revisi 7 hari setelah penerbitan."],
          ].map(([q, a], i) => (
            <details key={q} className={styles.faqItem} open={i === 0}>
              <summary><span>{q}</span><span>&#9662;</span></summary>
              <div className={styles.faqAnswer}>{a}</div>
            </details>
          ))}
        </div>
      </section>


      {viewer && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={viewer.title} onClick={(e) => { if (e.target === e.currentTarget) closeLightbox(); }}>
          <div className={styles.lightboxBox}>
            <div className={styles.lightboxHead}>
              <span>{viewer.title}</span>
              <button type="button" className={styles.lightboxClose} onClick={closeLightbox} aria-label="Tutup">&times;</button>
            </div>
            <div className={styles.lightboxBody}>
              <img src={viewer.src} alt={viewer.title} onError={(e) => { e.currentTarget.src = fallbackDataUri(viewer.fallback); }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
