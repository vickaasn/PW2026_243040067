
export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d1b] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-6">
        <h1 className="text-2xl font-bold tracking-wide">
          CINEMA<span className="text-blue-400">BOX</span>
        </h1>

        <div className="flex gap-6 text-sm text-gray-300">
          <a href="/" className="text-blue-400">Beranda</a>
          <a href="/film" className="hover:text-blue-400">Jelajahi Film</a>
          <a href="/koleksi" className="hover:text-blue-400">Koleksi</a>
        </div>
      </nav>

      <section className="mx-auto flex min-h-[75vh] max-w-6xl flex-col justify-center px-8">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
          Your Movie Discovery Platform
        </p>

        <h2 className="max-w-3xl text-5xl font-extrabold leading-tight md:text-7xl">
          Temukan Film
          <span className="block text-blue-400">Favoritmu.</span>
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
          Jelajahi berbagai film menarik, temukan cerita baru,
          dan buat koleksi film favoritmu dalam satu tempat.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="/film"
            className="rounded-lg bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500"
          >
            Jelajahi Film →
          </a>

          <a
            href="/koleksi"
            className="rounded-lg border border-white/20 px-7 py-4 font-semibold transition hover:bg-white/10"
          >
            Kelola Koleksi
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-8 py-6 text-center text-sm text-gray-500">
        © 2026 CinemaBox. Movie Discovery Platform.
      </footer>
    </main>
  );
}
