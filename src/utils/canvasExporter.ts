import { NeonAppDef } from '../data/apps';

export const WALLPAPER_ASSET_URL = '/src/assets/images/neon_horizon_wallpaper_1795899040769.jpg';
export const ALBUM_ART_ASSET_URL = '/src/assets/images/horizon_drift_cover_1795899042103.jpg';

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export async function renderAppIconDataUrl(app: NeonAppDef, size = 512): Promise<string> {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Deep dark outer canvas for Apple Shortcuts full-bleed square icon
  ctx.fillStyle = '#070912';
  ctx.fillRect(0, 0, size, size);

  // Ambient neon radial aura behind icon
  const aura = ctx.createRadialGradient(
    size * 0.5,
    size * 0.5,
    size * 0.1,
    size * 0.5,
    size * 0.5,
    size * 0.55
  );
  aura.addColorStop(0, app.glowColor);
  aura.addColorStop(1, 'rgba(7, 9, 18, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, size, size);

  // Inner squircle icon tile
  const pad = size * 0.08;
  const tileSize = size - pad * 2;
  const cornerRadius = tileSize * 0.24;

  ctx.save();
  drawRoundedRectPath(ctx, pad, pad, tileSize, tileSize, cornerRadius);
  const grad = ctx.createLinearGradient(pad, pad, pad + tileSize, pad + tileSize);
  grad.addColorStop(0, app.gradientStart);
  grad.addColorStop(1, app.gradientEnd);
  ctx.fillStyle = grad;
  ctx.fill();

  // Top specular highlight
  ctx.lineWidth = size * 0.012;
  ctx.strokeStyle = 'rgba(255,255,255,0.32)';
  ctx.stroke();
  ctx.restore();

  // Draw crisp glyph inside
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.fillStyle = '#ffffff';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const cx = size / 2;
  const cy = size / 2;
  const s = size * 0.22;

  switch (app.glyph) {
    case 'home': {
      ctx.lineWidth = size * 0.042;
      ctx.beginPath();
      ctx.moveTo(cx - s, cy - s * 0.1);
      ctx.lineTo(cx, cy - s * 0.95);
      ctx.lineTo(cx + s, cy - s * 0.1);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.72, cy + s * 0.05);
      ctx.lineTo(cx - s * 0.72, cy + s * 0.85);
      ctx.lineTo(cx + s * 0.72, cy + s * 0.85);
      ctx.lineTo(cx + s * 0.72, cy + s * 0.05);
      ctx.stroke();
      break;
    }
    case 'play': {
      ctx.lineWidth = size * 0.04;
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.95, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.28, cy - s * 0.42);
      ctx.lineTo(cx + s * 0.48, cy);
      ctx.lineTo(cx - s * 0.28, cy + s * 0.42);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'card': {
      ctx.lineWidth = size * 0.042;
      drawRoundedRectPath(ctx, cx - s, cy - s * 0.68, s * 2, s * 1.36, size * 0.035);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - s, cy - s * 0.15);
      ctx.lineTo(cx + s, cy - s * 0.15);
      ctx.stroke();
      break;
    }
    case 'clock': {
      ctx.lineWidth = size * 0.042;
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.95, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy - s * 0.55);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + s * 0.45, cy + s * 0.25);
      ctx.stroke();
      break;
    }
    case 'globe': {
      ctx.lineWidth = size * 0.038;
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.95, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, s * 0.45, s * 0.95, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.95, cy);
      ctx.lineTo(cx + s * 0.95, cy);
      ctx.stroke();
      break;
    }
    case 'bubble':
    case 'bubble-lines': {
      ctx.lineWidth = size * 0.042;
      drawRoundedRectPath(ctx, cx - s * 0.95, cy - s * 0.72, s * 1.9, s * 1.32, size * 0.06);
      ctx.stroke();
      if (app.glyph === 'bubble-lines') {
        ctx.beginPath();
        ctx.moveTo(cx - s * 0.5, cy - s * 0.2);
        ctx.lineTo(cx + s * 0.5, cy - s * 0.2);
        ctx.moveTo(cx - s * 0.5, cy + s * 0.15);
        ctx.lineTo(cx + s * 0.25, cy + s * 0.15);
        ctx.stroke();
      }
      break;
    }
    case 'photos-badge': {
      ctx.lineWidth = size * 0.04;
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.85, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = `800 ${Math.round(size * 0.22)}px Outfit, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('1', cx, cy + size * 0.015);
      break;
    }
    case 'cloud': {
      ctx.lineWidth = size * 0.042;
      ctx.beginPath();
      ctx.arc(cx - s * 0.2, cy + s * 0.05, s * 0.52, Math.PI * 0.5, Math.PI * 1.65);
      ctx.arc(cx + s * 0.22, cy - s * 0.1, s * 0.58, Math.PI * 1.1, Math.PI * 0.15);
      ctx.arc(cx + s * 0.45, cy + s * 0.2, s * 0.4, Math.PI * 1.5, Math.PI * 0.5);
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case 'calendar-28': {
      ctx.font = `800 ${Math.round(size * 0.36)}px Outfit, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('28', cx, cy + size * 0.02);
      break;
    }
    case 'notes-lines': {
      ctx.lineWidth = size * 0.038;
      drawRoundedRectPath(ctx, cx - s * 0.72, cy - s * 0.88, s * 1.44, s * 1.76, size * 0.03);
      ctx.stroke();
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(cx - s * 0.4, cy + i * s * 0.36);
        ctx.lineTo(cx + s * 0.4, cy + i * s * 0.36);
        ctx.stroke();
      }
      break;
    }
    case 'grid-dots': {
      const r = size * 0.038;
      const gap = s * 0.62;
      for (let gx = -1; gx <= 1; gx++) {
        for (let gy = -1; gy <= 1; gy++) {
          ctx.beginPath();
          ctx.arc(cx + gx * gap, cy + gy * gap, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }
    case 'waveform': {
      ctx.lineWidth = size * 0.044;
      const heights = [0.35, 0.75, 1.0, 0.55, 0.85, 0.4];
      const step = (s * 1.7) / (heights.length - 1);
      heights.forEach((h, idx) => {
        const x = cx - s * 0.85 + idx * step;
        const barH = s * h;
        ctx.beginPath();
        ctx.moveTo(x, cy - barH * 0.6);
        ctx.lineTo(x, cy + barH * 0.6);
        ctx.stroke();
      });
      break;
    }
    case 'phone': {
      ctx.lineWidth = size * 0.044;
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.85, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx - s * 0.55, cy + s * 0.15, s * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + s * 0.55, cy + s * 0.15, s * 0.25, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'vortex': {
      ctx.lineWidth = size * 0.036;
      for (let ring = 0; ring < 3; ring++) {
        ctx.beginPath();
        ctx.arc(cx, cy, s * (0.3 + ring * 0.32), ring * 0.8, Math.PI * 1.65 + ring * 0.8);
        ctx.stroke();
      }
      break;
    }
    case 'gear': {
      ctx.lineWidth = size * 0.042;
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.45, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * s * 0.65, cy + Math.sin(angle) * s * 0.65);
        ctx.lineTo(cx + Math.cos(angle) * s * 0.95, cy + Math.sin(angle) * s * 0.95);
        ctx.stroke();
      }
      break;
    }
  }
  ctx.restore();

  return canvas.toDataURL('image/png');
}

