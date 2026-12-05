
type Film = {
  id: number;
  name: string;
  image: {
    medium: string;
    original: string;
  } | null;
  summary: string | null;
  genres: string[];
  rating: {
    average: number | null;
  };
  premiered: string | null;
};

export default async function FilmPage() {
  const response = await fetch("https://api.tvmaze.com/shows?page=1", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Gagal mengambil data film.");
  }

  const films: Film[] = await response.json();

  return (
    <main className="min-h-screen bg-[#080d1b] px-8 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
          Explore Collection
        </p>

        <h1 className="mb-3 text-4xl font-bold">
          Jelajahi Film
        </h1>

        <p className="mb-10 text-gray-400">
          Temukan serial dan tontonan menarik untuk menemani waktumu.
        </p>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {films.slice(0, 20).map((film) => (
            <article
              key={film.id}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#111a2e] transition hover:-translate-y-1 hover:border-blue-500"
            >
              {film.image ? (
                <img
                  src={film.image.medium}
                  alt={film.name}
                  className="h-72 w-full object-cover"
                />
              ) : (
                <div className="flex h-72 items-center justify-center bg-slate-800 text-gray-400">
                  Tidak ada poster
                </div>
              )}

              <div className="p-5">
                <h2 className="mb-2 text-lg font-bold">
                  {film.name}
                </h2>

                <p className="mb-3 text-sm text-gray-400">
                  {film.genres.join(" • ") || "Genre tidak tersedia"}
                </p>

                <p className="mb-3 text-sm text-gray-300">
                  Rating: {film.rating.average ?? "Belum tersedia"}
                </p>

                <p className="text-xs text-gray-500">
                  Tayang: {film.premiered ?? "Tidak diketahui"}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
