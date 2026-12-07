"use client";

import { useMemo, useState } from "react";
import { PROVINSI } from "@/data/wilayah";
import { TEMA_MENDATANG } from "@/data/tema-pelatihan";
import {
  buatPesanWa,
  lacakKonversi,
  validasiIdentitas,
  type TrackingIklanForm,
} from "@/lib/pendaftaran";

type Props = {
  wa: string;
  waTampil: string;
  tracking?: TrackingIklanForm;
};

const kelasInput =
  "w-full rounded-xl border-2 border-buah/50 bg-white px-4 py-3 text-sm text-biru placeholder:text-gray-400 transition focus:border-buah focus:outline-none focus:ring-2 focus:ring-buah/30";
const kelasLabel = "mb-1.5 block text-sm font-bold text-biru";

export default function FormulirPelatihanTerbaru({
  wa,
  waTampil,
  tracking,
}: Props) {
  const [nama, setNama] = useState("");
  const [instansi, setInstansi] = useState("");
  const [provinsi, setProvinsi] = useState("");
  const [waPeserta, setWaPeserta] = useState("");
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [terkirim, setTerkirim] = useState(false);

  const semuaTerpilih = useMemo(
    () =>
      TEMA_MENDATANG.length > 0 && selected.length === TEMA_MENDATANG.length,
    [selected],
  );

  function toggleTema(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function toggleSemua() {
    setSelected(semuaTerpilih ? [] : TEMA_MENDATANG.map((t) => t.id));
  }

  function resetForm() {
    setNama("");
    setInstansi("");
    setProvinsi("");
    setWaPeserta("");
    setEmail("");
    setSelected([]);
    setError("");
    setTerkirim(false);
  }

  function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const identitas = { nama, instansi, provinsi, wa: waPeserta, email };
    const pesanError = validasiIdentitas(identitas);
    if (pesanError) {
      setError(pesanError);
      return;
    }

    const tema = TEMA_MENDATANG.filter((t) => selected.includes(t.id));
    if (tema.length === 0) {
      setError("Silakan pilih minimal satu tema pelatihan.");
      return;
    }

    const pesan = buatPesanWa({
      admin: "Admin Pendidik Cendekia",
      program: "Pelatihan Terbaru",
      jenis: "pendaftaran",
      identitas,
      tema,
    });

    lacakKonversi({
      googleAdsId: tracking?.googleAdsId,
      conversionLabel: tracking?.conversionLabel,
      gaEventName: tracking?.gaEventName ?? "generate_lead",
    });

    window.open(
      `https://wa.me/${wa}?text=${encodeURIComponent(pesan)}`,
      "_blank",
      "noopener,noreferrer",
    );

    setTerkirim(true);
  }

  return (
    <div className="rounded-3xl border border-gray-200 border-t-4 border-t-buah bg-white p-6 shadow-lg md:p-10">
      {terkirim ? (
        <div className="mx-auto max-w-xl py-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
            <i className="fas fa-check text-2xl text-green-600"></i>
          </div>
          <h3 className="mb-2 text-xl font-bold text-green-800">Terima kasih!</h3>
          <p className="text-sm text-gray-600">
            Formulir pendaftaran Anda telah terkirim. Admin akan menghubungi via
            WhatsApp untuk proses selanjutnya.
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="mt-5 inline-block rounded-full border-2 border-buah px-6 py-2.5 text-sm font-bold text-buah transition hover:bg-buah hover:text-white"
          >
            Edit atau Daftarkan Orang Lain
          </button>
        </div>
      ) : (
        <form onSubmit={kirim} noValidate className="grid gap-8 lg:grid-cols-2">
          {/* KOLOM KIRI: IDENTITAS */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-biru">
              <i className="fas fa-user-pen text-buah"></i>Identitas Peserta
            </h3>

            <div className="space-y-4">
              <div>
                <label htmlFor="pt-nama" className={kelasLabel}>
                  Nama Lengkap &amp; Gelar
                </label>
                <input
                  id="pt-nama"
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso, S.Pd."
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className={kelasInput}
                />
              </div>

              <div>
                <label htmlFor="pt-instansi" className={kelasLabel}>
                  Asal Sekolah / Instansi
                </label>
                <input
                  id="pt-instansi"
                  type="text"
                  required
                  placeholder="Nama sekolah/instansi"
                  value={instansi}
                  onChange={(e) => setInstansi(e.target.value)}
                  className={kelasInput}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="pt-provinsi" className={kelasLabel}>
                    Provinsi
                  </label>
                  <select
                    id="pt-provinsi"
                    required
                    value={provinsi}
                    onChange={(e) => setProvinsi(e.target.value)}
                    className={kelasInput}
                  >
                    <option value="" disabled>
                      -- Pilih Provinsi --
                    </option>
                    {PROVINSI.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="pt-wa" className={kelasLabel}>
                    No. WhatsApp
                  </label>
                  <input
                    id="pt-wa"
                    type="tel"
                    required
                    placeholder="62812xxxxxxx"
                    value={waPeserta}
                    onChange={(e) => setWaPeserta(e.target.value)}
                    className={kelasInput}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pt-email" className={kelasLabel}>
                  Email Aktif
                </label>
                <input
                  id="pt-email"
                  type="email"
                  required
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={kelasInput}
                />
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: PILIHAN TEMA */}
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 text-lg font-bold text-biru">
                <i className="fas fa-list-check text-buah"></i>Pilihan Tema
              </h3>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-buah">
                <input
                  type="checkbox"
                  checked={semuaTerpilih}
                  onChange={toggleSemua}
                  className="h-4 w-4 accent-buah"
                />
                Pilih semua
              </label>
            </div>

            <div className="space-y-3">
              {TEMA_MENDATANG.map((t) => {
                const dipilih = selected.includes(t.id);
                return (
                  <label
                    key={t.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3 transition ${
                      dipilih
                        ? "border-biru bg-biru/5"
                        : "border-gray-200 bg-white hover:border-buah/40"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={dipilih}
                      onChange={() => toggleTema(t.id)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-biru"
                    />
                    <span>
                      <span className="block text-sm font-semibold leading-snug text-biru">
                        {t.judul}
                      </span>
                      <span className="mt-1 inline-block rounded bg-biru/10 px-2 py-0.5 text-[11px] font-bold text-biru">
                        {t.tanggal}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 lg:col-span-2">
              {error}
            </div>
          )}

          {/* SUBMIT: di tengah, membentang dua kolom */}
          <div className="flex flex-col items-center gap-2 lg:col-span-2">
            <button
              type="submit"
              className="w-full rounded-full bg-buah px-8 py-3.5 text-base font-bold text-white transition hover:bg-biru sm:w-auto sm:min-w-[280px]"
            >
              Kirim Pendaftaran
            </button>
            <p className="text-center text-xs text-gray-500">
              Setelah dikirim, Anda diarahkan ke WhatsApp admin ({waTampil})
              untuk konfirmasi.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
