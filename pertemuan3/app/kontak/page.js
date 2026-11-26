export default function KontakPage() {
  return (
    <section className="mx-auto max-w-3xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">
          BacaKampus
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">Hubungi Kami</h1>

        <p className="mt-3 leading-7 text-slate-600">
          Punya pertanyaan mengenai koleksi buku atau layanan perpustakaan?
          Silakan hubungi atau kunjungi perpustakaan BacaKampus.
        </p>

        <div className="mt-8 space-y-6">
          <div className="rounded-xl bg-amber-50 p-5">
            <h2 className="text-lg font-semibold text-slate-900">
              Jam Operasional
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              Senin – Jumat: 08.00 – 16.00 WIB
            </p>

            <p className="text-sm text-slate-600">Sabtu: 08.00 – 12.00 WIB</p>

            <p className="text-sm text-slate-600">
              Minggu dan hari libur: Tutup
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-5">
            <h2 className="text-lg font-semibold text-slate-900">
              Kontak Pustakawan
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Untuk informasi mengenai peminjaman, pengembalian, dan
              ketersediaan buku, silakan datang langsung ke ruang baca dan
              menghubungi pustakawan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
