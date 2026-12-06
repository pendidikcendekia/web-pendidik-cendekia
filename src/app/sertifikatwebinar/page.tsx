import type { Metadata } from "next";
import SertifikatWebinar from "@/components/SertifikatWebinar";

export const metadata: Metadata = {
  title: "Program Belajar Mandiri & E-Sertifikat 32 JP",
  description:
    "Akses rekaman materi, modul pelatihan guru 32 JP, dan pengajuan fasilitas e-sertifikat bernomor resmi secara mandiri di Pendidik Cendekia.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function SertifikatWebinarPage() {
  return <SertifikatWebinar wa="628991945123" waTampil="0899-1945-123" />;
}
