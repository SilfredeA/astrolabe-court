import type { Lot } from "./model";
import { FOLIO_OUNCES, formatOunces } from "./model";
import { CULTURES, cultureFor } from "./cultures";

export type Focus = "plate" | "hand" | "foot";

export type PlateArt = {
  ink: HTMLImageElement;
  heaven: HTMLImageElement;
  open: HTMLImageElement;
  beard: HTMLImageElement;
  heart: HTMLImageElement;
  sword: HTMLImageElement;
  trumpet: HTMLImageElement;
  book: HTMLImageElement;
  kneel: HTMLImageElement;
  seated: HTMLImageElement;
  walk: HTMLImageElement;
  hand: HTMLImageElement;
  foot: HTMLImageElement;
  stand: HTMLImageElement;
  woman: HTMLImageElement;
  stride: HTMLImageElement;
  kneelHuman: HTMLImageElement;
  cultures: HTMLImageElement[];
};

const SRC: Record<Exclude<keyof PlateArt, "cultures">, string> = {
  ink: "/ink/astrolabe-ink.jpg",
  heaven: "/heaven/golden-court.jpg",
  open: "/plates/open.jpg",
  beard: "/plates/beard.jpg",
  heart: "/plates/heart.jpg",
  sword: "/plates/sword.jpg",
  trumpet: "/plates/trumpet.jpg",
  book: "/plates/book.jpg",
  kneel: "/plates/kneel.jpg",
  seated: "/plates/seated.jpg",
  walk: "/plates/walk.jpg",
  hand: "/plates/hand.jpg",
  foot: "/plates/foot.jpg",
  stand: "/humans/stand.jpg",
  woman: "/humans/woman.jpg",
  stride: "/humans/stride.jpg",
  kneelHuman: "/humans/kneel.jpg",
};

const INK = "#f3e6c8";
const GOLD = "#d4b06a";

let pending: Promise<PlateArt> | null = null;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(src));
    img.src = src;
  });
}

export function loadArt() {
  if (!pending) {
    pending = Promise.all([
      Promise.all((Object.keys(SRC) as (keyof typeof SRC)[]).map(async (key) => [key, await loadImage(SRC[key])] as const)),
      Promise.all(CULTURES.map((culture) => loadImage(`/cultures/${culture.id}.jpg`))),
      typeof document !== "undefined" && document.fonts ? document.fonts.ready : Promise.resolve(),
    ]).then(([pairs, cultures]) => ({ ...Object.fromEntries(pairs), cultures }) as PlateArt);
  }
  return pending;
}

function sceneFor(lot: Lot, art: PlateArt) {
  const portrait = cultureFor(lot.id).portrait;
  const index = CULTURES.findIndex((culture) => culture.id === portrait);
  return art.cultures[index];
}

function fit(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  if (ctx.measureText(text).width <= maxW) return text;
  let s = text;
  while (s.length > 3 && ctx.measureText(`${s}…`).width > maxW) s = s.slice(0, -1);
  return `${s}…`;
}

function drawHeaven(ctx: CanvasRenderingContext2D, w: number, h: number, lot: Lot, ink: HTMLImageElement) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#f8f1dc");
  sky.addColorStop(0.38, "#e7cb8e");
  sky.addColorStop(0.72, "#b8883e");
  sky.addColorStop(1, "#6d4a22");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  const iw = ink.naturalWidth || ink.width || 1;
  const ih = ink.naturalHeight || ink.height || 1;
  const dw = w * Math.max(lot.ink.scale, 1.35);
  const dh = dw * (ih / iw);
  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  ctx.globalAlpha = 0.42;
  ctx.translate(w * 0.5, h * 0.46);
  ctx.rotate((lot.ink.turn * Math.PI) / 180);
  ctx.drawImage(ink, -dw / 2 + lot.ink.x * (w / 720), -dh / 2 + lot.ink.y * (h / 1040), dw, dh);
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = 0.55;
  ctx.translate(w * 0.5, h * 0.34);
  ctx.rotate((lot.ink.turn * Math.PI) / 180);
  ctx.drawImage(ink, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();

  const glow = ctx.createRadialGradient(w * 0.5, h * 0.08, 0, w * 0.5, h * 0.22, w * 0.9);
  glow.addColorStop(0, "rgba(255,252,236,0.72)");
  glow.addColorStop(0.45, "rgba(255,220,150,0.28)");
  glow.addColorStop(1, "rgba(255,220,150,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.strokeStyle = "rgba(255,236,190,0.28)";
  ctx.lineWidth = Math.max(8, w * 0.04);
  ctx.translate(w * 0.5, h * 0.02);
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.sin(i * 0.22) * w, h * 0.85);
    ctx.stroke();
  }
  ctx.restore();

  const shade = ctx.createLinearGradient(0, h * 0.62, 0, h);
  shade.addColorStop(0, "rgba(80,48,16,0)");
  shade.addColorStop(1, "rgba(48,28,10,0.28)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(120,78,28,0.45)";
  ctx.lineWidth = Math.max(1, w * 0.004);
  ctx.strokeRect(10, 10, w - 20, h - 20);
}

