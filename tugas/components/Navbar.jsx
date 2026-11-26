"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const daftarLink = [
  { href: "/", label: "Home" },
  { href: "/journal", label: "My Journal" },
  { href: "/tentang", label: "Our Story" },
  { href: "/panduan", label: "Guide" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[#A17B55]/20 bg-[#21150F]/95 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        {/* LOGO */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#A17B55]/50 bg-[#302016] text-xl text-[#C1A78C] transition group-hover:border-[#E9D8C3]">
            ✒
          </div>

          <div>
            <h1 className="font-serif text-2xl font-semibold tracking-wide text-[#E9D8C3]">
              DearDiary
            </h1>
            <p className="text-[9px] uppercase tracking-[0.28em] text-[#A17B55]">
              Your personal journal
            </p>
          </div>
        </Link>

        {/* NAVIGATION */}
        <div className="flex items-center gap-5 md:gap-9">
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
                className={`relative py-2 text-xs tracking-wide transition md:text-sm ${
                  isActive
                    ? "font-semibold text-[#D0AE85]"
                    : "text-[#C1A78C] hover:text-[#E9D8C3]"
                }`}
              >
                {link.label}

                {isActive && (
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-[#A17B55]" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
