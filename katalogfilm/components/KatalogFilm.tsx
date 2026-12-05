
"use client";

import { useEffect, useState } from "react";

type Film = {
  id: number;
  judul: string;
  genre: string;
  tahun: number;
  sinopsis: string;
};

export default function KatalogFilm() {
  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState(true);
  const [judul, setJudul] = useState("");
  const [genre, setGenre] = useState("");
  const [tahun, setTahun] = useState("");
  const [sinopsis, setSinopsis] = useState("");
  const [pesan, setPesan] = useState("");

  async function ambilFilm() {
    try {
      const response = await fetch("/api/films");
      const result = await response.json();
      setFilms(result.data);
    } catch {
      setPesan("Gagal mengambil data film.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    ambilFilm();
  }, []);

  async function tambahFilm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const response = await fetch("/api/films", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        judul,
        genre,
        tahun: Number(tahun),
        sinopsis,
      }),
    });

    const result = await response.json();
    setPesan(result.message);

    if (response.ok) {
      setJudul("");
      setGenre("");
      setTahun("");
      setSinopsis("");
      ambilFilm();
    }
  }

  async function hapusFilm(id: number) {
    if (!confirm("Yakin ingin menghapus film ini?")) return;

    const response = await fetch(`/api/films/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();
    setPesan(result.message);
    ambilFilm();
  }

  async function ubahFilm(film: Film) {
    const judulBaru = prompt("Masukkan judul baru:", film.judul);
    if (judulBaru === null || !judulBaru.trim()) return;

    const response = await fetch(`/api/films/${film.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ judul: judulBaru }),
    });

    const result = await response.json();
    setPesan(result.message);
    ambilFilm();
  }

  return (
    <main className="min-h-screen bg-[#080d1b] px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-4xl font-bold">Kelola Koleksi Film</h1>
        <p className="mb-8 text-gray-400">
          Tambahkan, ubah, dan hapus film favoritmu.
        </p>

        <form
          onSubmit={tambahFilm}
          className="mb-10 grid gap-4 rounded-xl border border-white/10 bg-[#111a2e] p-6 md:grid-cols-2"
        >
          <input
            className="rounded-lg bg-slate-800 p-3 outline-none"
            placeholder="Judul film"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            required
          />

          <input
            className="rounded-lg bg-slate-800 p-3 outline-none"
            placeholder="Genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            required
          />

          <input
            className="rounded-lg bg-slate-800 p-3 outline-none"
            type="number"
            placeholder="Tahun rilis"
            value={tahun}
            onChange={(e) => setTahun(e.target.value)}
            required
          />

          <input
            className="rounded-lg bg-slate-800 p-3 outline-none"
            placeholder="Sinopsis"
            value={sinopsis}
            onChange={(e) => setSinopsis(e.target.value)}
            required
          />

          <button className="rounded-lg bg-blue-600 p-3 font-semibold hover:bg-blue-500 md:col-span-2">
            + Tambahkan Film
          </button>
        </form>

        {pesan && (
          <p className="mb-5 rounded-lg bg-blue-900/30 p-4 text-blue-300">
            {pesan}
          </p>
        )}

        {loading ? (
          <p className="text-gray-400">Memuat data film...</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {films.map((film) => (
              <article
                key={film.id}
                className="rounded-xl border border-white/10 bg-[#111a2e] p-6"
              >
                <h2 className="mb-2 text-xl font-bold">{film.judul}</h2>
                <p className="text-sm text-blue-400">{film.genre}</p>
                <p className="mt-2 text-sm text-gray-400">
                  Tahun: {film.tahun}
                </p>
                <p className="mt-3 text-sm text-gray-300">
                  {film.sinopsis}
                </p>

                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => ubahFilm(film)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm hover:bg-blue-500"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => hapusFilm(film.id)}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm hover:bg-red-500"
                  >
                    Hapus
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
