import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="grid items-center gap-12 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#a4775b]">
            A little space for your thoughts
          </p>

          <h1 className="text-5xl font-serif leading-tight text-[#604b3e] md:text-6xl">
            Your story,
            <br />
            your little
            <br />
            <span className="italic text-[#a4775b]">sanctuary.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#827267]">
            Setiap hari memiliki cerita. Tuliskan pikiran, simpan kenangan, dan
            abadikan perjalanan hidupmu bersama DearDiary.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/journal"
              className="rounded-full bg-[#80634f] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#604b3e]"
            >
              Explore My Journal →
            </Link>

            <Link
              href="/tentang"
              className="rounded-full border border-[#cbb9a8] px-7 py-3 text-sm font-medium text-[#80634f] transition hover:bg-[#f0e8df]"
            >
              About DearDiary
            </Link>
          </div>
        </div>

        {/* Decorative Journal Card */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#ead8c8] opacity-60 blur-2xl" />

          <div className="relative rotate-2 rounded-2xl border border-[#e7d9cb] bg-[#fffdf9] p-8 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#eee4da] pb-5">
              <span className="text-sm font-semibold tracking-wide text-[#80634f]">
                DEAR DIARY
              </span>
              <span className="text-xl">✒️</span>
            </div>

            <p className="mt-8 text-xs uppercase tracking-[0.2em] text-[#ad9581]">
              A page from my life
            </p>

            <h2 className="mt-4 font-serif text-3xl italic text-[#604b3e]">
              Today is a new beginning.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#89796d]">
              Sometimes, the smallest moments become the most beautiful
              memories. Take a breath, enjoy the little things, and keep writing
              your story.
            </p>

            <div className="mt-10 flex items-center justify-between border-t border-[#eee4da] pt-5">
              <span className="text-xs text-[#ad9581]">
                A moment to remember
              </span>
              <span className="text-xl">♡</span>
            </div>
          </div>

          <div className="absolute -bottom-8 -left-6 -z-10 h-full w-full rounded-2xl border border-[#d8c4b1] bg-[#efe5da]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="border-y border-[#e9ded2] py-12 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-[#a4775b]">
          Why DearDiary?
        </p>

        <h2 className="mt-4 font-serif text-3xl text-[#604b3e]">
          Your thoughts deserve a place.
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#827267]">
          DearDiary adalah ruang pribadi untuk mengekspresikan diri, mencatat
          perjalanan, dan menyimpan cerita yang ingin selalu kamu ingat.
        </p>
      </section>

      {/* Features Section */}
      <section className="pb-10">
        <div className="mb-9 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-[#a4775b]">
            Discover
          </p>
          <h2 className="mt-3 font-serif text-3xl text-[#604b3e]">
            A space for every story
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[#eadfd3] bg-white/70 p-7">
            <span className="text-3xl">📖</span>
            <h3 className="mt-5 font-serif text-xl text-[#604b3e]">
              Daily Journal
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#827267]">
              Catat pengalaman dan cerita kecil dari setiap harimu.
            </p>
          </div>

          <div className="rounded-2xl border border-[#eadfd3] bg-white/70 p-7">
            <span className="text-3xl">🖋️</span>
            <h3 className="mt-5 font-serif text-xl text-[#604b3e]">
              Express Yourself
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#827267]">
              Tuangkan ide, perasaan, dan pemikiranmu melalui tulisan.
            </p>
          </div>

          <div className="rounded-2xl border border-[#eadfd3] bg-white/70 p-7">
            <span className="text-3xl">♡</span>
            <h3 className="mt-5 font-serif text-xl text-[#604b3e]">
              Keep Memories
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#827267]">
              Simpan cerita berharga agar bisa dibaca kembali suatu hari nanti.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
