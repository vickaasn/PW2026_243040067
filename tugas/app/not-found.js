import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-6 py-20">
      <div className="w-full max-w-2xl text-center">
        <p className="mb-8 text-xs uppercase tracking-[0.4em] text-[#A17B55]">
          A missing page in your story
        </p>

        <div className="relative mx-auto mb-10 max-w-sm rotate-[-2deg] border border-[#A17B55]/40 bg-[#E9D8C3] p-10 shadow-2xl transition duration-500 hover:rotate-0">
          <p className="border-b border-[#8D745D]/40 pb-5 font-serif text-lg font-bold tracking-[0.2em] text-[#372517]">
            DEAR DIARY
          </p>

          <div className="py-10">
            <p className="mb-4 text-6xl font-serif text-[#8D745D]">404</p>

            <h1 className="font-serif text-2xl italic text-[#372517]">
              This story is missing.
            </h1>

            <p className="mt-5 text-sm leading-7 text-[#68513B]">
              It seems this page has wandered away. Perhaps it is time to return
              and write another story.
            </p>
          </div>

          <div className="border-t border-[#8D745D]/40 pt-5">
            <p className="font-serif text-xs italic text-[#8D745D]">
              Every story deserves to be remembered.
            </p>
          </div>
        </div>

        <Link
          href="/journal"
          className="inline-block border border-[#A17B55] bg-[#A17B55] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#21150F] transition hover:bg-[#C1A78C]"
        >
          Return to My Journal →
        </Link>
      </div>
    </section>
  );
}
