const images = [
  "/assets/Elemen/dokumentasi-1.webp",
  "/assets/Elemen/dokumentasi-2.webp",
  "/assets/Elemen/dokumentasi-3.webp",
  "/assets/Elemen/dokumentasi-4.webp",
  "/assets/Elemen/dokumentasi-5.webp",
  "/assets/Elemen/dokumentasi-6.webp",
];

export default function DokumentasiKegiatan() {
  const items = [...images, ...images];
  return (
    <section className="py-10 bg-[#f8fafc] border-y border-[#e2e8f0] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5">
        <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.7px] text-buah mb-1">
          Rekam Jejak Pelaksanaan
        </span>
        <h2 className="text-[20px] md:text-2xl font-extrabold text-biru">
          Dokumentasi Kegiatan Pelatihan
        </h2>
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
