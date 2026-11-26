import FilterBuku from "@/components/FilterBuku";

export default function KatalogBukuPage() {
  return (
    <div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">
          Koleksi Perpustakaan
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">Katalog Buku</h1>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Temukan buku favoritmu dengan memilih kategori koleksi yang tersedia
          di BacaKampus.
        </p>
      </div>

      <FilterBuku />
    </div>
  );
}
