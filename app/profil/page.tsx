"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function ProfilPage() {
  const [cust, setCust] = useState(0);
  const [langganan, setLangganan] = useState(0);
  const [menit, setMenit] = useState(0);

  useEffect(() => {
    const animate = (setter: any, target: number, speed: number) => {
      let current = 0;
      const interval = setInterval(() => {
        current++;
        setter(current);
        if (current >= target) clearInterval(interval);
      }, speed);
    };

    animate(setCust, 335, 5);
    animate(setLangganan, 20, 80);
    animate(setMenit, 30, 60);
  }, []);

  return (
    <div className="flex flex-col items-center pt-20 pb-10">

      {/* WRAPPER FLEX UTAMA */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 w-full max-w-6xl px-6 relative z-20">

        {/* FOTO PORTRAIT KIRI (TIDAK BLUR) */}
       <div className="w-full md:w-1/3 flex justify-center relative z-20">
        <video
        src="/image/1c.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="rounded-2xl shadow-2xl w-[320px] h-auto object-cover"/>
        </div>

        {/* KONTEN KANAN */}
        <div
          className="
            w-full md:w-1/1
            bg-white/10 backdrop-blur-2xl 
            border border-white/20
            p-10 rounded-2xl shadow-2xl text-white
            relative z-20
          "
        >
          <h2 className="text-3xl font-bold mb-2">Tentang @kentangoreng870</h2>
          <p className="text-gray-200 mb-5 leading-relaxed">
            Halo! Selamat datang di halaman profil. Saya adalah seorang editor cinematic dan fotografer motor.
            Berikut adalah pencapaian saya hingga hari ini:
          </p>

          {/* ANGKA ANIMASI */}
          <div className="flex justify-between text-center mb-6">
            <div className="p-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 w-1/3">
              <h1 className="text-4xl font-bold">{cust}</h1>
              <p className="text-gray-300">Customerlmnbv</p>
            </div>

            <div className="p-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 w-1/3">
              <h1 className="text-4xl font-bold">{langganan}</h1>
              <p className="text-gray-300">Langganan</p>
            </div>

            <div className="p-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 w-1/3">
              <h1 className="text-4xl font-bold">{menit}</h1>
              <p className="text-gray-300">± Menit Pengerjaan</p>
            </div>
          </div>

          {/* KOTAK LOREM IPSUM */}
          <div
            className="
              p-5 mt-5 rounded-2xl
              bg-white/10 backdrop-blur-xl 
              border border-white/20
            "
          >
            <p className="text-gray-200 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Dolore officia, placeat quasi pariatur voluptas repellendus,
              velit maxime ratione obcaecati amet quam minus numquam.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
