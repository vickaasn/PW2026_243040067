import Link from "next/link";

export default function TentangPage() {
  return (
    <div className="py-12 md:py-20">
      {/* HERO */}
      <section className="mx-auto max-w-4xl text-center">
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-[#A17B55]">
          The story behind DearDiary
        </p>

        <h1 className="font-serif text-5xl leading-tight text-[#E9D8C3] md:text-7xl">
          A place where
          <br />
          <span className="italic text-[#B18B63]">stories live forever.</span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-[#C1A78C] md:text-base">
          DearDiary is a personal digital journal created for those who believe
          that even the smallest moments deserve to be remembered.
        </p>
      </section>

      {/* DECORATIVE QUOTE */}
      <section className="my-20 border-y border-[#A17B55]/30 py-14 text-center">
        <span className="font-serif text-5xl text-[#A17B55]">“</span>

        <h2 className="mx-auto max-w-3xl font-serif text-2xl italic leading-relaxed text-[#E9D8C3] md:text-4xl">
          Sometimes, writing is the most beautiful way to understand what the
          heart remembers.
        </h2>

        <p className="mt-7 text-[10px] uppercase tracking-[0.3em] text-[#A17B55]">
          The philosophy of DearDiary
        </p>
      </section>

      {/* OUR STORY */}
      <section className="grid items-center gap-12 md:grid-cols-2">
        <div className="border border-[#A17B55]/30 bg-[#302016] p-8 md:p-12">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#A17B55]">
            Our Story
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#E9D8C3]">
            More than just
            <span className="italic text-[#B18B63]"> a diary.</span>
          </h2>

          <div className="my-7 h-px w-16 bg-[#A17B55]" />

          <p className="text-sm leading-8 text-[#C1A78C]">
            Every day brings something worth remembering. A meaningful
            conversation, a quiet afternoon, a personal achievement, or even a
            difficult moment.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#C1A78C]">
            DearDiary provides a simple digital space where people can express
            their thoughts, record experiences, and keep their personal stories
            in one place.
          </p>
        </div>

        <div className="relative px-5 py-8">
          <div className="absolute inset-0 rotate-3 border border-[#A17B55]/30 bg-[#493322]/40" />

          <div className="relative border border-[#A17B55]/30 bg-[#E9D8C3] p-9 md:p-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#8D745D]">
              A little reminder
            </p>

            <h3 className="mt-10 font-serif text-4xl italic leading-snug text-[#372517]">
              Your life is a story worth writing.
            </h3>

            <div className="mt-12 border-t border-[#8D745D]/40 pt-5">
              <p className="font-serif text-sm italic text-[#8D745D]">
                Keep every moment close.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="mt-24">
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#A17B55]">
            What makes us different
          </p>

          <h2 className="font-serif text-4xl text-[#E9D8C3] md:text-5xl">
            The purpose behind it
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              number: "01",
              title: "Express Yourself",
              text: "A private space to express thoughts, feelings, and personal experiences.",
            },
            {
              number: "02",
              title: "Keep Memories",
              text: "Collect meaningful moments and revisit the stories that matter.",
            },
            {
              number: "03",
              title: "Reflect & Grow",
              text: "Understand your journey by looking back at the things you have written.",
            },
          ].map((item) => (
            <article
              key={item.number}
              className="border border-[#A17B55]/25 bg-[#302016] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#A17B55]"
            >
              <p className="font-serif text-3xl text-[#A17B55]">
                {item.number}
              </p>

              <h3 className="mt-7 font-serif text-2xl text-[#E9D8C3]">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#C1A78C]">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CLOSING */}
      <section className="mt-24 border-t border-[#A17B55]/25 pt-14 text-center">
        <h2 className="font-serif text-3xl italic text-[#E9D8C3] md:text-4xl">
          Every page tells a story.
        </h2>

        <p className="mt-5 text-sm text-[#C1A78C]">
          Start writing yours today.
        </p>

        <Link
          href="/journal"
          className="mt-8 inline-block border border-[#A17B55] bg-[#A17B55] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#21150F] transition hover:bg-[#C1A78C]"
        >
          Explore My Journal →
        </Link>
      </section>
    </div>
  );
}
