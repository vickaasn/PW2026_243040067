import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "DearDiary | Your Personal Journal",
  description: "Tempat menyimpan cerita, pikiran, dan kenangan.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col">
        <Navbar />

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
          {children}
        </main>

        <footer className="border-t border-[#A17B55]/25 bg-[#21150F] px-6 py-12">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 md:grid-cols-3">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-[#E9D8C3]">
                  DearDiary<span className="text-[#A17B55]">.</span>
                </h2>
                <p className="mt-4 max-w-xs text-sm leading-7 text-[#C1A78C]">
                  A little space for your thoughts, stories, and memories. Every
                  story deserves to be remembered.
                </p>
              </div>

              <div>
                <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#A17B55]">
                  Explore
                </p>
                <div className="flex flex-col gap-3 text-sm text-[#C1A78C]">
                  <a href="/" className="hover:text-[#E9D8C3]">
                    Home
                  </a>
                  <a href="/journal" className="hover:text-[#E9D8C3]">
                    My Journal
                  </a>
                  <a href="/tentang" className="hover:text-[#E9D8C3]">
                    Our Story
                  </a>
                  <a href="/panduan" className="hover:text-[#E9D8C3]">
                    Guide
                  </a>
                </div>
              </div>

              <div>
                <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#A17B55]">
                  A little reminder
                </p>
                <p className="font-serif text-xl italic leading-relaxed text-[#E9D8C3]">
                  "Some moments are too beautiful to forget."
                </p>
              </div>
            </div>

            <div className="mt-12 border-t border-[#A17B55]/20 pt-6 text-center">
              <p className="text-xs tracking-wide text-[#8D745D]">
                © 2026 DearDiary. Every story deserves to be remembered.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
