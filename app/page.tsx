import Sidebar from "@/components/sidebar";
import Head from "next/head";

export default function Home() {
  return (
    <>
      {/* Import font Inter */}
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <Sidebar title="">

        {/* HERO SECTION */}
        <section
          className="relative h-[85vh] flex flex-col justify-center items-center text-white rounded-2xl overflow-hidden mt-6 shadow-2xl"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {/* Video Background */}
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src="/image/1a.mp4"
            autoPlay
            loop
            muted
            playsInline
          />

          {/* Layer gelap */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Konten */}
          <div className="relative z-10 max-w-4xl text-center px-4">
            {/* TAGS */}
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {["Murah", "Profesional", "Kualitas Terbaik"].map((tag) => (
                <span
                  key={tag}
                  className="bg-white/15 border border-white/20 px-5 py-1 rounded-full text-sm font-medium tracking-wide backdrop-blur-sm hover:bg-white/25 transition"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* JUDUL */}
            <h1
              className="text-6xl font-extrabold leading-tight mb-5 text-white drop-shadow-xl"
              style={{
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.5px",
              }}
            >
              Jasa Cinematic & Foto Motor
            </h1>

            {/* SUB JUDUL */}
            <p className="text-gray-200 text-lg font-medium mb-8 tracking-wide">
              Order:
            </p>

            {/* SELECT BOX */}
            <div className="flex flex-wrap justify-center gap-6 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-lg max-w-2xl mx-auto">
              <div className="flex flex-col text-left w-40">
                <label className="text-sm text-gray-200 mb-2 font-semibold tracking-wide">
                  Jenis Layanan
                </label>
                <select className="bg-white/20 text-white px-4 py-2 rounded-md focus:outline-none hover:bg-white/30 transition font-medium">
                  <option className="text-black" value="">
                    Cinematic
                  </option>
                  <option className="text-black" value="">
                    Foto
                  </option>
                  <option className="text-black" value="">
                    Cinematic & Foto
                  </option>
                </select>
              </div>

              <div className="flex flex-col text-left w-40">
                <label className="text-sm text-gray-200 mb-2 font-semibold tracking-wide">
                  Tipe Klien
                </label>
                <select className="bg-white/20 text-white px-4 py-2 rounded-md focus:outline-none hover:bg-white/30 transition font-medium">
                  <option className="text-black" value="">
                    Individu
                  </option>
                  <option className="text-black" value="">
                    Perorangan
                  </option>
                  <option className="text-black" value="">
                    Team
                  </option>
                </select>
              </div>
            </div>

            {/* BUTTON */}
            <div className="mt-10">
              <button className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-orange-500 hover:to-red-600 transition-all duration-300 text-white px-10 py-3 rounded-xl text-lg font-semibold shadow-md hover:shadow-xl">
                Pesan Sekarang
              </button>
            </div>
          </div>
        </section>

        {/* ========================= */}
        {/*  GRID CARD DESTINASI     */}
        {/* ========================= */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* CARD 1 */}
          <div className="relative rounded-xl overflow-hidden shadow-lg border border-white/10 group">
            <img
              src="/image/foto1.png"
              alt="foto1"
              className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
            />

            {/* Glass text */}
            <div className="absolute bottom-0 left-0 right-0 
              bg-white/10 backdrop-blur-md
              p-4 rounded-t-xl border-t border-white/20"> 

              <h3 className="text-white font-semibold">Murah</h3>
              <p className="text-gray-200 text-sm">
                Mulai dari 10k bisa cinematic!
              </p>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="relative rounded-xl overflow-hidden shadow-lg border border-white/10 group">
            <img
              src="/image/foto2.png"
              alt="foto1"
              className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
            />

            {/* Glass text */}
            <div className="absolute bottom-0 left-0 right-0 
              bg-white/10 backdrop-blur-md
              p-4 rounded-t-xl border-t border-white/20">

              <h3 className="text-white font-semibold">Profesional</h3>
              <p className="text-gray-200 text-sm">
                Pengerjaan cepat tidak sampai 1 jam
              </p>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="relative rounded-xl overflow-hidden shadow-lg border border-white/10 group">
            <img
              src="/image/foto3.png"
              alt="foto1"
              className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
            />

            {/* Glass text */}
            <div className="absolute bottom-0 left-0 right-0 
              bg-white/10 backdrop-blur-md
              p-4 rounded-t-xl border-t border-white/20">

              <h3 className="text-white font-semibold">Kualitas terbaik</h3>
              <p className="text-gray-200 text-sm">
                Hasil di jamin terbaik kualitas 4K 60fps
              </p>
            </div>
          </div>

        </div>

      </Sidebar>
    </>
  );
}
