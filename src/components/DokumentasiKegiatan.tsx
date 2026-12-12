const images = [
  "/assets/Elemen/dokumentasi-1.webp",
  "/assets/Elemen/dokumentasi-2.webp",
  "/assets/Elemen/dokumentasi-3.webp",
  "/assets/Elemen/dokumentasi-4.webp",
  "/assets/Elemen/dokumentasi-5.webp",
  "/assets/Elemen/dokumentasi-7.webp",
  "/assets/Elemen/dokumentasi-8.webp",
];

export default function DokumentasiKegiatan() {
  const items = [...images, ...images];
  return (
    <section className="py-6 md:py-12 bg-[#f8fafc] border-y border-[#e2e8f0] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="inline-block bg-white text-buah text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
            REKAM JEJAK PELAKSANAAN
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-biru">
            Dokumentasi Kegiatan Pelatihan
          </h2>
          <p className="text-gray-500 mt-3">
            Suasana sesi pembelajaran daring bersama narasumber dan peserta guru dari berbagai daerah.
          </p>
          <div className="w-20 h-1 bg-buah mx-auto rounded-full mt-5"></div>
        </div>
      </div>
      <div className="marquee-viewport">
        <div className="marquee-track-doc">
          {items.map((src, i) => (
            <div
              key={i}
              className="shrink-0 w-[280px] bg-white border border-[#e2e8f0] rounded-xl overflow-hidden shadow-sm"
              aria-hidden={i >= images.length ? true : undefined}
            >
              <div className="w-[280px] h-[158px] overflow-hidden bg-[#0f3d6d]">
                <img
                  src={src}
                  alt={i < images.length ? `Dokumentasi kegiatan pelatihan ${i + 1}` : ""}
                  className="w-[280px] h-[158px] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
