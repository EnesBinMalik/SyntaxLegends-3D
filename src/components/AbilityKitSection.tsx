import { useState } from 'react';
import { Play } from 'lucide-react';
import type { CharacterSpec } from '../data/characters';

interface AbilityKitSectionProps {
  activeCharacter: CharacterSpec;
  onPreviewIn3D: () => void;
}

export default function AbilityKitSection({
  activeCharacter,
  onPreviewIn3D,
}: AbilityKitSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(3); // Default focus on Ultimate
  const currentAbility =
    activeCharacter.abilities[selectedIndex] ?? activeCharacter.abilities[0];

  return (
    <section
      id="yetenekler"
      className="border-t border-white/8 bg-[#07080B] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-slate-400">
              02. Oyun İçi Özellikler &amp; Yetenek Kiti · {activeCharacter.codename}
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Yetenek Mimarisi
            </h2>
          </div>

          <button
            type="button"
            onClick={onPreviewIn3D}
            className="inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-md border border-white/14 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <Play className="h-3.5 w-3.5" style={{ color: activeCharacter.accent }} />
            <span>3D Sahnede Efekti Önizle</span>
          </button>
        </div>

        {/* 4-column editorial ability cards */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {activeCharacter.abilities.map((ability, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={ability.name}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`flex h-full flex-col justify-between rounded-xl border p-6 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                  isSelected
                    ? 'border-white/24 bg-[#11151E]'
                    : 'border-white/8 bg-[#0C0F16] hover:border-white/16'
                }`}
                style={
                  isSelected
                    ? { boxShadow: `inset 0 2px 0 ${activeCharacter.accent}` }
                    : undefined
                }
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">{ability.slot}</span>
                    <span
                      className="font-mono font-medium"
                      style={{ color: isSelected ? activeCharacter.accent : '#64748b' }}
                    >
                      [{ability.keyBind}]
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-wide text-white">
                    {ability.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {ability.summary}
                  </p>
                </div>

                <p className="mt-6 border-t border-white/8 pt-3 text-xs text-slate-400">
                  {ability.tacticalNote}
                </p>
              </button>
            );
          })}
        </div>

        {/* Focused tactical detail strip */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-white/8 bg-[#0C0F16] p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs text-slate-400">
              Seçili Yetenek · {currentAbility.slot} ({currentAbility.keyBind})
            </p>
            <p className="mt-1 text-base font-semibold text-white">
              {currentAbility.name}
              <span className="mx-2 text-slate-600" aria-hidden="true">
                —
              </span>
              <span className="text-sm font-normal text-slate-300">
                {currentAbility.tacticalNote}
              </span>
            </p>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-slate-400">
            {activeCharacter.renderStandards}
          </p>
        </div>
      </div>
    </section>
  );
}
