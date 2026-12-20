import { UNIVERSE_INFO } from '../data/characters';

export default function UniverseSection() {
  return (
    <section
      id="evren"
      className="border-t border-white/8 bg-[#07080B] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-slate-400">
              06. Evren &amp; Teknik Render Standartları
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
              {UNIVERSE_INFO.title}
            </h2>
            <p className="mt-3 text-sm font-medium text-slate-300">
              İmza &amp; Tasarım Sahibi: {UNIVERSE_INFO.creator}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <p className="text-base leading-relaxed text-slate-300">
              {UNIVERSE_INFO.description}
            </p>

            <div className="grid gap-6 border-t border-white/8 pt-6 sm:grid-cols-3">
              <div>
                <h3 className="text-sm font-semibold text-white">PBR Materyal Sistemi</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Karbon-fiber dokular, ısı aşınmalı bakır zırh plakaları, cam/kristal kırılmaları
                  ve mikroskobik silikon işlemci devreleri fiziksel tabanlı yansımalarla üretildi.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Üç Noktalı Aydınlatma</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Sıcak ana ışık, soğuk gökyüzü dolgu ve karaktere özel renk sıcaklıklı kenar
                  ışıklarıyla her silüet koyu stüdyo zemininden keskin biçimde ayrıştırıldı.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Özgün Mimariler</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Python, Rust, JavaScript (V8), Dart/Flutter ve C/C++ prensipleri yalnızca görsel
                  tema değil, doğrudan karakterlerin yetenek kitlerine ve oynanış rollerine işlendi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mx-auto mt-16 max-w-[1380px] border-t border-white/8 px-6 pt-8 md:px-10">
        <div className="flex flex-col items-start justify-between gap-4 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © 2026 {UNIVERSE_INFO.creator} · {UNIVERSE_INFO.title} Orijinal Oyun Evreni
          </p>
          <p>PYRO-AI · RUST-TITAN · V8-SPECTRE · FLUTTER-VALKYRIE · C-PRIME</p>
        </div>
      </footer>
    </section>
  );
}
