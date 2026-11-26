export default function JournalLayout({ children }) {
  return (
    <section>
      <div className="mb-10 rounded-3xl bg-[#eee3d7] px-8 py-10 md:px-12">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-[#a4775b]">
          Your personal space
        </p>

        <h1 className="mb-3 text-3xl font-semibold text-[#604b3e] md:text-4xl">
          My Journal
        </h1>

        <p className="max-w-xl leading-7 text-[#78695e]">
          A little space for your thoughts, stories, and memories. Take your
          time and write from the heart.
        </p>
      </div>

      {children}
    </section>
  );
}
