import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { CharacterSpec } from '../data/characters';

interface LightboxModalProps {
  character: CharacterSpec | null;
  onClose: () => void;
}

export default function LightboxModal({ character, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!character) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [character, onClose]);

  if (!character) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050608]/95 p-4 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${character.codename} tam boy konsept görseli`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Kapat"
        className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#0F1219] text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className="grid max-h-[90vh] w-full max-w-5xl items-center gap-8 overflow-y-auto rounded-xl border border-white/12 bg-[#0B0E14] p-5 md:grid-cols-12 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-center overflow-hidden rounded-lg bg-[#07080B] md:col-span-6">
          <img
            src={character.image}
            alt={`${character.codename} tam boy 3D tasarım`}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-full object-contain"
          />
        </div>

        <div className="space-y-4 md:col-span-6">
          <p className="font-mono text-xs text-slate-400">
            {character.index} · {character.technology}
          </p>
          <h3 className="font-display text-4xl font-bold text-white md:text-5xl">
            {character.codename}
          </h3>
          <p className="text-base font-medium" style={{ color: character.accent }}>
            {character.epithet}
          </p>

          <div className="space-y-3 border-t border-white/8 pt-4 text-sm leading-relaxed text-slate-300">
            <p>
              <span className="font-semibold text-white">Silüet: </span>
              {character.silhouette}
            </p>
            <p>
              <span className="font-semibold text-white">Zırh: </span>
              {character.armor}
            </p>
            <p>
              <span className="font-semibold text-white">Vizör: </span>
              {character.headVisor}
            </p>
            <p>
              <span className="font-semibold text-white">Ekipman: </span>
              {character.weaponDescription}
            </p>
            <p>
              <span className="font-semibold text-white">Render Standardı: </span>
              {character.renderStandards}
            </p>
          </div>

          <p className="pt-2 text-xs text-slate-500">
            Tasarım Sahibi: {character.creator} · {character.universe}
          </p>
        </div>
      </div>
    </div>
  );
}
