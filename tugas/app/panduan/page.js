import Link from "next/link";

const langkahPanduan = [
  {
    nomor: "01",
    judul: "Open Your Journal",
    deskripsi:
      "Mulai perjalananmu dengan membuka My Journal dan melihat kumpulan cerita yang telah tersedia.",
    ikon: "📖",
  },
  {
    nomor: "02",
    judul: "Read Your Stories",
    deskripsi:
      "Pilih salah satu catatan untuk membaca kembali cerita, pengalaman, dan kenangan yang tersimpan.",
    ikon: "✒️",
  },
  {
    nomor: "03",
    judul: "Write a New Memory",
    deskripsi:
      "Tuliskan judul, pilih suasana hatimu, dan ceritakan pengalaman yang ingin kamu abadikan.",
    ikon: "📝",
  },
  {
    nomor: "04",
    judul: "Keep Your Memories",
    deskripsi:
      "Simpan ceritamu dan kunjungi kembali kapan pun kamu ingin mengenang momen tersebut.",
    ikon: "♡",
  },
];

export default function PanduanPage() {
  return (
    <div className="py-12 md:py-20">
      {/* HERO */}
      <section className="mx-auto mb-20 max-w-3xl text-center">
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-[#A17B55]">
          A little guide to your memories
        </p>

        <h1 className="font-serif text-5xl leading-tight text-[#E9D8C3] md:text-7xl">
          Your journey,
          <br />
          <span className="italic text-[#B18B63]">one story at a time.</span>
        </h1>

        <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-[#C1A78C]">
          Getting started with DearDiary is simple. Follow these little steps
          and begin creating a collection of memories worth keeping.
        </p>
      </section>

      {/* STEPS */}
      <section className="mx-auto max-w-4xl">
        <div className="mb-10 flex items-center gap-4">
          <span className="h-px flex-1 bg-[#A17B55]/30" />
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#A17B55]">
            The four simple steps
          </p>
          <span className="h-px flex-1 bg-[#A17B55]/30" />
        </div>

        <div className="space-y-5">
          {langkahPanduan.map((langkah) => (
            <article
              key={langkah.nomor}
              className="group grid gap-5 border border-[#A17B55]/25 bg-[#302016] p-7 transition duration-300 hover:border-[#A17B55] hover:bg-[#493322] md:grid-cols-[90px_1fr] md:items-center md:p-9"
            >
              <div className="flex items-center gap-5 md:flex-col md:items-start">
                <span className="font-serif text-4xl text-[#A17B55]">
                  {langkah.nomor}
                </span>

                <span className="text-2xl md:hidden">{langkah.ikon}</span>
              </div>

              <div>
                <div className="mb-3 hidden text-2xl md:block">
                  {langkah.ikon}
                </div>

                <h2 className="font-serif text-2xl text-[#E9D8C3] transition group-hover:text-[#D0AE85]">
                  {langkah.judul}
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#C1A78C]">
                  {langkah.deskripsi}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CLOSING */}
      <section className="mx-auto mt-24 max-w-3xl border-y border-[#A17B55]/30 py-14 text-center">
        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#A17B55]">
          Ready to begin?
        </p>

        <h2 className="font-serif text-3xl italic text-[#E9D8C3] md:text-4xl">
          Your next story starts here.
        </h2>

        <p className="mt-5 text-sm text-[#C1A78C]">
          Take a moment and write something meaningful.
        </p>

        <Link
          href="/journal"
          className="mt-8 inline-block border border-[#A17B55] bg-[#A17B55] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#21150F] transition hover:bg-[#C1A78C]"
        >
          Start Writing →
        </Link>
      </section>
    </div>
  );
}
