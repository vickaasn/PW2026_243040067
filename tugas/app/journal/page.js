"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import FormDiary from "@/components/FormDiary";

const jurnalAwal = [
  {
    id: "hari-pertama",
    tanggal: "November 20, 2026",
    judul: "A Beautiful Beginning",
    kategori: "Daily Life",
    deskripsi:
      "Today is a new beginning. I want to learn something new and enjoy every little moment.",
    mood: "🌷",
  },
  {
    id: "tentang-mimpi",
    tanggal: "November 22, 2026",
    judul: "Little Dreams",
    kategori: "Personal",
    deskripsi:
      "Every big dream starts with a small step. I hope I can keep moving forward.",
    mood: "✨",
  },
  {
    id: "hari-bersyukur",
    tanggal: "November 25, 2026",
    judul: "Things I Am Grateful For",
    kategori: "Gratitude",
    deskripsi:
      "Sometimes happiness comes from simple things, a warm morning, kind words, and good people.",
    mood: "☁️",
  },
];

export default function JournalPage() {
  const [daftarJurnal, setDaftarJurnal] = useState(jurnalAwal);
  const [sudahDimuat, setSudahDimuat] = useState(false);

  useEffect(() => {
    try {
      const data = localStorage.getItem("deardiary-journals");
      if (data) setDaftarJurnal(JSON.parse(data));
    } catch {
      setDaftarJurnal(jurnalAwal);
    }
    setSudahDimuat(true);
  }, []);

  function tambahJurnal(jurnalBaru) {
    setDaftarJurnal((sebelumnya) => {
      const terbaru = [jurnalBaru, ...sebelumnya];
      localStorage.setItem("deardiary-journals", JSON.stringify(terbaru));
      return terbaru;
    });
  }

  return (
    <div className="py-8">
      <section className="mb-14 border-b border-[#A17B55]/30 pb-10">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#A17B55]">
          Your Private Collection
        </p>
        <h1 className="font-serif text-5xl text-[#E9D8C3] md:text-6xl">
          My Journal<span className="italic text-[#B18B63]">.</span>
        </h1>
        <p className="mt-5 max-w-xl leading-8 text-[#C1A78C]">
          Every page holds a memory. Every word tells a story. Keep your little
          moments close to your heart.
        </p>
      </section>

      <section className="mb-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#A17B55]">
              A collection of memories
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#E9D8C3]">
              Your Stories
            </h2>
          </div>
          <span className="border border-[#A17B55]/40 px-5 py-2 text-xs tracking-widest text-[#C1A78C]">
            {daftarJurnal.length} ENTRIES
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {daftarJurnal.map((jurnal) => (
            <article
              key={jurnal.id}
              className="group border border-[#A17B55]/25 bg-[#302016] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#A17B55] hover:bg-[#493322]"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="text-3xl">{jurnal.mood}</span>
                <span className="border border-[#A17B55]/40 px-3 py-1 text-[10px] uppercase tracking-wider text-[#C1A78C]">
                  {jurnal.kategori}
                </span>
              </div>

              <p className="mb-3 text-[10px] uppercase tracking-widest text-[#A17B55]">
                {jurnal.tanggal}
              </p>

              <h3 className="mb-4 font-serif text-2xl text-[#E9D8C3]">
                {jurnal.judul}
              </h3>

              <p className="mb-7 text-sm leading-7 text-[#C1A78C]">
                {jurnal.deskripsi}
              </p>

              <div className="border-t border-[#A17B55]/25 pt-5">
                <Link
                  href={`/journal/${jurnal.id}`}
                  className="text-xs uppercase tracking-widest text-[#D0AE85] transition hover:text-[#E9D8C3]"
                >
                  Read Story →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {sudahDimuat && <FormDiary onSave={tambahJurnal} />}
    </div>
  );
}
