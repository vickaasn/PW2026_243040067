
export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080d1b] text-white">
      <div className="text-center">
        <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>

        <h2 className="text-xl font-bold">
          Memuat Koleksi Film...
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Tunggu sebentar, kami sedang mengambil data.
        </p>
      </div>
    </main>
  );
}