function drawRound(ctx: CanvasRenderingContext2D, img: HTMLImageElement, cx: number, cy: number, r: number) {
  const iw = img.naturalWidth || img.width || 1;
  const ih = img.naturalHeight || img.height || 1;
  const side = r * 2;
  const s = Math.max(side / iw, side / ih);
  const dw = iw * s;
  const dh = ih * s;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
  ctx.restore();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 0.5, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(212,176,106,0.9)";
  ctx.lineWidth = Math.max(1.25, r * 0.035);
  ctx.stroke();
}

function drawGem(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  cut: string,
  ounces: number,
  aspect: number,
  turn: number,
  scale: number,
) {
  const size = Math.max(1.4, Math.min(5.2, (1.05 + ounces / 780) * scale));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale(aspect > 1 ? 1 : aspect, 1);
  ctx.fillStyle = "rgba(255,252,245,0.95)";
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 0.55;
  ctx.beginPath();
  if (cut === "emerald" || cut === "asscher" || cut === "baguette") {
    ctx.rect(-size, -size * 0.65, size * 2, size * 1.3);
  } else if (cut === "marquise" || cut === "pear" || cut === "oval") {
    ctx.ellipse(0, 0, size * 1.25, size * 0.55, 0, 0, Math.PI * 2);
  } else if (cut === "hex" || cut === "triangle") {
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.86, size * 0.5);
    ctx.lineTo(-size * 0.86, size * 0.5);
    ctx.closePath();
  } else {
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.72, 0);
    ctx.lineTo(0, size);
    ctx.lineTo(-size * 0.72, 0);
    ctx.closePath();
  }
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawSetDiamonds(ctx: CanvasRenderingContext2D, lot: Lot, cx: number, cy: number, r: number) {
  const p = (px: number, py: number) => ({ x: cx + px * r, y: cy + py * r });
  const path = [
    p(0, -0.2),
    p(-0.14, -0.32),
    p(-0.38, -0.52),
    p(-0.1, -0.16),
    p(-0.52, -0.06),
    p(-0.2, 0.08),
    p(-0.42, 0.3),
    p(-0.16, 0.14),
    p(-0.07, 0.52),
    p(0.07, 0.52),
    p(0.16, 0.14),
    p(0.42, 0.3),
    p(0.2, 0.08),
    p(0.52, -0.06),
    p(0.1, -0.16),
    p(0.38, -0.52),
    p(0.14, -0.32),
  ];
  const seg: number[] = [];
  let total = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const d = Math.hypot(path[i + 1].x - path[i].x, path[i + 1].y - path[i].y);
    seg.push(d);
    total += d;
  }
  const scale = Math.max(0.75, r / 220);
  for (const gem of lot.diamonds) {
    let dist = gem.place * total;
    let idx = 0;
    while (idx < seg.length - 1 && dist > seg[idx]) {
      dist -= seg[idx];
      idx++;
    }
    const span = seg[idx] || 1;
    const t = dist / span;
    drawGem(
      ctx,
      path[idx].x + (path[idx + 1].x - path[idx].x) * t,
      path[idx].y + (path[idx + 1].y - path[idx].y) * t,
      gem.cut,
      gem.ounces,
      gem.aspect,
      gem.turn,
      scale,
    );
  }
}

