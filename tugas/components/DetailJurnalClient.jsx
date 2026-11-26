"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const jurnalAwal = [
  {
    id: "hari-pertama",
    tanggal: "November 20, 2026",
    judul: "A Beautiful Beginning",
    kategori: "Daily Life",
    mood: "🌷",
    isi: "Today is a new beginning. I want to learn something new and enjoy every little moment. I believe that every day gives me an opportunity to grow, discover new things, and become a better version of myself.",
  },
  {
    id: "tentang-mimpi",
    tanggal: "November 22, 2026",
    judul: "Little Dreams",
    kategori: "Personal",
    mood: "✨",
    isi: "Every big dream starts with a small step. I hope I can keep moving forward, even when the journey feels difficult.",
  },
  {
    id: "hari-bersyukur",
    tanggal: "November 25, 2026",
    judul: "Things I Am Grateful For",
    kategori: "Gratitude",
    mood: "☁️",
    isi: "Sometimes happiness comes from simple things, a warm morning, kind words, and good people.",
  },
];

export default function DetailJurnalClient({ id }) {
  const [jurnal, setJurnal] = useState(null);
  const [selesaiMemuat, setSelesaiMemuat] = useState(false);

  useEffect(() => {
    try {
      const dataTersimpan = localStorage.getItem("deardiary-journals");
      const daftarTersimpan = dataTersimpan
        ? JSON.parse(dataTersimpan)
        : jurnalAwal;

      const ditemukan = daftarTersimpan.find((item) => item.id === id);

      setJurnal(ditemukan || null);
    } catch {
      setJurnal(null);
    }

    setSelesaiMemuat(true);
  }, [id]);

  if (!selesaiMemuat) {
    return (
      <p className="py-20 text-center text-[#C1A78C]">Opening your story...</p>
    );
  }

  if (!jurnal) {
    return (
      <div className="py-20 text-center">
        <span className="text-6xl">📖</span>
        <h2 className="mt-6 font-serif text-3xl text-[#E9D8C3]">
          Story Not Found
        </h2>
        <Link
          href="/journal"
          className="mt-6 inline-block text-sm text-[#B18B63] hover:text-[#E9D8C3]"
        >
          ← Back to My Journal
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl py-10 md:py-16">
      <Link
        href="/journal"
        className="mb-10 inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#B18B63] transition hover:text-[#E9D8C3]"
      >
        ← Back to My Journal
      </Link>

      <article className="relative border border-[#A17B55]/40 bg-[#E9D8C3] p-8 shadow-2xl md:p-16">
        <div className="flex items-center justify-between border-b border-[#8D745D]/40 pb-6">
          <div>
            <p className="font-serif text-xl font-bold tracking-[0.18em] text-[#372517]">
              DEAR DIARY
            </p>
            <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-[#8D745D]">
              A personal collection of memories
            </p>
          </div>

          <span className="text-3xl text-[#8D745D]">✒</span>
        </div>

        <div className="py-12 md:py-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <span className="text-5xl">{jurnal.mood}</span>

            <span className="border border-[#8D745D]/40 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-[#68513B]">
              {jurnal.kategori}
            </span>
          </div>

          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#8D745D]">
            {jurnal.tanggal}
          </p>

          <h1 className="font-serif text-4xl leading-tight text-[#372517] md:text-6xl">
            {jurnal.judul}
            <span className="text-[#A17B55]">.</span>
          </h1>

          <div className="my-10 h-px w-full bg-[#8D745D]/40" />

          <p className="whitespace-pre-line font-serif text-lg leading-10 text-[#493322] md:text-xl">
            {jurnal.isi || jurnal.deskripsi}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#8D745D]/40 pt-6">
          <p className="font-serif text-sm italic text-[#8D745D]">
            Every story deserves to be remembered.
          </p>

          <span className="text-xl text-[#8D745D]">♡</span>
        </div>
      </article>

      <p className="mt-10 text-center text-[10px] uppercase tracking-[0.3em] text-[#A17B55]">
        A little piece of your life, kept forever.
      </p>
    </div>
  );
}
