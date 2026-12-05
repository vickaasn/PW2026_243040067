
import { NextResponse } from "next/server";
import { filmStore } from "@/lib/filmStore";

// GET: Menampilkan seluruh data film
export async function GET() {
  return NextResponse.json({
    success: true,
    data: filmStore,
  });
}

// POST: Menambahkan film baru
export async function POST(request: Request) {
  const body = await request.json();

  const { judul, genre, tahun, sinopsis } = body;

  if (
    typeof judul !== "string" ||
    !judul.trim() ||
    typeof genre !== "string" ||
    !genre.trim() ||
    !Number.isInteger(tahun) ||
    tahun <= 0 ||
    typeof sinopsis !== "string" ||
    !sinopsis.trim()
  ) {
    return NextResponse.json(
      {
        success: false,
        message: "Judul, genre, tahun, dan sinopsis wajib diisi dengan benar.",
      },
      { status: 400 }
    );
  }

  const filmBaru = {
    id: filmStore.length
      ? Math.max(...filmStore.map((film) => film.id)) + 1
      : 1,
    judul: judul.trim(),
    genre: genre.trim(),
    tahun,
    sinopsis: sinopsis.trim(),
  };

  filmStore.push(filmBaru);

  return NextResponse.json(
    {
      success: true,
      message: "Film berhasil ditambahkan.",
      data: filmBaru,
    },
    { status: 201 }
  );
}
