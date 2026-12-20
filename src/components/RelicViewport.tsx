import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw, Sparkles, Pause, Play } from 'lucide-react';
import { CHARACTERS, type CharacterId, type CharacterSpec } from '../data/characters';
import { buildCharacterRelic, type RelicRig } from '../three/buildRelic';
import { createContactShadowTexture, createPedestalRingTexture } from '../three/textures';

type LightingPreset = 'studio' | 'cinematic' | 'neutral';

interface RelicViewportProps {
  activeCharacter: CharacterSpec;
  onSelectCharacter: (id: CharacterId) => void;
  burstCounter: number;
  onTriggerBurst: () => void;
}

const _targetPos = new THREE.Vector3();

export default function RelicViewport({
  activeCharacter,
  onSelectCharacter,
  burstCounter,
  onTriggerBurst,
}: RelicViewportProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [explodeAmount, setExplodeAmount] = useState(0);
  const [lighting, setLighting] = useState<LightingPreset>('studio');
  const [autoRotate, setAutoRotate] = useState(true);
  const [dockOpen, setDockOpen] = useState(true);
  const [webglError, setWebglError] = useState(false);

  // Refs synced to the long-lived Three.js scene loop without tearing down WebGL
  const activeIdRef = useRef<CharacterId>(activeCharacter.id);
  const activeAccentRef = useRef<string>(activeCharacter.accent);
  const explodeTargetRef = useRef<number>(0);
  const lightingRef = useRef<LightingPreset>('studio');
  const autoRotateRef = useRef<boolean>(true);
  const burstRef = useRef<number>(0);
  const resetCamRef = useRef<() => void>(() => {});
  const swapRelicRef = useRef<(id: CharacterId, accent: string) => void>(() => {});
  const updateLightingRef = useRef<(mode: LightingPreset) => void>(() => {});

  useEffect(() => {
    explodeTargetRef.current = explodeAmount;
  }, [explodeAmount]);

  useEffect(() => {
    lightingRef.current = lighting;
    updateLightingRef.current(lighting);
  }, [lighting]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    if (activeIdRef.current !== activeCharacter.id) {
      activeIdRef.current = activeCharacter.id;
      activeAccentRef.current = activeCharacter.accent;
      swapRelicRef.current(activeCharacter.id, activeCharacter.accent);
    }
  }, [activeCharacter.id, activeCharacter.accent]);

  useEffect(() => {
    if (burstCounter > 0) {
      burstRef.current = 1.0;
    }
  }, [burstCounter]);

  // Keyboard shortcut 'H' to toggle controls dock
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'h' || e.key === 'H') {
        setDockOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL by renderer string
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#090b10');
    scene.fog = new THREE.FogExp2('#090b10', 0.065);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0.9, 2.35, 5.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.5, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 8.8;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minPolarAngle = 0.25;
    controls.update();

    // Cancel camera reset interpolation when user interacts
    let camResetActive = false;
    const defaultCamPos = new THREE.Vector3(0.9, 2.35, 5.2);
    const defaultTarget = new THREE.Vector3(0, 1.5, 0);
    controls.addEventListener('start', () => {
      camResetActive = false;
    });

    resetCamRef.current = () => {
      camResetActive = true;
    };

    // Three-point warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e293b, 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(4.5, 6.2, 4.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(activeAccentRef.current, 1.85);
    rimLight.position.set(-4.2, 3.8, -4.5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(activeAccentRef.current, 2.8, 9, 2);
    accentPoint.position.set(0, 1.8, 1.6);
    scene.add(accentPoint);

    updateLightingRef.current = (mode: LightingPreset) => {
      if (mode === 'studio') {
        hemiLight.intensity = 0.7;
        keyLight.intensity = 2.2;
        keyLight.color.setHex(0xfff1dc);
        rimLight.intensity = 1.85;
        renderer.toneMappingExposure = 1.15;
      } else if (mode === 'cinematic') {
        hemiLight.intensity = 0.35;
        keyLight.intensity = 1.45;
        keyLight.color.setHex(0xfde68a);
        rimLight.intensity = 2.8;
        renderer.toneMappingExposure = 1.05;
      } else {
        hemiLight.intensity = 1.05;
        keyLight.intensity = 1.9;
        keyLight.color.setHex(0xffffff);
        rimLight.intensity = 1.1;
        renderer.toneMappingExposure = 1.22;
      }
    };

    // Grounded obsidian pedestal & studio floor
    const floorGeo = new THREE.CircleGeometry(18, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0b0e14,
      roughness: 0.78,
      metalness: 0.25,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const pedestalMat = new THREE.MeshPhysicalMaterial({
      color: 0x11151d,
      roughness: 0.28,
      metalness: 0.78,
      clearcoat: 0.65,
    });
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.95, 0.22, 48), pedestalMat);
    pedestal.position.y = 0.11;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const shadowTex = createContactShadowTexture();
    const contactPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 3.4),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.55,
      })
    );
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = 0.23;
    scene.add(contactPlane);

    let ringTex = createPedestalRingTexture(activeAccentRef.current, maxAnisotropy);
    const ringMat = new THREE.MeshBasicMaterial({
      map: ringTex,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      opacity: 0.9,
    });
    const pedestalRing = new THREE.Mesh(new THREE.PlaneGeometry(3.35, 3.35), ringMat);
    pedestalRing.rotation.x = -Math.PI / 2;
    pedestalRing.position.y = 0.24;
    scene.add(pedestalRing);

    // Mount initial relic
    let currentRelic: RelicRig = buildCharacterRelic(
      activeIdRef.current,
      isSoftwareGl,
      maxAnisotropy
    );
    scene.add(currentRelic.group);

    let currentExplode = 0;

    swapRelicRef.current = (id: CharacterId, accent: string) => {
      scene.remove(currentRelic.group);
      currentRelic.dispose();
      currentRelic = buildCharacterRelic(id, isSoftwareGl, maxAnisotropy);
      scene.add(currentRelic.group);

      rimLight.color.set(accent);
      accentPoint.color.set(accent);

      const newRingTex = createPedestalRingTexture(accent, maxAnisotropy);
      ringMat.map = newRingTex;
      ringMat.needsUpdate = true;
      ringTex.dispose();
      ringTex = newRingTex;

      burstRef.current = 0.72;
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onContextRestored = () => {
      setWebglError(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Render loop with software WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync?.(sync);
          return;
        }
        const state = sync && gl.getSyncParameter?.(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync?.(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Decay kinetic ability burst
      if (burstRef.current > 0) {
        burstRef.current = Math.max(0, burstRef.current - dt * 0.72);
      }

      // Smooth damped exploded view
      currentExplode = THREE.MathUtils.damp(currentExplode, explodeTargetRef.current, 6.5, dt);
      for (const item of currentRelic.explodeTargets) {
        _targetPos.copy(item.basePos).addScaledVector(item.offset, currentExplode);
        item.object.position.copy(_targetPos);
      }

      // Gentle pedestal turntable rotation when enabled
      if (autoRotateRef.current && !isSoftwareGl) {
        currentRelic.group.rotation.y += dt * 0.28;
        pedestalRing.rotation.z -= dt * 0.14;
      }

      // Smooth camera reset damping
      if (camResetActive) {
        camera.position.lerp(defaultCamPos, 1 - Math.exp(-6 * dt));
        controls.target.lerp(defaultTarget, 1 - Math.exp(-6 * dt));
        if (camera.position.distanceTo(defaultCamPos) < 0.03) {
          camResetActive = false;
        }
      }

      accentPoint.intensity = 2.6 + burstRef.current * 4.5;
      currentRelic.animate(dt, elapsed, burstRef.current);

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      currentRelic.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      pedestal.geometry.dispose();
      pedestalMat.dispose();
      contactPlane.geometry.dispose();
      (contactPlane.material as THREE.Material).dispose();
      pedestalRing.geometry.dispose();
      ringMat.dispose();
      shadowTex.dispose();
      ringTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="silah-atolyesi"
      className="relative w-full border-t border-white/8 bg-[#090B10]"
    >
      <div className="mx-auto max-w-[1380px] px-6 pt-16 pb-6 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-mono text-slate-400">
              03. Etkileşimli 3D İnceleme · PBR Prosedürel Modelleme
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
              {activeCharacter.signatureGear}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            {activeCharacter.gearSubtitle} — Fare ile döndürün, tekerlek ile yakınlaştırın ve
            patlatılmış görünümle iç mekanik katmanları inceleyin.
          </p>
        </div>
      </div>

      {/* Unobstructed full-width WebGL Stage */}
      <div className="relative h-[560px] w-full overflow-hidden border-y border-white/8 bg-[#090B10] md:h-[640px]">
        {webglError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center">
            <img
              src={activeCharacter.image}
              alt={activeCharacter.codename}
              referrerPolicy="no-referrer"
              className="h-72 w-56 rounded-lg object-contain opacity-90"
            />
            <p className="text-sm text-slate-300">
              Tarayıcınızda WebGL desteği kullanılamıyor. Karakter ekipmanı önizleme görseli gösteriliyor.
            </p>
          </div>
        ) : (
          <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
        )}

        {/* Top-left minimal spec label (solid dark backing, no backdrop-filter over WebGL) */}
        <div className="pointer-events-none absolute top-5 left-5 z-10 border border-white/10 bg-[#090B10]/90 px-4 py-2.5">
          <p className="font-mono text-[11px] text-slate-400">
            {activeCharacter.index} · {activeCharacter.shortTech}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-white">{activeCharacter.codename}</p>
        </div>

        {/* Collapsible bottom dock (zero backdrop-filter for WebGL stability) */}
        <div
          className={`absolute bottom-5 left-1/2 z-20 w-[min(940px,94vw)] -translate-x-1/2 transition-transform duration-300 ease-out ${
            dockOpen ? 'translate-y-0' : 'translate-y-[calc(100%-30px)]'
          }`}
        >
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setDockOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-t-lg border border-b-0 border-white/12 bg-[#0F1219] px-4 py-1.5 text-[11px] font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              {dockOpen ? (
                <>
                  <ChevronDown className="h-3.5 w-3.5" />
                  <span>Kontrolleri Gizle</span>
                </>
              ) : (
                <>
                  <ChevronUp className="h-3.5 w-3.5" />
                  <span>Kontrolleri Göster</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-xl border border-white/12 bg-[#0F1219]/96 px-4 py-3.5 shadow-2xl md:px-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Relic selector buttons */}
              <div className="flex items-center gap-1 overflow-x-auto pb-0.5 md:pb-0">
                {CHARACTERS.map((char) => {
                  const isActive = char.id === activeCharacter.id;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => onSelectCharacter(char.id)}
                      className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                        isActive
                          ? 'bg-white/12 text-white'
                          : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                      }`}
                      style={
                        isActive
                          ? { boxShadow: `inset 0 -2px 0 ${char.accent}` }
                          : undefined
                      }
                    >
                      {char.codename}
                    </button>
                  );
                })}
              </div>

              {/* Action controls */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onTriggerBurst}
                  className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold text-[#07080B] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                  style={{ backgroundColor: activeCharacter.accent }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Efekti Çalıştır</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  title={autoRotate ? 'Döndürmeyi Durdur' : 'Otomatik Döndür'}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/12 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={() => resetCamRef.current()}
                  title="Kamerayı Sıfırla"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/12 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-3">
              {/* Exploded view slider */}
              <div className="flex min-w-[210px] flex-1 items-center gap-3">
                <label
                  htmlFor="explode-slider"
                  className="whitespace-nowrap shrink-0 text-[11px] font-medium text-slate-400"
                >
                  Patlatılmış Görünüm
                </label>
                <input
                  id="explode-slider"
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={explodeAmount}
                  onChange={(e) => setExplodeAmount(Number(e.target.value))}
                  className="codex-slider w-full max-w-[200px]"
                  style={{ '--slider-accent': activeCharacter.accent } as React.CSSProperties}
                />
                <span className="w-9 text-right font-mono text-[11px] tabular-nums text-slate-300">
                  {Math.round(explodeAmount * 100)}%
                </span>
              </div>

              {/* Lighting preset buttons */}
              <div className="flex items-center gap-1 rounded-md bg-white/5 p-0.5">
                {([
                  { id: 'studio', label: 'Stüdyo' },
                  { id: 'cinematic', label: 'Sinematik' },
                  { id: 'neutral', label: 'Nötr' },
                ] as { id: LightingPreset; label: string }[]).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setLighting(preset.id)}
                    className={`whitespace-nowrap shrink-0 rounded px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      lighting === preset.id
                        ? 'bg-white/14 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
