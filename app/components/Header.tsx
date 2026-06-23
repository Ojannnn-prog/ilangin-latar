export default function Header() {
  return (
    <header className="text-center pt-10 pb-8 md:pt-16 md:pb-12 px-4">
      {/* Main Title */}
      <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold tracking-tighter leading-none select-none">
        <span className="inline-block -rotate-2 bg-neo-yellow px-3 py-1 sm:px-5 sm:py-2 neo-border shadow-neo hover:rotate-0 hover:scale-105 transition-transform duration-200 cursor-default">
          ilangin
        </span>
        <span className="inline-block rotate-2 bg-neo-magenta text-neo-white px-3 py-1 sm:px-5 sm:py-2 neo-border shadow-neo mt-2 md:mt-0 md:ml-4 hover:rotate-0 hover:scale-105 transition-transform duration-200 cursor-default">
          latar
        </span>
      </h1>

      {/* Subtitle */}
      <p className="font-body text-base sm:text-lg md:text-xl mt-6 md:mt-8 max-w-xl mx-auto font-medium leading-relaxed">
        Hapus background gambar secara{" "}
        <span className="inline-block bg-neo-green px-1.5 py-0.5 neo-border -rotate-1 font-bold">
          otomatis
        </span>{" "}
        langsung di browser.{" "}
        <span className="inline-block bg-neo-purple px-1.5 py-0.5 neo-border rotate-1 font-bold">
          Gratis
        </span>{" "}
        &{" "}
        <span className="inline-block bg-neo-orange text-neo-white px-1.5 py-0.5 neo-border -rotate-1 font-bold">
          privat
        </span>
        .
      </p>

      {/* Feature badges */}
      <div className="flex flex-wrap justify-center gap-3 mt-6 md:mt-8">
        <span className="font-body text-xs sm:text-sm font-bold bg-neo-white neo-border px-3 py-1.5 shadow-neo-sm inline-flex items-center gap-1.5">
          <span aria-hidden="true">🤖</span> AI-Powered
        </span>
        <span className="font-body text-xs sm:text-sm font-bold bg-neo-white neo-border px-3 py-1.5 shadow-neo-sm inline-flex items-center gap-1.5">
          <span aria-hidden="true">🔒</span> 100% Private
        </span>
        <span className="font-body text-xs sm:text-sm font-bold bg-neo-white neo-border px-3 py-1.5 shadow-neo-sm inline-flex items-center gap-1.5">
          <span aria-hidden="true">⚡</span> No Server Upload
        </span>
      </div>
    </header>
  );
}
