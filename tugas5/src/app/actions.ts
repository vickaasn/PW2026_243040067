
"use server";

import { prisma } from "../lib/prisma";
import { revalidatePath } from "next/cache";

// READ dan SEARCH
export async function getObats(keyword: string = "") {
  return await prisma.obat.findMany({
    where: {
      namaObat: {
        contains: keyword,
        mode: "insensitive",
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

// CREATE
export async function createObat(formData: FormData) {
  const namaObat = String(formData.get("namaObat") || "").trim();
  const kategori = String(formData.get("kategori") || "").trim();
  const stok = Number(formData.get("stok"));
  const harga = Number(formData.get("harga"));

  if (!namaObat || !kategori || !Number.isInteger(stok) || stok < 0 || !Number.isFinite(harga) || harga < 0) {
    return;
  }

  await prisma.obat.create({
    data: { namaObat, kategori, stok, harga },
  });

  revalidatePath("/");
}

// UPDATE
export async function updateObat(formData: FormData) {
  const id = Number(formData.get("id"));
  const namaObat = String(formData.get("namaObat") || "").trim();
  const kategori = String(formData.get("kategori") || "").trim();
  const stok = Number(formData.get("stok"));
  const harga = Number(formData.get("harga"));

  if (!Number.isInteger(id) || id <= 0 || !namaObat || !kategori || !Number.isInteger(stok) || stok < 0 || !Number.isFinite(harga) || harga < 0) {
    return;
  }

  await prisma.obat.update({
    where: { id },
    data: { namaObat, kategori, stok, harga },
  });

  revalidatePath("/");
}

// DELETE
export async function deleteObat(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) return;

  await prisma.obat.delete({
    where: { id },
  });

  revalidatePath("/");
}