function washGold(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.globalCompositeOperation = "soft-light";
  ctx.fillStyle = "rgba(228, 176, 64, 0.8)";
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.restore();
}

function lines(ctx: CanvasRenderingContext2D, w: number, y: number, rows: string[]) {
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  let cursor = y;
  rows.forEach((row, i) => {
    ctx.fillStyle = i === 1 ? INK : GOLD;
    ctx.font =
      i === 1
        ? `500 ${Math.max(14, w * 0.042)}px "Cormorant Garamond", Palatino, serif`
        : `400 ${Math.max(10, w * 0.026)}px Outfit, sans-serif`;
    ctx.fillText(fit(ctx, row, w * 0.92), w / 2, cursor);
    cursor += i === 1 ? Math.max(18, w * 0.05) : Math.max(13, w * 0.034);
  });
}

const cutouts = new WeakMap<HTMLImageElement, { canvas: HTMLCanvasElement; sx: number; sy: number; sw: number; sh: number }>();

function angelCutout(img: HTMLImageElement) {
  const cached = cutouts.get(img);
  if (cached) return cached;
  const iw = img.naturalWidth || img.width || 1;
  const ih = img.naturalHeight || img.height || 1;
  const canvas = document.createElement("canvas");
  canvas.width = iw;
  canvas.height = ih;
  const pen = canvas.getContext("2d");
  if (!pen) return { canvas: img, sx: 0, sy: 0, sw: iw, sh: ih };
  pen.drawImage(img, 0, 0, iw, ih);
  const frame = pen.getImageData(0, 0, iw, ih);
  const px = frame.data;
  let minX = iw;
  let minY = ih;
  let maxX = 0;
  let maxY = 0;
  for (let i = 0; i < px.length; i += 4) {
    const max = Math.max(px[i], px[i + 1], px[i + 2]);
    const lum = px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114;
    const lift = lum / 255;
    if (max < 38) {
      px[i + 3] = 0;
      continue;
    }
    px[i] = Math.round(196 + lift * 59);
    px[i + 1] = Math.round(138 + lift * 96);
    px[i + 2] = Math.round(32 + lift * 62);
    if (max < 78) px[i + 3] = Math.round(((max - 38) / 40) * 255);
    const p = i / 4;
    const x = p % iw;
    const y = (p - x) / iw;
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  pen.putImageData(frame, 0, 0);
  const cut = {
    canvas,
    sx: minX,
    sy: minY,
    sw: Math.max(1, maxX - minX),
    sh: Math.max(1, maxY - minY),
  };
  cutouts.set(img, cut);
  return cut;
}

function cover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | HTMLCanvasElement,
  w: number,
  h: number,
  zoom: number,
  ox: number,
  oy: number,
) {
  const iw = img instanceof HTMLImageElement ? img.naturalWidth || img.width : img.width;
  const ih = img instanceof HTMLImageElement ? img.naturalHeight || img.height : img.height;
  const s = Math.max(w / iw, h / ih) * zoom;
  const dw = iw * s;
  const dh = ih * s;
  ctx.drawImage(img, (w - dw) / 2 + ox, (h - dh) / 2 + oy, dw, dh);
}

export function renderPlate(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  lot: Lot,
  art: PlateArt,
  focus: Focus = "plate",
) {
  ctx.fillStyle = "#140e08";
  ctx.fillRect(0, 0, w, h);
  cover(ctx, sceneFor(lot, art), w, h, 1.06, ((lot.id * 13) % 36) - 18, ((lot.id * 5) % 24) - 12);
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  ctx.fillStyle = `rgba(${lot.alloy.r},${lot.alloy.g},${lot.alloy.b},0.22)`;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
  const culture = cultureFor(lot.id);
  const captionH = Math.max(48, Math.min(h * 0.13, 76));
  ctx.fillStyle = "rgba(28,16,6,0.45)";
  ctx.fillRect(0, h - captionH, w, captionH);
  lines(ctx, w, h - captionH + Math.max(16, w * 0.032), [
    `PLATE ${String(lot.id).padStart(4, "0")}  ·  ${culture.people}`,
    lot.name,
    `${culture.religion}  ·  ${culture.office}`,
  ]);
  void focus;
}
