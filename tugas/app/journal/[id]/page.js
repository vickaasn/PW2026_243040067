import { notFound } from "next/navigation";
import DetailJurnalClient from "@/components/DetailJurnalClient";

const idJurnalAwal = ["hari-pertama", "tentang-mimpi", "hari-bersyukur"];

export default async function DetailJurnal({ params }) {
  const { id } = await params;

  const idJurnalBaru = id.startsWith("jurnal-");

  if (!idJurnalAwal.includes(id) && !idJurnalBaru) {
    notFound();
  }

  return <DetailJurnalClient id={id} />;
}
