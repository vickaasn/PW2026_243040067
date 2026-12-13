
import { connection } from "next/server";

import {
  createObat,
  deleteObat,
  getObats,
  updateObat,
} from "./actions";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ cari?: string }>;
}) {
  await connection();

  const params = await searchParams;
  const keyword = params.cari || "";
  const obats = await getObats(keyword);

  type ObatItem = (typeof obats)[number];

  const totalStok = obats.reduce(
    (total: number, obat: ObatItem) => total + obat.stok,
    0
  );

  const totalNilai = obats.reduce(
    (total: number, obat: ObatItem) =>
      total + obat.stok * Number(obat.harga),
    0
  );

  return (
    <main className="min-h-screen bg-[#c0e0ff] text-[#000f22]">
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-12">

        {/* HEADER */}
        <header className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#3f6593]">
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              Pharmacy Management System
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">
              Pengelolaan <span className="text-[#3f6593]">Obat.</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#3f6593] md:text-base">
              Kelola data obat, pantau ketersediaan stok, dan
              atur informasi persediaan dengan mudah.
            </p>
          </div>

          <div className="rounded-2xl bg-[#000f22] px-6 py-4 text-white shadow-xl">
            <p className="text-xs font-medium text-[#80aad3]">
              SISTEM INFORMASI
            </p>
            <p className="mt-1 text-lg font-bold">PharmaCare</p>
            <p className="text-xs text-[#80aad3]">
              Inventory Dashboard
            </p>
          </div>
        </header>

        {/* STATISTICS */}
        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#5b86b6]">
              Total Jenis Obat
            </p>
            <p className="mt-3 text-4xl font-extrabold text-[#000f22]">
              {obats.length}
            </p>
            <p className="mt-2 text-xs text-[#80aad3]">
              Data obat ditemukan
            </p>
          </div>

          <div className="rounded-3xl bg-[#1b3554] p-6 text-white shadow-sm">
            <p className="text-sm font-medium text-[#c0e0ff]">
              Total Stok Obat
            </p>
            <p className="mt-3 text-4xl font-extrabold">
              {totalStok.toLocaleString("id-ID")}
            </p>
            <p className="mt-2 text-xs text-[#80aad3]">
              Seluruh persediaan obat
            </p>
          </div>

          <div className="rounded-3xl bg-[#3f6593] p-6 text-white shadow-sm sm:col-span-2 lg:col-span-1">
            <p className="text-sm font-medium text-[#c0e0ff]">
              Estimasi Nilai Stok
            </p>
            <p className="mt-3 text-2xl font-extrabold">
              Rp{totalNilai.toLocaleString("id-ID")}
            </p>
            <p className="mt-2 text-xs text-[#c0e0ff]">
              Berdasarkan harga dan jumlah stok
            </p>
          </div>
        </section>

        {/* FORM TAMBAH OBAT */}
        <section className="mb-8 rounded-3xl bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#5b86b6]">
              Tambahkan Data
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Tambah Obat Baru
            </h2>
            <p className="mt-1 text-sm text-[#80aad3]">
              Masukkan informasi obat yang ingin ditambahkan.
            </p>
          </div>

          <form action={createObat} className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Nama Obat
              </label>
              <input
                name="namaObat"
                placeholder="Contoh: Paracetamol"
                required
                className="w-full rounded-xl border border-[#c0e0ff] bg-[#f5faff] px-4 py-3 text-sm outline-none transition focus:border-[#3f6593] focus:ring-2 focus:ring-[#c0e0ff]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Kategori Obat
              </label>
              <input
                name="kategori"
                placeholder="Contoh: Analgesik"
                required
                className="w-full rounded-xl border border-[#c0e0ff] bg-[#f5faff] px-4 py-3 text-sm outline-none transition focus:border-[#3f6593] focus:ring-2 focus:ring-[#c0e0ff]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Jumlah Stok
              </label>
              <input
                name="stok"
                type="number"
                min="0"
                placeholder="Masukkan jumlah stok"
                required
                className="w-full rounded-xl border border-[#c0e0ff] bg-[#f5faff] px-4 py-3 text-sm outline-none transition focus:border-[#3f6593] focus:ring-2 focus:ring-[#c0e0ff]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Harga Obat (Rp)
              </label>
              <input
                name="harga"
                type="number"
                min="0"
                step="0.01"
                placeholder="Contoh: 15000"
                required
                className="w-full rounded-xl border border-[#c0e0ff] bg-[#f5faff] px-4 py-3 text-sm outline-none transition focus:border-[#3f6593] focus:ring-2 focus:ring-[#c0e0ff]"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full rounded-xl bg-[#1b3554] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#3f6593] md:w-auto"
              >
                + Tambahkan Obat
              </button>
            </div>
          </form>
        </section>

        {/* DAFTAR OBAT */}
        <section className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#5b86b6]">
                Inventaris
              </p>
              <h2 className="mt-2 text-2xl font-bold">
                Daftar Obat
              </h2>
              <p className="mt-1 text-sm text-[#80aad3]">
                Kelola dan perbarui informasi persediaan obat.
              </p>
            </div>

            <span className="w-fit rounded-full bg-[#c0e0ff] px-4 py-2 text-sm font-bold text-[#1b3554]">
              {obats.length} Data Obat
            </span>
          </div>

          {/* SEARCH */}
          <form method="GET" className="mb-6 flex flex-col gap-3 sm:flex-row">
            <input
              name="cari"
              defaultValue={keyword}
              placeholder="Cari nama obat..."
              className="min-w-0 flex-1 rounded-xl border border-[#c0e0ff] bg-[#f5faff] px-4 py-3 text-sm outline-none focus:border-[#3f6593]"
            />

            <button
              type="submit"
              className="rounded-xl bg-[#3f6593] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1b3554]"
            >
              Cari Obat
            </button>

            <a
              href="/"
              className="rounded-xl border border-[#c0e0ff] px-6 py-3 text-center text-sm font-bold text-[#3f6593] transition hover:bg-[#f5faff]"
            >
              Reset
            </a>
          </form>

          {/* DATA */}
          {obats.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-[#c0e0ff] bg-[#f5faff] px-5 py-14 text-center">
              <div className="mb-3 text-4xl">💊</div>
              <h3 className="font-bold text-[#1b3554]">
                Belum Ada Data Obat
              </h3>
              <p className="mt-2 text-sm text-[#80aad3]">
                Tambahkan data obat atau ubah kata kunci pencarian.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {obats.map((obat: ObatItem) => (
                <div
                  key={obat.id}
                  className="rounded-2xl border border-[#c0e0ff] p-5 transition hover:border-[#80aad3] hover:shadow-md md:p-6"
                >
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="rounded-full bg-[#eaf5ff] px-3 py-1 text-xs font-bold text-[#3f6593]">
                        {obat.kategori}
                      </span>
                      <h3 className="mt-3 text-lg font-bold text-[#000f22]">
                        {obat.namaObat}
                      </h3>
                      <p className="mt-1 text-xs text-[#80aad3]">
                        ID Obat: #{obat.id}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-[#80aad3]">Harga Obat</p>
                      <p className="mt-1 font-extrabold text-[#1b3554]">
                        Rp{Number(obat.harga).toLocaleString("id-ID")}
                      </p>
                      <p className="mt-1 text-xs text-[#5b86b6]">
                        Stok: {obat.stok}
                      </p>
                    </div>
                  </div>

                  {/* UPDATE */}
                  <form action={updateObat} className="grid gap-3 md:grid-cols-2">
                    <input type="hidden" name="id" value={obat.id} />

                    <input
                      name="namaObat"
                      defaultValue={obat.namaObat}
                      required
                      placeholder="Nama obat"
                      className="min-w-0 rounded-xl border border-[#c0e0ff] bg-[#f5faff] px-3 py-2.5 text-sm outline-none focus:border-[#3f6593]"
                    />

                    <input
                      name="kategori"
                      defaultValue={obat.kategori}
                      required
                      placeholder="Kategori"
                      className="min-w-0 rounded-xl border border-[#c0e0ff] bg-[#f5faff] px-3 py-2.5 text-sm outline-none focus:border-[#3f6593]"
                    />

                    <input
                      name="stok"
                      type="number"
                      min="0"
                      defaultValue={obat.stok}
                      required
                      placeholder="Stok"
                      className="min-w-0 rounded-xl border border-[#c0e0ff] bg-[#f5faff] px-3 py-2.5 text-sm outline-none focus:border-[#3f6593]"
                    />

                    <input
                      name="harga"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue={Number(obat.harga)}
                      required
                      placeholder="Harga"
                      className="min-w-0 rounded-xl border border-[#c0e0ff] bg-[#f5faff] px-3 py-2.5 text-sm outline-none focus:border-[#3f6593]"
                    />

                    <div className="flex flex-wrap gap-3 md:col-span-2">
                      <button
                        type="submit"
                        className="rounded-xl bg-[#1b3554] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#3f6593]"
                      >
                        Simpan Perubahan
                      </button>
                    </div>
                  </form>

                  {/* DELETE */}
                  <div className="mt-3 border-t border-[#eaf5ff] pt-3">
                    <form action={deleteObat}>
                      <input type="hidden" name="id" value={obat.id} />
                      <button
                        type="submit"
                        className="text-sm font-semibold text-red-600 transition hover:text-red-800"
                      >
                        Hapus Obat
                      </button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* FOOTER */}
        <footer className="mt-8 text-center text-xs text-[#3f6593]">
          PharmaCare · Sistem Informasi Pengelolaan Obat
        </footer>
      </div>
    </main>
  );
}
