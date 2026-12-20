import { useState } from 'react';
import { CHARACTERS, type CharacterId, type RoleProfile } from '../data/characters';

const AXES: { key: keyof RoleProfile; label: string }[] = [
  { key: 'saldiri', label: 'Saldırı' },
  { key: 'savunma', label: 'Savunma' },
  { key: 'hiz', label: 'Hız' },
  { key: 'kontrol', label: 'Kontrol' },
  { key: 'destek', label: 'Destek' },
];

function buildRadarPoints(profile: RoleProfile, cx: number, cy: number, maxR: number): string {
  return AXES.map((axis, i) => {
    const angle = (Math.PI * 2 * i) / AXES.length - Math.PI / 2;
    const value = profile[axis.key] / 100;
    const x = cx + Math.cos(angle) * maxR * value;
    const y = cy + Math.sin(angle) * maxR * value;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
}

export default function ComparisonSection() {
  const [leftId, setLeftId] = useState<CharacterId>('pyro-ai');
  const [rightId, setRightId] = useState<CharacterId>('rust-titan');

  const leftChar = CHARACTERS.find((c) => c.id === leftId) ?? CHARACTERS[0];
  const rightChar = CHARACTERS.find((c) => c.id === rightId) ?? CHARACTERS[1];

  const cx = 170;
  const cy = 160;
  const maxR = 112;

  return (
    <section
      id="karsilastirma"
      className="border-t border-white/8 bg-[#090B10] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-slate-400">
              05. Rol Profili &amp; Teknik Kıyaslama
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Karakter Karşılaştırma
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Birinci karakter"
              value={leftId}
              onChange={(e) => setLeftId(e.target.value as CharacterId)}
              className="rounded-md border border-white/14 bg-[#11151E] px-3 py-2 text-xs font-medium text-white outline-none focus-visible:border-white/40"
            >
              {CHARACTERS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.index} · {c.codename}
                </option>
              ))}
            </select>

            <span className="text-xs text-slate-500">ile</span>

            <select
              aria-label="İkinci karakter"
              value={rightId}
              onChange={(e) => setRightId(e.target.value as CharacterId)}
              className="rounded-md border border-white/14 bg-[#11151E] px-3 py-2 text-xs font-medium text-white outline-none focus-visible:border-white/40"
            >
              {CHARACTERS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.index} · {c.codename}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          {/* SVG Role Radar Chart */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/8 bg-[#0C0F16] p-6 lg:col-span-5">
            <svg
              viewBox="0 0 340 320"
              className="h-[290px] w-full max-w-[340px]"
              role="img"
              aria-label={`${leftChar.codename} ve ${rightChar.codename} rol profili karşılaştırması`}
            >
              {/* Concentric pentagon grid rings */}
              {[0.25, 0.5, 0.75, 1].map((scale) => {
                const pts = AXES.map((_, i) => {
                  const a = (Math.PI * 2 * i) / AXES.length - Math.PI / 2;
                  return `${(cx + Math.cos(a) * maxR * scale).toFixed(1)},${(
                    cy + Math.sin(a) * maxR * scale
                  ).toFixed(1)}`;
                }).join(' ');
                return (
                  <polygon
                    key={scale}
                    points={pts}
                    fill="none"
                    stroke="rgba(255,255,255,0.09)"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Radial axis spokes & labels */}
              {AXES.map((axis, i) => {
                const a = (Math.PI * 2 * i) / AXES.length - Math.PI / 2;
                const x2 = cx + Math.cos(a) * maxR;
                const y2 = cy + Math.sin(a) * maxR;
                const lx = cx + Math.cos(a) * (maxR + 24);
                const ly = cy + Math.sin(a) * (maxR + 20);
                return (
                  <g key={axis.key}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={x2}
                      y2={y2}
                      stroke="rgba(255,255,255,0.09)"
                      strokeWidth="1"
                    />
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#94a3b8"
                      fontSize="11"
                    >
                      {axis.label}
                    </text>
                  </g>
                );
              })}

              {/* Left Character Polygon */}
              <polygon
                points={buildRadarPoints(leftChar.profile, cx, cy, maxR)}
                fill={leftChar.accent}
                fillOpacity="0.18"
                stroke={leftChar.accent}
                strokeWidth="2"
              />

              {/* Right Character Polygon */}
              <polygon
                points={buildRadarPoints(rightChar.profile, cx, cy, maxR)}
                fill={rightChar.accent}
                fillOpacity="0.18"
                stroke={rightChar.accent}
                strokeWidth="2"
              />
            </svg>

            <div className="mt-2 flex items-center gap-6 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: leftChar.accent }}
                />
                <span>{leftChar.codename}</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: rightChar.accent }}
                />
                <span>{rightChar.codename}</span>
              </div>
            </div>
          </div>

          {/* Structured specification comparison table */}
          <div className="overflow-x-auto rounded-xl border border-white/8 bg-[#0C0F16] lg:col-span-7">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="border-b border-white/10 text-xs text-slate-400">
                <tr>
                  <th className="px-5 py-4 font-medium">Özellik</th>
                  <th className="px-5 py-4 font-semibold" style={{ color: leftChar.accent }}>
                    {leftChar.codename}
                  </th>
                  <th className="px-5 py-4 font-semibold" style={{ color: rightChar.accent }}>
                    {rightChar.codename}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/6 text-slate-300">
                <tr>
                  <td className="px-5 py-3.5 text-xs text-slate-400">Teknoloji</td>
                  <td className="px-5 py-3.5">{leftChar.shortTech}</td>
                  <td className="px-5 py-3.5">{rightChar.shortTech}</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 text-xs text-slate-400">Savaş Rolü</td>
                  <td className="px-5 py-3.5">{leftChar.roleTitle}</td>
                  <td className="px-5 py-3.5">{rightChar.roleTitle}</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 text-xs text-slate-400">Menzil</td>
                  <td className="px-5 py-3.5">{leftChar.rangeLabel}</td>
                  <td className="px-5 py-3.5">{rightChar.rangeLabel}</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 text-xs text-slate-400">İmza Ekipman</td>
                  <td className="px-5 py-3.5">{leftChar.signatureGear}</td>
                  <td className="px-5 py-3.5">{rightChar.signatureGear}</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 text-xs text-slate-400">Pasif Yetenek</td>
                  <td className="px-5 py-3.5 font-medium text-white">
                    {leftChar.abilities[0].name}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-white">
                    {rightChar.abilities[0].name}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 text-xs text-slate-400">Ulti Yeteneği</td>
                  <td className="px-5 py-3.5 font-medium text-white">
                    {leftChar.abilities[3].name}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-white">
                    {rightChar.abilities[3].name}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
