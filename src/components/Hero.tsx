import {
  WalkieTalkieIcon,
  ProjectorIcon,
  SpeakerIcon,
  StageLightIcon,
  WhatsAppIcon,
  MapPinIcon,
} from "@/components/Icons";

export default function Hero() {
  const quickItems = [
    {
      icon: <WalkieTalkieIcon className="w-5 h-5 text-blue-400" />,
      name: "HT / Handy Talky",
      price: "Mulai Rp 50.000/hari",
      available: true,
    },
    {
      icon: <ProjectorIcon className="w-5 h-5 text-blue-400" />,
      name: "Proyektor Full HD",
      price: "Mulai Rp 150.000/hari",
      available: true,
    },
    {
      icon: <SpeakerIcon className="w-5 h-5 text-blue-400" />,
      name: "Sound System",
      price: "Mulai Rp 200.000/hari",
      available: true,
    },
    {
      icon: <StageLightIcon className="w-5 h-5 text-blue-400" />,
      name: "Lighting Event",
      price: "Mulai Rp 100.000/hari",
      available: true,
    },
  ];

  return (
    <header className="relative overflow-hidden bg-[#16233d] border-b border-slate-800 text-white py-16 sm:py-24 px-4 sm:px-6">
      {/* Subtle architectural background texture (clean subtle grid line, no amorphous blobs) */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#1e3a6e_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Hero Left Content */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700 text-slate-200 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide shadow-sm">
            <MapPinIcon className="w-4 h-4 text-blue-400" />
            <span>Siap Antar ke Venue · Sleman, Bantul, Kota Jogja</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
            Sewa HT & Alat Event di Jogja Tanpa Ribet. <br className="hidden sm:inline" />
            <span className="text-blue-400">Unit Bersih, Baterai Full, Siap Pakai.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
            Nggak perlu panik H-1 event kurang alat. Sewa HT, proyektor, sound, sampai lighting dengan pengecekan ketat sebelum dikirim. Kamu fokus di acara, urusan teknis biar kami yang handle.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="https://wa.me/6285179972448?text=Halo%20Nyileh.id%2C%20saya%20mau%20cek%20stok%20alat%20event"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl font-bold text-base shadow-lg shadow-blue-600/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Cek Stok via WhatsApp</span>
            </a>
            <a
              href="#katalog"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-semibold text-base border border-slate-700 hover:border-slate-500 bg-slate-800/60 hover:bg-slate-800 text-slate-200 hover:text-white transition-all transform hover:-translate-y-0.5"
            >
              Lihat Katalog & Harga
            </a>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800 max-w-lg">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">500+</div>
              <div className="text-xs sm:text-sm text-slate-400">Event terlayani</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">100%</div>
              <div className="text-xs sm:text-sm text-slate-400">Unit dicek fisik & daya</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">4.9★</div>
              <div className="text-xs sm:text-sm text-slate-400">Rating kepuasan</div>
            </div>
          </div>
        </div>

        {/* Hero Right Visual (Clean Container Card) */}
        <div className="lg:col-span-5">
          <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-700/80">
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
                Paling Sering Disewa
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Stok Aktif
              </span>
            </div>

            <ul className="space-y-3 list-none">
              {quickItems.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3.5 bg-slate-900/60 hover:bg-slate-900 border border-slate-700/60 rounded-xl p-3 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-white truncate">{item.name}</div>
                    <div className="text-xs text-slate-400">{item.price}</div>
                  </div>
                  <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs px-2.5 py-1 rounded-full font-medium shrink-0">
                    Tersedia
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-2 text-center">
              <a
                href="#katalog"
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition"
              >
                Lihat semua katalog & spesifikasi
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
