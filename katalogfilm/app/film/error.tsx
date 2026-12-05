
"use client";

export default function Error({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080d1b] px-6 text-white">
      <div className="max-w-md text-center">
        <h1 className="mb-4 text-3xl font-bold text-red-400">
          Oops! Terjadi Kesalahan
        </h1>

        <p className="mb-6 text-gray-400">
          Maaf, data film gagal dimuat. Silakan coba kembali.
        </p>

        <button
          onClick={() => reset()}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500"
        >
          Coba Lagi
        </button>
      </div>
    </main>
  );
}
