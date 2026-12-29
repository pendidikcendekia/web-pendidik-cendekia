export type StatusTema = "mendatang" | "lalu";

export type TemaPelatihan = {
  id: string;
  judul: string;
  tanggal: string;
  tanggalISO: string;
  status: StatusTema;
};

// Sumber tema untuk form /program/pelatihan-terbaru (mendatang)
// dan /program/mandiri-belajar (lalu). Ubah `status` saat tanggal terlewati.
export const TEMA_PELATIHAN: TemaPelatihan[] = [
  {
    id: "canva-nov",
    judul: "Eksplorasi dan Pemanfaatan Canva AI",
    tanggal: "11 November 2026",
    tanggalISO: "2026-11-11",
    status: "lalu",
  },
  {
    id: "gemini-nov",
    judul: "Pemanfaatan AI Gemini untuk Efisiensi Kerja Guru dan Tendik",
    tanggal: "25 November 2026",
    tanggalISO: "2026-11-25",
    status: "lalu",
  },
  {
    id: "asesmen-des",
    judul:
      "Bedah Hasil Asesmen: Langkah Praktis Menyusun Peta Kebutuhan Belajar Murid",
    tanggal: "09 Desember 2026",
    tanggalISO: "2026-12-09",
    status: "mendatang",
  },
  {
    id: "mendalam-des",
    judul:
      "Desain Pembelajaran Mendalam: Mewujudkan Peta Kebutuhan Murid ke Rencana Ajar Berbantuan AI",
    tanggal: "23 Desember 2026",
    tanggalISO: "2026-12-23",
    status: "lalu",
  },
  {
    id: "positif-jan27",
    judul:
      "Menyambut Semester Genap : Membangun Budaya Kelas Humanis & Positif yang Berkelanjutan",
    tanggal: "06 Januari 2027",
    tanggalISO: "2027-01-06",
    status: "mendatang",
  },
  {
    id: "diagnostik-jan27",
    judul:
      "Merancang Asesmen Diagnostik Berbentuk Kuis Interaktif dengan AI (Siap Tayang di IFP)",
    tanggal: "20 Januari 2027",
    tanggalISO: "2027-01-20",
    status: "mendatang",
  },
];

export const TEMA_MENDATANG: TemaPelatihan[] = TEMA_PELATIHAN.filter(
  (t) => t.status === "mendatang",
);

export const TEMA_LALU: TemaPelatihan[] = TEMA_PELATIHAN.filter(
  (t) => t.status === "lalu",
);
