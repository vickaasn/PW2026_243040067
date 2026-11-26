"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const daftarLink = [
  { href: "/", label: "Beranda" },
  { href: "/buku", label: "Katalog Buku" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-slate-900"
        >
          <span className="text-2xl">📚</span>
          <span>BacaKampus</span>
        </Link>

        <div className="flex items-center gap-6">
          {daftarLink.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${
                  isActive
                    ? "text-amber-700"
                    : "text-slate-600 hover:text-amber-700"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
