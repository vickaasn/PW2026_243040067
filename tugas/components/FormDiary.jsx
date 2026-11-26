"use client";

import { useState } from "react";

export default function FormDiary({ onSave }) {
  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");
  const [mood, setMood] = useState("😊");

  function handleSubmit(event) {
    event.preventDefault();

    if (!judul.trim() || !isi.trim()) return;

    onSave({
      id: `jurnal-${Date.now()}`,
      judul: judul.trim(),
      isi: isi.trim(),
      deskripsi: isi.trim(),
      mood,
      kategori: "Personal",
      tanggal: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    });

    setJudul("");
    setIsi("");
    setMood("😊");
  }

  const inputStyle =
    "w-full border border-[#A17B55]/35 bg-[#21150F] px-5 py-4 text-sm text-[#E9D8C3] outline-none transition placeholder:text-[#8D745D] focus:border-[#C1A78C] focus:ring-1 focus:ring-[#A17B55]/30";

  return (
    <section className="mt-20 border border-[#A17B55]/30 bg-[#302016] p-7 md:p-12">
      <div className="mb-10 border-b border-[#A17B55]/25 pb-8">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#A17B55]">
          A new chapter begins
        </p>

        <h2 className="font-serif text-4xl text-[#E9D8C3] md:text-5xl">
          Write Your Story<span className="italic text-[#B18B63]">.</span>
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-[#C1A78C]">
          Some moments are too precious to forget. Take a moment, slow down, and
          write whatever is in your heart.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        <div>
          <label className="mb-3 block text-xs uppercase tracking-[0.2em] text-[#C1A78C]">
            01 — Journal Title
          </label>

          <input
            type="text"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            placeholder="Give this memory a name..."
            className={inputStyle}
            required
          />
        </div>

        <div>
          <label className="mb-3 block text-xs uppercase tracking-[0.2em] text-[#C1A78C]">
            02 — Your Current Mood
          </label>

          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className={inputStyle}
          >
            <option value="😊">😊 Happy</option>
            <option value="🥰">🥰 Loved</option>
            <option value="😌">😌 Calm</option>
            <option value="😔">😔 Sad</option>
            <option value="✨">✨ Inspired</option>
          </select>
        </div>

        <div>
          <label className="mb-3 block text-xs uppercase tracking-[0.2em] text-[#C1A78C]">
            03 — Your Story
          </label>

          <textarea
            value={isi}
            onChange={(e) => setIsi(e.target.value)}
            placeholder="Dear Diary, today I want to remember..."
            rows={7}
            className={`${inputStyle} resize-y leading-8`}
            required
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#A17B55]/25 pt-7">
          <p className="font-serif text-sm italic text-[#A17B55]">
            Written with love, kept forever.
          </p>

          <button
            type="submit"
            className="border border-[#A17B55] bg-[#A17B55] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#21150F] transition hover:border-[#C1A78C] hover:bg-[#C1A78C]"
          >
            Save My Story →
          </button>
        </div>
      </form>
    </section>
  );
}
