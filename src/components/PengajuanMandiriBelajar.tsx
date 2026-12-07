"use client";

import { useMemo, useState } from "react";
import { PROVINSI } from "@/data/wilayah";
import { TEMA_LALU } from "@/data/tema-pelatihan";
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
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-biru placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-buah";
const kelasLabel = "mb-1.5 block text-sm font-bold text-biru";

export default function PengajuanMandiriBelajar({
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
  const [temaOpen, setTemaOpen] = useState(false);
  const [error, setError] = useState("");
  const [terkirim, setTerkirim] = useState(false);

  const semuaTerpilih = useMemo(
    () => TEMA_LALU.length > 0 && selected.length === TEMA_LALU.length,
    [selected],
  );

  function toggleTema(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function toggleSemua() {
    setSelected(semuaTerpilih ? [] : TEMA_LALU.map((t) => t.id));
  }

  function resetForm() {
    setNama("");
    setInstansi("");
    setProvinsi("");
    setWaPeserta("");
    setEmail("");
    setSelected([]);
    setTemaOpen(false);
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

    const tema = TEMA_LALU.filter((t) => selected.includes(t.id));
    if (tema.length === 0) {
      setError("Silakan pilih minimal satu tema pelatihan.");
      return;
    }

    const pesan = buatPesanWa({
      admin: "Admin Pendidik Cendekia",
      program: "Fasilitas Belajar Mandiri",
      jenis: "pengajuan",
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
    <div className="bg-krem rounded-3xl border border-buah/20 p-6 md:p-8">
      <div className="bg-biru text-white rounded-2xl px-5 py-4 mb-6 shadow-lg shadow-biru/40 border-b-4 border-biru/60">
        <h2 className="text-xl md:text-2xl font-bold">
          <i className="fas fa-pen-to-square mr-2"></i>Pengajuan Fasilitas
          Mandiri Belajar
        </h2>
        <p className="text-white/80 text-sm mt-1">
          Isi data di bawah, lalu ajukan fasilitas untuk pelatihan yang telah
          berlalu. Data otomatis terkirim ke WhatsApp admin.
        </p>
      </div>

      {terkirim ? (
        <div className="mx-auto max-w-xl py-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
            <i className="fas fa-check text-2xl text-green-600"></i>
          </div>
          <h3 className="mb-2 text-xl font-bold text-green-800">Terima kasih!</h3>
          <p className="text-sm text-gray-600">
            Formulir pengajuan Anda telah terkirim. Admin akan menghubungi via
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
        <form onSubmit={kirim} noValidate>
        <div className="space-y-4">
          <div>
            <label htmlFor="mb-nama" className={kelasLabel}>
              Nama Lengkap &amp; Gelar
            </label>
            <input
              id="mb-nama"
              type="text"
              required
              placeholder="Contoh: Budi Santoso, S.Pd."
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className={kelasInput}
            />
          </div>

          <div>
            <label htmlFor="mb-instansi" className={kelasLabel}>
              Asal Sekolah / Instansi
            </label>
            <input
              id="mb-instansi"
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
              <label htmlFor="mb-provinsi" className={kelasLabel}>
                Provinsi
              </label>
              <select
                id="mb-provinsi"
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
              <label htmlFor="mb-wa" className={kelasLabel}>
                No. WhatsApp
              </label>
              <input
                id="mb-wa"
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
            <label htmlFor="mb-email" className={kelasLabel}>
              Email Aktif
            </label>
            <input
              id="mb-email"
              type="email"
              required
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={kelasInput}
            />
          </div>

          <div>
            <button
              type="button"
              onClick={() => setTemaOpen((o) => !o)}
              aria-expanded={temaOpen}
              aria-controls="mb-tema-list"
              className="flex w-full items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 text-left text-sm font-bold text-biru transition hover:border-buah"
            >
              <span>
                Pilih Tema Pelatihan (bisa lebih dari satu)
                {selected.length > 0 && (
                  <span className="ml-1 text-buah">
                    — {selected.length} dipilih
                  </span>
                )}
              </span>
              <i
                className={`fas fa-chevron-down text-buah transition-transform ${
                  temaOpen ? "rotate-180" : ""
                }`}
              ></i>
            </button>

            {temaOpen && (
              <div
                id="mb-tema-list"
                className="mt-2 rounded-xl border border-gray-200 bg-white p-3"
              >
                {TEMA_LALU.length === 0 ? (
                  <p className="px-1 py-2 text-sm text-gray-500">
                    Belum ada pelatihan yang telah berlalu.
                  </p>
                ) : (
                  <>
                    <label className="mb-2 flex cursor-pointer items-center gap-2 border-b border-gray-100 pb-2 text-xs font-bold text-buah">
                      <input
                        type="checkbox"
                        checked={semuaTerpilih}
                        onChange={toggleSemua}
                        className="h-4 w-4 accent-buah"
                      />
                      Pilih semua
                    </label>

                    <div className="max-h-72 space-y-2 overflow-y-auto">
                      {TEMA_LALU.map((t) => {
                        const dipilih = selected.includes(t.id);
                        return (
                          <label
                            key={t.id}
                            className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition ${
                              dipilih
                                ? "border-biru bg-biru/5"
                                : "border-gray-100 hover:border-buah/40"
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
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="mt-5 w-full rounded-full bg-buah py-3 font-bold text-white transition hover:bg-biru"
        >
          Kirim Pengajuan
        </button>

        <p className="mt-3 text-center text-xs text-gray-500">
          Setelah dikirim, Anda diarahkan ke WhatsApp admin ({waTampil}) untuk
          konfirmasi.
        </p>
      </form>
      )}
    </div>
  );
}
