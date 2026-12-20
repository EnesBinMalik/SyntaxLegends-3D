import { useState, useCallback } from 'react';
import { CHARACTERS, type CharacterId, type CharacterSpec } from './data/characters';
import Header from './components/Header';
import HeroStage from './components/HeroStage';
import AbilityKitSection from './components/AbilityKitSection';
import RelicViewport from './components/RelicViewport';
import CharacterGallery from './components/CharacterGallery';
import ComparisonSection from './components/ComparisonSection';
import UniverseSection from './components/UniverseSection';
import LightboxModal from './components/LightboxModal';

export default function App() {
  const [activeId, setActiveId] = useState<CharacterId>('pyro-ai');
  const [burstCounter, setBurstCounter] = useState(0);
  const [lightboxChar, setLightboxChar] = useState<CharacterSpec | null>(null);

  const activeCharacter =
    CHARACTERS.find((c) => c.id === activeId) ?? CHARACTERS[0];

  const handleJumpTo3D = useCallback(() => {
    document.getElementById('silah-atolyesi')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handlePreviewAbilityIn3D = useCallback(() => {
    setBurstCounter((c) => c + 1);
    document.getElementById('silah-atolyesi')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#07080B] text-[#F1F5F9]">
      <Header onJumpTo3D={handleJumpTo3D} />

      <main>
        <HeroStage
          activeCharacter={activeCharacter}
          onSelectCharacter={setActiveId}
          onOpenLightbox={setLightboxChar}
          onJumpTo3D={handleJumpTo3D}
        />

        <AbilityKitSection
          activeCharacter={activeCharacter}
          onPreviewIn3D={handlePreviewAbilityIn3D}
        />

        <RelicViewport
          activeCharacter={activeCharacter}
          onSelectCharacter={setActiveId}
          burstCounter={burstCounter}
          onTriggerBurst={() => setBurstCounter((c) => c + 1)}
        />

        <CharacterGallery
          activeId={activeId}
          onSelectCharacter={setActiveId}
          onOpenLightbox={setLightboxChar}
        />

        <ComparisonSection />

        <UniverseSection />
      </main>

      <LightboxModal
        character={lightboxChar}
        onClose={() => setLightboxChar(null)}
      />
    </div>
  );
}
