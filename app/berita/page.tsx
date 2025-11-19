export default function BeritaPage() {
  const data = [
    {
      title: "TGP tahun 2500",
      desc: "Selamat datang di TGP saat tahun 2500",
      img: "/image/foto1.png",
    },
    {
      title: "Jabung, 502",
      desc: "Selamat datang di 502",
      img: "/image/foto2.png",
    },
    {
      title: "Pakis, Perumahan Graha Puntadewa",
      desc: "Selamat datang di Graha Puntadewa",
      img: "/image/foto3.png",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
      {data.map((item, i) => (
        <div key={i} className="
          bg-white/10 backdrop-blur-xl
          border border-white/20
          rounded-xl shadow-xl overflow-hidden
          hover:scale-[1.02] transition
        ">
          <img src={item.img} className="w-full h-40 object-cover" />

          <div className="p-4">
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="text-gray-300 text-sm mt-1">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
