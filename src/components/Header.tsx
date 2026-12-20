interface HeaderProps {
  onJumpTo3D: () => void;
}

export default function Header({ onJumpTo3D }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#07080B]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#hero"
          className="font-display text-2xl font-bold tracking-wide text-white whitespace-nowrap shrink-0"
        >
          Syntax Legends 3D
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-400 md:flex">
          <a
            href="#hero"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            Vitrin
          </a>
          <a
            href="#yetenekler"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            Yetenekler
          </a>
          <a
            href="#galeri"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            Karakterler
          </a>
          <a
            href="#karsilastirma"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            Karşılaştırma
          </a>
          <a
            href="#evren"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            Evren
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onJumpTo3D}
          className="whitespace-nowrap shrink-0 rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#07080B] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          3D İnceleme
        </button>
      </div>
    </header>
  );
}
