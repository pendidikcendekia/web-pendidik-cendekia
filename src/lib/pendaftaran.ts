import type { TemaPelatihan } from "@/data/tema-pelatihan";

export type IdentitasPeserta = {
  nama: string;
  instansi: string;
  provinsi: string;
  wa: string;
  email: string;
};

export type TrackingIklanForm = {
  googleAdsId?: string;
  conversionLabel?: string;
  gaEventName?: string;
};

export function validasiIdentitas(data: IdentitasPeserta): string | null {
  if (!data.nama.trim()) return "Nama lengkap & gelar wajib diisi.";
  if (!data.instansi.trim()) return "Asal sekolah/instansi wajib diisi.";
  if (!data.provinsi) return "Provinsi wajib dipilih.";
  if (!data.wa.trim()) return "Nomor WhatsApp wajib diisi.";
  if (!data.email.trim()) return "Alamat email wajib diisi.";
  return null;
}

export function buatPesanWa(opts: {
  admin: string;
  program: string;
  jenis: "pendaftaran" | "pengajuan";
  identitas: IdentitasPeserta;
  tema: TemaPelatihan[];
}): string {
  const { admin, program, jenis, identitas, tema } = opts;

  const daftarTema = tema
    .map((t, i) => `${i + 1}. ${t.judul} (${t.tanggal})`)
    .join("\n");

  return [
    `Halo ${admin}, saya ingin ${jenis} ${program} dengan data berikut:`,
    "",
    "*DATA PESERTA*",
    `Nama: ${identitas.nama}`,
    `Instansi: ${identitas.instansi}`,
    `Provinsi: ${identitas.provinsi}`,
    `No. WhatsApp: ${identitas.wa}`,
    `Email: ${identitas.email}`,
    "",
    `*TEMA PELATIHAN (${tema.length})*`,
    daftarTema,
    "",
    "Mohon informasi langkah selanjutnya. Terima kasih.",
  ].join("\n");
}

export function lacakKonversi(opts: TrackingIklanForm & { value?: number }): void {
  if (typeof window === "undefined") return;

  const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  if (!gtag) return;

  if (opts.gaEventName) {
    gtag("event", opts.gaEventName);
  }

  if (opts.googleAdsId && opts.conversionLabel) {
    const payload: Record<string, unknown> = {
      send_to: `${opts.googleAdsId}/${opts.conversionLabel}`,
    };
    if (opts.value !== undefined) {
      payload.value = opts.value;
      payload.currency = "IDR";
    }
    gtag("event", "conversion", payload);
  }
}
