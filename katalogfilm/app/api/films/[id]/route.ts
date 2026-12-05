
import { NextResponse } from "next/server";
import { filmStore } from "@/lib/filmStore";

// GET: Menampilkan detail film berdasarkan ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const film = filmStore.find((item) => item.id === Number(id));

  if (!film) {
    return NextResponse.json(
      { success: false, message: "Film tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: film });
}

// PATCH: Mengubah data film
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const film = filmStore.find((item) => item.id === Number(id));

  if (!film) {
    return NextResponse.json(
      { success: false, message: "Film tidak ditemukan." },
      { status: 404 }
    );
  }

  const body = await request.json();
  const allowedFields = ["judul", "genre", "tahun", "sinopsis"];
  const fields = Object.keys(body);

  if (
    fields.length === 0 ||
    fields.some((field) => !allowedFields.includes(field))
  ) {
    return NextResponse.json(
      { success: false, message: "Data perubahan tidak valid." },
      { status: 400 }
    );
  }

  if (
    ("judul" in body && (typeof body.judul !== "string" || !body.judul.trim())) ||
    ("genre" in body && (typeof body.genre !== "string" || !body.genre.trim())) ||
    ("tahun" in body && (!Number.isInteger(body.tahun) || body.tahun <= 0)) ||
    ("sinopsis" in body && (typeof body.sinopsis !== "string" || !body.sinopsis.trim()))
  ) {
    return NextResponse.json(
      { success: false, message: "Data perubahan tidak valid." },
      { status: 400 }
    );
  }

  Object.assign(film, body);

  return NextResponse.json({
    success: true,
    message: "Film berhasil diperbarui.",
    data: film,
  });
}

// DELETE: Menghapus film
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = filmStore.findIndex((item) => item.id === Number(id));

  if (index === -1) {
    return NextResponse.json(
      { success: false, message: "Film tidak ditemukan." },
      { status: 404 }
    );
  }

  const filmDihapus = filmStore.splice(index, 1)[0];

  return NextResponse.json({
    success: true,
    message: "Film berhasil dihapus.",
    data: filmDihapus,
  });
}