export async function renderWallpaperDataUrl(width = 1170, height = 2532): Promise<string> {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Base obsidian gradient
  const baseGrad = ctx.createLinearGradient(0, 0, width, height);
  baseGrad.addColorStop(0, '#04050b');
  baseGrad.addColorStop(0.5, '#070917');
  baseGrad.addColorStop(1, '#04050a');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Try loading the generated high-res wallpaper asset
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = WALLPAPER_ASSET_URL;
    });
    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;
    let drawW = width;
    let drawH = height;
    let offsetX = 0;
    let offsetY = 0;
    if (imgRatio > canvasRatio) {
      drawH = height;
      drawW = height * imgRatio;
      offsetX = -(drawW - width) / 2;
    } else {
      drawW = width;
      drawH = width / imgRatio;
      offsetY = -(drawH - height) / 2;
    }
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  } catch {
    // Procedural luminous fluid wave ribbons fallback
    const waves = [
      { c1: 'rgba(14, 165, 233, 0.55)', c2: 'rgba(139, 92, 246, 0.45)', y: height * 0.32, amp: 240 },
      { c1: 'rgba(217, 70, 239, 0.5)', c2: 'rgba(249, 115, 22, 0.45)', y: height * 0.58, amp: 280 },
      { c1: 'rgba(59, 130, 246, 0.48)', c2: 'rgba(236, 72, 153, 0.42)', y: height * 0.78, amp: 200 },
    ];
    waves.forEach((w, idx) => {
      const g = ctx.createLinearGradient(0, w.y - w.amp, width, w.y + w.amp);
      g.addColorStop(0, w.c1);
      g.addColorStop(1, w.c2);
      ctx.strokeStyle = g;
      ctx.lineWidth = 140 - idx * 24;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-100, w.y + w.amp * 0.5);
      ctx.bezierCurveTo(
        width * 0.3,
        w.y - w.amp,
        width * 0.7,
        w.y + w.amp,
        width + 100,
        w.y - w.amp * 0.4
      );
      ctx.stroke();
    });
  }

  return canvas.toDataURL('image/png');
}

export function triggerDataUrlDownload(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
