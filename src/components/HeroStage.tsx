import { Maximize2, ArrowDownRight } from 'lucide-react';
import { CHARACTERS, UNIVERSE_INFO, type CharacterId, type CharacterSpec } from '../data/characters';

interface HeroStageProps {
  activeCharacter: CharacterSpec;
  onSelectCharacter: (id: CharacterId) => void;
  onOpenLightbox: (char: CharacterSpec) => void;
  onJumpTo3D: () => void;
}

export default function HeroStage({
  activeCharacter,
  onSelectCharacter,
  onOpenLightbox,
  onJumpTo3D,
}: HeroStageProps) {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#07080B]">
      {/* Subtle dynamic ambient accent glow tied to selected legend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[560px] w-[560px] rounded-full opacity-18 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: activeCharacter.accent }}
      />

      <div className="mx-auto max-w-[1380px] px-6 pt-10 pb-10 md:px-10 lg:pt-12">
        {/* Split Hero Grid */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-slate-400">
                {UNIVERSE_INFO.subtitle}
                <span className="mx-2 text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono">{activeCharacter.index} / 05</span>
              </p>

              <h1
                key={activeCharacter.id}
                className="animate-panel-in mt-4 font-display text-[clamp(3.25rem,7vw,5.75rem)] font-bold leading-[0.94] tracking-tight text-white"
              >
                {activeCharacter.codename}
              </h1>

              <p
                className="mt-3 text-lg font-medium md:text-xl"
                style={{ color: activeCharacter.accent }}
              >
                {activeCharacter.epithet}
              </p>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 md:text-[15px]">
                {activeCharacter.silhouette}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/8 pt-5 text-sm leading-relaxed text-slate-400">
                <p>
                  <span className="font-medium text-slate-200">Zırh &amp; Kıyafet: </span>
                  {activeCharacter.armor}
                </p>
                <p>
                  <span className="font-medium text-slate-200">Kafa &amp; Vizör: </span>
                  {activeCharacter.headVisor}
                </p>
                <p>
                  <span className="font-medium text-slate-200">İmza Ekipman: </span>
                  {activeCharacter.weaponDescription}
                </p>
              </div>

              {/* Material color swatches (unboxed labels) */}
              <div className="mt-6 flex flex-wrap items-center gap-5">
                {activeCharacter.paletteLabels.map((swatch) => (
                  <div key={swatch.name} className="flex items-center gap-2 text-xs text-slate-400">
                    <span
                      className="h-3 w-3 rounded-sm border border-white/15"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span>{swatch.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onJumpTo3D}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md px-5 py-2.5 text-sm font-semibold text-[#07080B] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                style={{ backgroundColor: activeCharacter.accent }}
              >
                <span>Ekipmanı 3D İncele</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenLightbox(activeCharacter)}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-white/14 bg-white/4 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <Maximize2 className="h-4 w-4" />
                <span>Tam Boy Konsept</span>
              </button>
            </div>
          </div>

          {/* Right Full-Body 3D Concept Art Container */}
          <div className="relative flex flex-col justify-end overflow-hidden rounded-xl border border-white/10 bg-[#090B10] lg:col-span-6 lg:min-h-[600px]">
            <img
              key={activeCharacter.image}
              src={activeCharacter.image}
              alt={`${activeCharacter.codename} — ${activeCharacter.epithet} 3D Karakter Konsepti`}
              referrerPolicy="no-referrer"
              onClick={() => onOpenLightbox(activeCharacter)}
              className="animate-panel-in h-[460px] w-full cursor-zoom-in object-contain object-bottom md:h-[580px] lg:h-[640px]"
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090B10] via-[#090B10]/45 to-transparent" />

            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between text-xs text-slate-300">
              <span className="font-mono text-slate-400">
                {activeCharacter.shortTech}
                <span className="mx-2 text-slate-600" aria-hidden="true">
                  ·
                </span>
                Unreal Engine 5 / PBR
              </span>
              <button
                type="button"
                onClick={() => onOpenLightbox(activeCharacter)}
                className="pointer-events-auto text-xs font-medium text-white underline-offset-4 hover:underline"
              >
                Büyüt
              </button>
            </div>
          </div>
        </div>

        {/* 5-Character Selector Strip */}
        <div className="mt-8 grid grid-cols-2 gap-2 border-t border-white/8 pt-5 sm:grid-cols-3 lg:grid-cols-5">
          {CHARACTERS.map((char) => {
            const isSelected = char.id === activeCharacter.id;
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => onSelectCharacter(char.id)}
                className={`group flex flex-col items-start rounded-lg border px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                  isSelected
                    ? 'border-white/22 bg-[#11151E]'
                    : 'border-white/6 bg-transparent hover:border-white/14 hover:bg-white/[0.02]'
                }`}
                style={
                  isSelected
                    ? { boxShadow: `inset 0 -2px 0 ${char.accent}` }
                    : undefined
                }
              >
                <span className="font-mono text-[11px] text-slate-500">
                  {char.index} · {char.shortTech}
                </span>
                <span
                  className={`mt-1 font-display text-xl font-semibold tracking-wide transition-colors ${
                    isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'
                  }`}
                >
                  {char.codename}
                </span>
                <span className="mt-0.5 text-xs text-slate-500">{char.archetype}</span>
              </button>
            );
          })}
        </div>

        {/* Full-width attribute strip below the hero split */}
        <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/8 pt-6 md:grid-cols-4">
          <div>
            <p className="text-xs text-slate-500">Oyun İçi Rol</p>
            <p className="mt-1 text-sm font-medium text-white">{activeCharacter.roleTitle}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Esinlenilen Teknoloji</p>
            <p className="mt-1 text-sm font-medium text-white">{activeCharacter.technology}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">İmza Ekipman</p>
            <p className="mt-1 text-sm font-medium text-white">{activeCharacter.signatureGear}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Tasarım Sahibi &amp; Evren</p>
            <p className="mt-1 text-sm font-medium text-white">
              {activeCharacter.creator} · {activeCharacter.rangeLabel}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
