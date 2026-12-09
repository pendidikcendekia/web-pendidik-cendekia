import type { Metadata } from "next";
import GoogleTagIklan from "@/components/GoogleTagIklan";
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

const tracking = {
  googleTagId: "G-R48XP79CRQ",
  googleAdsId: "AW-18548000764",
  conversionLabel: "6MRcCKPJp8cdEPyPsIxF",
};

export default function SertifikatWebinarPage() {
  return (
    <>
      <GoogleTagIklan tracking={tracking} />
      <SertifikatWebinar
        wa="628991945123"
        waTampil="0899-1945-123"
        tracking={{
          googleAdsId: tracking.googleAdsId,
          conversionLabel: tracking.conversionLabel,
        }}
      />
    </>
  );
}
