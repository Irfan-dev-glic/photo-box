import { FilterPresetId, FrameTemplate, PhotoSticker } from '../types/funcam';
import { FILTER_PRESETS } from '../data/content';

export function playBeep(frequency = 880, durationMs = 90) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000);
  } catch {
    // Audio playback blocked or unsupported
  }
}

export function playShutterSound() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const bufferSize = ctx.sampleRate * 0.08;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.value = 0.25;
    noise.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  } catch {
    // ignore
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number
) {
  const imgRatio = img.width / img.height;
  const targetRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgRatio > targetRatio) {
    sw = img.height * targetRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / targetRatio;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function drawStickerShape(ctx: CanvasRenderingContext2D, sticker: PhotoSticker) {
  ctx.save();
  ctx.translate(sticker.x, sticker.y);
  ctx.rotate((sticker.rotate * Math.PI) / 180);
  ctx.scale(sticker.scale, sticker.scale);

  ctx.fillStyle = sticker.color;
  ctx.strokeStyle = '#0A0A0A';
  ctx.lineWidth = 6;

  if (sticker.kind === 'star') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 64 : 26;
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (sticker.kind === 'heart') {
    ctx.beginPath();
    ctx.moveTo(0, 44);
    ctx.bezierCurveTo(-68, -4, -56, -54, 0, -20);
    ctx.bezierCurveTo(56, -54, 68, -4, 0, 44);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (sticker.kind === 'spark') {
    ctx.beginPath();
    ctx.moveTo(0, -68);
    ctx.quadraticCurveTo(8, -8, 68, 0);
    ctx.quadraticCurveTo(8, 8, 0, 68);
    ctx.quadraticCurveTo(-8, 8, -68, 0);
    ctx.quadraticCurveTo(-8, -8, 0, -68);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (sticker.kind === 'glasses') {
    ctx.fillRect(-66, -24, 54, 38);
    ctx.strokeRect(-66, -24, 54, 38);
    ctx.fillRect(12, -24, 54, 38);
    ctx.strokeRect(12, -24, 54, 38);
    ctx.fillRect(-12, -14, 24, 10);
  } else if (sticker.kind === 'film') {
    ctx.fillRect(-68, -32, 136, 64);
    ctx.strokeRect(-68, -32, 136, 64);
    ctx.fillStyle = '#0A0A0A';
    ctx.font = 'bold 26px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ISO 400', 0, 2);
  } else if (sticker.kind === 'crown') {
    ctx.beginPath();
    ctx.moveTo(-58, 36);
    ctx.lineTo(-58, -26);
    ctx.lineTo(-20, 6);
    ctx.lineTo(0, -42);
    ctx.lineTo(20, 6);
    ctx.lineTo(58, -26);
    ctx.lineTo(58, 36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

export async function renderPhotostripCanvas(params: {
  frame: FrameTemplate;
  photos: string[];
  filterId: FilterPresetId;
  stickers: PhotoSticker[];
  caption: string;
  mimeType?: 'image/png' | 'image/jpeg';
  quality?: number;
}): Promise<string> {
  const { frame, photos, filterId, stickers, caption, mimeType = 'image/png', quality = 0.92 } = params;
  const canvas = document.createElement('canvas');
  canvas.width = frame.canvas.width; // 1080
  canvas.height = frame.canvas.height; // 1920
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // 1. Background
  ctx.fillStyle = frame.bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (frame.artworkUrl) {
    const artwork = await loadImage(frame.artworkUrl).catch(() => null);
    if (artwork) ctx.drawImage(artwork, 0, 0, canvas.width, canvas.height);
  }

  // Film sprocket holes if film style
  if (frame.borderStyle === 'film') {
    ctx.fillStyle = '#0A0A0A';
    for (let y = 50; y < canvas.height - 40; y += 72) {
      ctx.fillRect(24, y, 34, 42);
      ctx.fillRect(canvas.width - 58, y, 34, 42);
    }
  }

  // Newspaper masthead if editorial style
  if (frame.borderStyle === 'editorial') {
    ctx.fillStyle = frame.textColor;
    ctx.fillRect(75, 190, 930, 6);
    ctx.fillRect(75, 206, 930, 3);
    ctx.font = 'bold 64px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(frame.badgeText || frame.title.toUpperCase(), canvas.width / 2, 155);
    ctx.font = 'bold 22px "Space Mono", monospace';
    ctx.fillText(`JAKARTA EDITION · ${new Date().toLocaleDateString('id-ID')}`, canvas.width / 2, 248);
  }

  // 2. Draw photos into slots
  const filterPreset = FILTER_PRESETS.find((f) => f.id === filterId) ?? FILTER_PRESETS[0];
  const loadedPhotos = await Promise.all(
    frame.slots.map((_, idx) => {
      const src = photos[idx % photos.length];
      return src ? loadImage(src).catch(() => null) : Promise.resolve(null);
    })
  );

  frame.slots.forEach((slot, idx) => {
    const img = loadedPhotos[idx];
    ctx.save();
    if (slot.rotate) {
      ctx.translate(slot.x + slot.w / 2, slot.y + slot.h / 2);
      ctx.rotate((slot.rotate * Math.PI) / 180);
      ctx.translate(-(slot.x + slot.w / 2), -(slot.y + slot.h / 2));
    }

    ctx.beginPath();
    if (frame.slotRadius && typeof ctx.roundRect === 'function') {
      ctx.roundRect(slot.x, slot.y, slot.w, slot.h, frame.slotRadius);
    } else {
      ctx.rect(slot.x, slot.y, slot.w, slot.h);
    }
    ctx.fillStyle = '#202026';
    ctx.fill();

    if (img) {
      ctx.save();
      ctx.clip();
      if ('filter' in ctx) ctx.filter = filterPreset.cssFilter;
      drawCoverImage(ctx, img, slot.x, slot.y, slot.w, slot.h);
      ctx.restore();
    }

    ctx.strokeStyle = frame.artworkUrl || frame.borderStyle === 'dashed' ? frame.accentColor : frame.textColor;
    ctx.lineWidth = frame.borderStyle === 'editorial' ? 4 : 6;
    if (frame.borderStyle === 'dashed') ctx.setLineDash([18, 12]);
    ctx.stroke();
    ctx.restore();
  });

  // 3. Optional custom transparent PNG overlay (drawn ABOVE photos)
  if (frame.overlayDataUrl) {
    try {
      const overlayImg = await loadImage(frame.overlayDataUrl);
      ctx.drawImage(overlayImg, 0, 0, canvas.width, canvas.height);
    } catch {
      // ignore if overlay fails
    }
  }

  // 4. Stickers
  stickers.forEach((s) => drawStickerShape(ctx, s));

  // 5. Footer label & optional user caption
  ctx.fillStyle = frame.textColor;
  ctx.textAlign = 'center';
  if (caption.trim()) {
    ctx.font = 'bold 42px "Bricolage Grotesque", sans-serif';
    ctx.fillText(caption.trim().slice(0, 42), canvas.width / 2, 1808);
  }
  ctx.font = 'bold 26px "Space Mono", monospace';
  const dateStr = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  ctx.fillText(`${frame.footerLabel} · ${dateStr}`, canvas.width / 2, 1862);

  return canvas.toDataURL(mimeType, quality);
}
