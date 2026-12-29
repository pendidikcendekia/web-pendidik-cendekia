import PengajuanMandiriBelajar from "@/components/PengajuanMandiriBelajar";

export default function MandiriBelajarPage() {
  return (
    <>
      {/* ===== APA ITU BELAJAR MANDIRI ===== */}
      <section className="py-6 md:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center">
              <img
                src="/assets/flyer/pamflet-mandiri-belajar.webp"
                alt="Flyer Mandiri Belajar"
                className="w-full max-w-sm h-auto rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <span className="inline-block bg-krem text-buah text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
                PROGRAM BELAJAR MANDIRI
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-biru mb-3">
                Belajar Mandiri, Fasilitas Lengkap
              </h1>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Belajar melalui rekaman dan materi kapan saja, sekaligus
                mendapatkan Sertifikat dan diskusi bersama mentor dalam grup WhatsApp.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-krem rounded-2xl p-4 text-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                    <i className="fas fa-box-open text-xl text-buah"></i>
                  </div>
                  <p className="font-bold text-biru text-xs">
                    Akses Materi &amp; Rekaman
                  </p>
                </div>
                <div className="bg-krem rounded-2xl p-4 text-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                    <i className="fas fa-users text-xl text-buah"></i>
                  </div>
                  <p className="font-bold text-biru text-xs">Grup Diskusi</p>
                </div>
                <div className="bg-krem rounded-2xl p-4 text-center relative">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm ring-2 ring-buah">
                    <i className="fas fa-certificate text-xl text-buah"></i>
                  </div>
                  <span className="absolute top-1 right-1 bg-buah text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow">
                    Resmi
                  </span>
                  <p className="font-bold text-biru text-xs">Sertifikat</p>
                </div>
                <div className="bg-krem rounded-2xl p-4 text-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                    <i className="fas fa-chalkboard-user text-xl text-buah"></i>
                  </div>
                  <p className="font-bold text-biru text-xs">
                    Dokumen Pendukung
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#formulir"
                  className="bg-buah text-white font-bold px-8 py-3 rounded-full hover:bg-biru transition text-center"
                >
                  Ajukan Fasilitas
                </a>
                <a
                  href="#pilihan-tema"
                  className="border-2 border-buah text-buah font-bold px-8 py-3 rounded-full hover:bg-buah hover:text-white transition text-center"
                >
                  Lihat Materi
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PENDAFTARAN: PENGAJUAN FASILITAS ===== */}
      <section id="formulir" className="py-6 md:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="inline-block bg-krem text-buah text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
              PENDAFTARAN
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-biru">
              Pengajuan Fasilitas Mandiri Belajar
            </h2>
            <p className="text-gray-600 mt-3 max-w-xl mx-auto">
              Melewatkan pelatihan pendidik cendekia? Ajukan akses materi dan
              pendampingan belajar mandiri di bawah, tim kami akan menghubungi
              Anda melalui WhatsApp.
            </p>
            <div className="w-20 h-1 bg-buah mx-auto rounded-full mt-5"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <PengajuanMandiriBelajar
              wa="628991945123"
              waTampil="0899-1945-123"
            />

            <div className="flex flex-col items-center">
              <div className="w-full max-w-xs rounded-xl overflow-hidden shadow-2xl">
                <img
                  src="/assets/flyer/contohsertifikat-231226.webp"
                  alt="Contoh Sertifikat"
                  className="w-full h-auto"
                />
                <div className="bg-biru text-white text-center font-bold py-2.5">
                  Contoh Sertifikat
                </div>
              </div>
              <div className="w-full max-w-xs text-center pt-3">
                <p className="text-gray-500 text-xs">
                  Sertifikat dikeluarkan oleh PT Cipta Arah Cendekia
                </p>
                <p className="text-gray-500 text-xs mt-0.5">
                  Nomor: AHU-037669.AH.01.30.Tahun 2025
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ALUR PROGRAM ===== */}
      <section className="py-6 md:py-12 bg-krem">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="inline-block bg-white text-buah text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
              ALUR PROGRAM
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-biru">
              Alur Program
            </h2>
            <p className="text-gray-500 mt-3">
              Empat langkah mudah untuk mulai belajar bersama
            </p>
            <div className="w-20 h-1 bg-buah mx-auto rounded-full mt-5"></div>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white rounded-3xl p-6 text-center shadow-md hover:shadow-xl transition">
              <div className="w-16 h-16 bg-buah text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                1
              </div>
              <h3 className="font-bold text-biru text-lg mb-2">Daftar</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Isi formulir pendaftaran, admin konfirmasi lewat WhatsApp.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-6 text-center shadow-md hover:shadow-xl transition">
              <div className="w-16 h-16 bg-buah text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                2
              </div>
              <h3 className="font-bold text-biru text-lg mb-2">
                Gabung Grup Diskusi
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Diskusi dan bimbingan intensif bersama mentor.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-6 text-center shadow-md hover:shadow-xl transition">
              <div className="w-16 h-16 bg-buah text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                3
              </div>
              <h3 className="font-bold text-biru text-lg mb-2">
                Akses Materi &amp; Rekaman
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Materi dan rekaman pelatihan langsung terbuka untuk dipelajari.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-6 text-center shadow-md hover:shadow-xl transition">
              <div className="w-16 h-16 bg-buah text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                4
              </div>
              <h3 className="font-bold text-biru text-lg mb-2">
                Terima Sertifikat
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Sertifikat resmi Pelatihan Pendidik Cendekia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PILIHAN TEMA: AKSES MATERI ===== */}
      <section id="pilihan-tema" className="py-6 md:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="inline-block bg-krem text-buah text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
              PILIHAN TEMA
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-biru">
              Pilihan Tema: Akses Materi
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              Materi yang Telah Berlangsung
            </p>
            <div className="w-20 h-1 bg-buah mx-auto rounded-full mt-5"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl border border-krem shadow-sm hover:shadow-xl transition overflow-hidden flex flex-col">
              <div className="bg-krem p-3">
                <img
                  src="/assets/flyer/pamflet-251126.webp"
                  alt="Flyer Webinar Batch 2"
                  className="w-full h-96 md:h-[28rem] object-contain rounded-xl shadow-2xl"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-block bg-buah text-white text-xs font-bold tracking-wider px-3 py-1 rounded-full">
                    Akses Materi Pelatihan
                  </span>
                  <span className="inline-block border-2 border-buah text-buah text-xs font-bold px-3 py-0.5 rounded-full">
                    25 Nov 2026
                  </span>
                </div>
                <h3 className="font-bold text-biru text-lg mb-6">
                  Pemanfaatan AI Gemini untuk Efisiensi Kerja Guru dan Tendik
                </h3>
                <a
                  href="https://wa.me/628991945123?text=Halo%20Admin%20Pendidik%20Cendekia%2C%20saya%20ingin%20belajar%20mandiri%20topik%20Pemanfaatan%20Ai%20Gemini"
                  target="_blank"
                  className="mt-auto bg-buah text-white font-bold py-3 rounded-full text-center hover:bg-biru transition"
                >
                  Pilih Topik Ini
                </a>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-krem shadow-sm hover:shadow-xl transition overflow-hidden flex flex-col">
              <div className="bg-krem p-3">
                <img
                  src="/assets/flyer/pamflet-091226.webp"
                  alt="Flyer Webinar Batch 3"
                  className="w-full h-96 md:h-[28rem] object-contain rounded-xl shadow-2xl"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-block bg-buah text-white text-xs font-bold tracking-wider px-3 py-1 rounded-full">
                    Akses Materi Pelatihan
                  </span>
                  <span className="inline-block border-2 border-buah text-buah text-xs font-bold px-3 py-0.5 rounded-full">
                    09 Des 2026
                  </span>
                </div>
                <h3 className="font-bold text-biru text-lg mb-6">
                  Bedah Hasil Asesmen: Langkah Praktis Menyusun Peta Kebutuhan Belajar Murid
                </h3>
                <a
                  href="https://wa.me/628991945123?text=Halo%20Admin%20Pendidik%20Cendekia%2C%20saya%20ingin%20daftar%20Webinar%20Langkah%20Praktis%20Memetakan%20Kebutuhan%20Murid."
                  target="_blank"
                  className="mt-auto bg-buah text-white font-bold py-3 rounded-full text-center hover:bg-biru transition"
                >
                  Pilih Topik Ini
                </a>
              </div>
            </div>
            
            <div className="bg-white rounded-3xl border border-krem shadow-sm hover:shadow-xl transition overflow-hidden flex flex-col">
              <div className="bg-krem p-3">
                <img
                  src="/assets/flyer/pamflet-231226.webp"
                  alt="Flyer Webinar Batch 4"
                  className="w-full h-96 md:h-[28rem] object-contain rounded-xl shadow-2xl"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-block bg-buah text-white text-xs font-bold tracking-wider px-3 py-1 rounded-full">
                    Akses Materi Pelatihan
                  </span>
                  <span className="inline-block border-2 border-buah text-buah text-xs font-bold px-3 py-0.5 rounded-full">
                    23 Des 2026
                  </span>
                </div>
                <h3 className="font-bold text-biru text-lg mb-6">
                  Desain Pembelajaran Mendalam : Mewujudkan Peta Kebutuhan Murid ke Rencana Ajar Berbantuan AI
                </h3>
                <a
                  href="https://wa.me/628991945123?text=Halo%20Admin%20Pendidik%20Cendekia%2C%20saya%20ingin%20daftar%20Webinar%20Desain%20Pembelajaran%20Mendalam"
                  target="_blank"
                  className="mt-auto bg-buah text-white font-bold py-3 rounded-full text-center hover:bg-biru transition"
                >
                  Pilih Topik Ini
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===== AJAKAN BERKEMBANG ===== */}
      <section className="py-6 md:py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="inline-block bg-krem text-buah text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Belajar - Bertumbuh - Berdampak
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-biru mb-4">
            Langkah Kecil Hari Ini, Dampak Besar untuk Kelas Anda
          </h2>
          <p className="text-gray-500 mb-8 max-w-2xl mx-auto leading-relaxed">
            Belajar mandiri memberi Anda kebebasan memilih waktu dan topik, tanpa
            kehilangan bimbingan. Mulai dari materi pilihan Anda hari ini, dan
            biarkan kompetensi Anda tumbuh selangkah demi selangkah.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#formulir"
              className="bg-buah text-white px-8 py-4 rounded-full font-bold hover:bg-biru transition text-center"
            >
              Ajukan Fasilitas
            </a>
            <a
              href="https://wa.me/628991945123?text=Halo%20Admin%20Pendidik%20Cendekia%2C%20saya%20ingin%20berkonsultasi%20tentang%20Fasilitas%20Mandiri%20Belajar."
              target="_blank"
              className="border-2 border-buah text-buah px-8 py-4 rounded-full font-bold hover:bg-buah hover:text-white transition text-center"
            >
              Diskusi dengan Admin
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
