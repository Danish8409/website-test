"use client";
import { ReactNode, useState } from "react";
import Link from "next/link";

type SidebarProps = {
  children: ReactNode;
  title?: string;
};

export default function Sidebar({ children, title }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* BACKGROUND VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="
          fixed top-0 left-0 w-full h-full object-cover
          -z-10
        "
        src="/image/1b.mp4" // GANTI KALAU FILEMU BEDA
      />

      {/* OVERLAY BLUR + ABU GELAP */}
      <div
        className="
          fixed top-0 left-0 w-full h-full
          bg-gray-800/40 backdrop-blur-2xl
          -z-0
        "
      />

      <div className="min-h-screen flex flex-col justify-between text-white">

        {/* NAVBAR GLASS ABU GELAP */}
        <nav
          className="
            fixed top-0 left-0 w-full z-50
            flex justify-between items-center
            px-6 py-4
            bg-gray-700/40 backdrop-blur-xl 
            border-b border-white/20 shadow-xl
          "
        >
          <span className="text-xl font-semibold tracking-wide">
            @kentangoreng870
          </span>

          <div className="hidden md:flex gap-10 font-medium">
            <Link href="/" className="hover:opacity-70 transition">Home</Link>
            <Link href="/profil" className="hover:opacity-70 transition">Profil</Link>
            <Link href="/berita" className="hover:opacity-70 transition">Berita</Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-lg font-semibold"
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </nav>

        {/* DROPDOWN MOBILE */}
        {isOpen && (
          <div
            className="
              md:hidden fixed top-[72px] left-0 w-full z-40
              bg-gray-700/40 backdrop-blur-xl 
              border-b border-white/20
              flex flex-col text-lg py-4
            "
          >
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="py-2 text-center hover:bg-white/10 transition"
            >
              Home
            </Link>

            <Link
              href="/profil"
              onClick={() => setIsOpen(false)}
              className="py-2 text-center hover:bg-white/10 transition"
            >
              Profil
            </Link>

            <Link
              href="/berita"
              onClick={() => setIsOpen(false)}
              className="py-2 text-center hover:bg-white/10 transition"
            >
              Berita
            </Link>
          </div>
        )}

        {/* CONTENT */}
        <main className="flex-1 pt-28 p-8">
          {title && (
            <h1 className="text-3xl font-bold text-center mb-6">{title}</h1>
          )}
          {children}
        </main>

        {/* FOOTER */}
        <footer className="bg-gray-900/40 backdrop-blur-xl text-white text-center py-4 text-sm border-t border-white/10">
          <p>
            Tiktok: @kentangoreng870 <br />
            Kontak: 0853-3616-7700
          </p>
        </footer>
      </div>
    </>
  );
}
