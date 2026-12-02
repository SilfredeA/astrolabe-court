import type { Lot } from "./model";
import { FOLIO_OUNCES, formatOunces, formatStature } from "./model";

export type Focus = "plate" | "hand" | "foot";

export type PlateArt = {
  ink: HTMLImageElement;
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
};

const SRC: Record<keyof PlateArt, string> = {
  ink: "/ink/astrolabe-ink.jpg",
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
      Promise.all((Object.keys(SRC) as (keyof PlateArt)[]).map(async (key) => [key, await loadImage(SRC[key])] as const)),
      typeof document !== "undefined" && document.fonts ? document.fonts.ready : Promise.resolve(),
    ]).then(([pairs]) => Object.fromEntries(pairs) as PlateArt);
  }
  return pending;
}

function figureFor(lot: Lot, art: PlateArt) {
  switch (lot.pose) {
    case "sword":
      return art.sword;
    case "trumpet":
      return art.trumpet;
    case "book":
      return art.book;
    case "kneeling":
      return art.kneel;
    case "seated":
      return art.seated;
    case "walking":
      return art.walk;
    case "heart":
      return art.heart;
    default:
      return lot.beard ? art.beard : art.open;
  }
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
  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  ctx.globalAlpha = 0.42;
  ctx.translate(w * 0.5, h * 0.46);
  ctx.rotate((lot.ink.turn * Math.PI) / 180);
  const dw = w * Math.max(lot.ink.scale, 1.35);
  const dh = dw * (ih / iw);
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

function drawGems(ctx: CanvasRenderingContext2D, lot: Lot, cx: number, cy: number, r: number) {
  const gems = lot.diamonds;
  const n = Math.min(10, gems.length);
  for (let i = 0; i < n; i++) {
    const gem = gems[i];
    const a = gem.turn + (i / n) * Math.PI * 2;
    const x = cx + Math.cos(a) * (r + 8);
    const y = cy + Math.sin(a) * (r * 0.92 + 8);
    const size = Math.max(2.2, Math.min(5.5, 1.8 + gem.ounces / 500));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(gem.turn);
    ctx.scale(gem.aspect > 1 ? 1 : gem.aspect, 1);
    ctx.fillStyle = "rgba(255,252,245,0.92)";
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    if (gem.cut === "emerald" || gem.cut === "asscher" || gem.cut === "baguette") {
      ctx.rect(-size, -size * 0.65, size * 2, size * 1.3);
    } else if (gem.cut === "marquise" || gem.cut === "pear" || gem.cut === "oval") {
      ctx.ellipse(0, 0, size * 1.25, size * 0.55, 0, 0, Math.PI * 2);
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

export function renderPlate(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  lot: Lot,
  art: PlateArt,
  focus: Focus = "plate",
) {
  drawHeaven(ctx, w, h, lot, art.ink);
  const captionH = Math.max(52, Math.min(h * 0.16, 88));
  const r = Math.min(w * 0.3, (h - captionH) * 0.26);
  const cx = w / 2;
  const cy = (h - captionH) * 0.48;
  drawRound(ctx, figureFor(lot, art), cx, cy, r);
  drawGems(ctx, lot, cx, cy, r);
  ctx.fillStyle = "rgba(54,32,12,0.38)";
  ctx.fillRect(0, h - captionH - 6, w, captionH + 6);
  lines(ctx, w, h - captionH + Math.max(16, w * 0.035), [
    `PLATE ${String(lot.id).padStart(4, "0")}  ·  ${lot.poseLabel}`,
    lot.name,
    `${formatStature(lot.heightIn)}  ·  ${formatOunces(FOLIO_OUNCES)} oz  ·  ${lot.instruments[0]}`,
  ]);
}
