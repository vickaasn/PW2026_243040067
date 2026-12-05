
import { notFound } from 'next/navigation';

export default async function DetailResep({ params }) {
  const { id } = await params;

  const res = await fetch(
    `https://dummyjson.com/recipes/${id}`,
    {
      cache: 'no-store',
    }
  );

  if (!res.ok) {
    notFound();
  }

  const resep = await res.json();

  return (
    <div className="space-y-6">
      <div>
        <a
          href="/inspirasi"
          className="text-sm font-semibold text-stone-600 hover:text-stone-900"
        >
          ← Kembali ke Inspirasi Resep
        </a>

        <h1 className="mt-4 text-2xl font-bold text-stone-900">
          {resep.name}
        </h1>

        <p className="mt-2 text-sm text-stone-600">
          {resep.cuisine} • {resep.difficulty}
        </p>
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-bold text-stone-900">
          Daftar Bahan (Ingredients)
        </h2>

        <ul className="list-disc space-y-2 pl-5 text-sm text-stone-700">
          {resep.ingredients.map((bahan, index) => (
            <li key={index}>{bahan}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
