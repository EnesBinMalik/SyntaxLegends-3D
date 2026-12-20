import { Maximize2 } from 'lucide-react';
import { CHARACTERS, type CharacterId, type CharacterSpec } from '../data/characters';

interface CharacterGalleryProps {
  activeId: CharacterId;
  onSelectCharacter: (id: CharacterId) => void;
  onOpenLightbox: (char: CharacterSpec) => void;
}

export default function CharacterGallery({
  activeId,
  onSelectCharacter,
  onOpenLightbox,
}: CharacterGalleryProps) {
  return (
    <section
      id="galeri"
      className="border-t border-white/8 bg-[#07080B] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-slate-400">
              04. Tam Kadro · 5 Orijinal 3D Konsept
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Karakter Arşivi
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Herhangi bir karakteri sahneye taşıyabilir veya tam ekran yüksek çözünürlüklü konsept
            görselini açabilirsiniz.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {CHARACTERS.map((char) => {
            const isActive = char.id === activeId;
            return (
              <article
                key={char.id}
                className={`group flex flex-col overflow-hidden rounded-xl border transition-colors ${
                  isActive
                    ? 'border-white/25 bg-[#11151E]'
                    : 'border-white/8 bg-[#0B0D13] hover:border-white/18'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(char)}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#090B10] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <img
                    src={char.image}
                    alt={`${char.codename} — ${char.epithet}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090B10]/90 to-transparent" />
                  <span className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#090B10]/75 text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="font-mono text-[11px] text-slate-500">
                      {char.index} · {char.shortTech}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold tracking-wide text-white">
                      {char.codename}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">{char.archetype}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCharacter(char.id);
                        document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="font-medium transition-colors hover:text-white"
                      style={{ color: isActive ? char.accent : '#cbd5e1' }}
                    >
                      {isActive ? 'Aktif Sahne' : 'Sahneye Al'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(char)}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      İncele
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
