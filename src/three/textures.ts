import * as THREE from 'three';

function createCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(256);
  const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 124);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.36)');
  grad.addColorStop(0.8, 'rgba(0, 0, 0, 0.08)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createCarbonFiberTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(256);
  ctx.fillStyle = '#0e1422';
  ctx.fillRect(0, 0, 256, 256);

  const step = 16;
  for (let y = 0; y < 256; y += step) {
    for (let x = 0; x < 256; x += step) {
      const parity = ((x + y) / step) % 2 === 0;
      ctx.fillStyle = parity ? '#162038' : '#0b101b';
      ctx.fillRect(x, y, step, step);
      ctx.fillStyle = parity ? 'rgba(96, 165, 250, 0.09)' : 'rgba(255, 255, 255, 0.03)';
      ctx.fillRect(x + 2, y + 2, step - 4, step / 2 - 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createHexShieldTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512);
  ctx.fillStyle = '#1b110c';
  ctx.fillRect(0, 0, 512, 512);

  const r = 26;
  const h = Math.sqrt(3) * r;
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.78)';
  ctx.lineWidth = 2;

  for (let row = -1; row < 512 / h + 2; row++) {
    for (let col = -1; col < 512 / (r * 1.5) + 2; col++) {
      const cx = col * r * 1.5;
      const cy = row * h + (col % 2 === 0 ? 0 : h / 2);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI / 3) * i;
        const px = cx + r * 0.88 * Math.cos(ang);
        const py = cy + r * 0.88 * Math.sin(ang);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();

      if ((row + col) % 3 === 0) {
        ctx.fillStyle = 'rgba(224, 109, 50, 0.22)';
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createSiliconCircuitTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512);
  ctx.fillStyle = '#0c172a';
  ctx.fillRect(0, 0, 512, 512);

  // Fine grid lines
  ctx.strokeStyle = 'rgba(96, 165, 250, 0.16)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Golden PCB circuit pathways
  ctx.strokeStyle = '#d4a543';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 28; i++) {
    const startX = ((i * 73) % 480) + 16;
    const startY = ((i * 41) % 480) + 16;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    const midX = startX + (i % 2 === 0 ? 64 : -48);
    ctx.lineTo(midX, startY);
    ctx.lineTo(midX + (i % 3 === 0 ? 32 : -32), startY + (i % 2 === 0 ? 48 : -48));
    ctx.stroke();

    ctx.fillStyle = i % 3 === 0 ? '#60a5fa' : '#eab308';
    ctx.beginPath();
    ctx.arc(startX, startY, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Center silicon die frame
  ctx.strokeStyle = 'rgba(203, 213, 225, 0.7)';
  ctx.lineWidth = 4;
  ctx.strokeRect(176, 176, 160, 160);
  ctx.fillStyle = 'rgba(59, 130, 246, 0.22)';
  ctx.fillRect(190, 190, 132, 132);

  // Micro pins around the die
  ctx.fillStyle = '#e2b955';
  for (let p = 188; p <= 324; p += 12) {
    ctx.fillRect(p, 166, 6, 8);
    ctx.fillRect(p, 338, 6, 8);
    ctx.fillRect(166, p, 8, 6);
    ctx.fillRect(338, p, 8, 6);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createPedestalRingTexture(accentHex: string, maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512);
  ctx.clearRect(0, 0, 512, 512);

  const cx = 256;
  const cy = 256;

  // Concentric technical hairline rings
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1.5;
  [120, 168, 218, 236].forEach((radius) => {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Accent degree ticks
  ctx.strokeStyle = accentHex;
  for (let i = 0; i < 72; i++) {
    const ang = (i / 72) * Math.PI * 2;
    const inner = i % 6 === 0 ? 196 : 206;
    const outer = 216;
    ctx.lineWidth = i % 6 === 0 ? 2.5 : 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
    ctx.lineTo(cx + Math.cos(ang) * outer, cy + Math.sin(ang) * outer);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}
