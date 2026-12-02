export type PoseId =
  | "anticipation"
  | "blessing"
  | "peace"
  | "sword"
  | "trumpet"
  | "healing"
  | "book"
  | "kneeling"
  | "seated"
  | "walking"
  | "wings"
  | "heart";

export type Pt = { x: number; y: number; z?: number };

export type Diamond = {
  id: string;
  cut: string;
  ounces: number;
  aspect: number;
  turn: number;
  place: number;
};

export type Finger = {
  name: "thumb" | "index" | "middle" | "ring" | "little";
  joints: Pt[];
  width: number;
};

export type Toe = {
  name: "big" | "second" | "third" | "fourth" | "fifth";
  joints: Pt[];
  width: number;
};

export type Hand = {
  side: "L" | "R";
  wrist: Pt;
  along: Pt;
  ulnar: Pt;
  length: number;
  fingers: Finger[];
};

export type Foot = {
  side: "L" | "R";
  ankle: Pt;
  heel: Pt;
  dir: Pt;
  lateral: Pt;
  length: number;
  toes: Toe[];
};

export type Skeleton = {
  crown: Pt;
  head: Pt;
  chin: Pt;
  headLen: number;
  neck: Pt;
  shoulderL: Pt;
  shoulderR: Pt;
  elbowL: Pt;
  elbowR: Pt;
  wristL: Pt;
  wristR: Pt;
  hipL: Pt;
  hipR: Pt;
  kneeL: Pt;
  kneeR: Pt;
  ankleL: Pt;
  ankleR: Pt;
  handL: Hand;
  handR: Hand;
  footL: Foot;
  footR: Foot;
};

export type Health = {
  ok: boolean;
  notes: string[];
  knee: [number, number];
  elbow: [number, number];
  ankle: [number, number];
  shoulder: [number, number];
  handIn: number;
  footIn: number;
};

export type Lot = {
  id: number;
  name: string;
  pose: PoseId;
  poseLabel: string;
  heightIn: number;
  goldOz: number;
  diamondOz: number;
  diamonds: Diamond[];
  alloy: { name: string; r: number; g: number; b: number; ink: string };
  hair: number;
  beard: boolean;
  veil: boolean;
  face: {
    width: number;
    jaw: number;
    eyeGap: number;
    eyeTilt: number;
    brow: number;
    noseW: number;
    noseL: number;
    lip: number;
  };
  feathers: number;
  instruments: string[];
  ink: { turn: number; scale: number; x: number; y: number };
  skel: Skeleton;
  health: Health;
};

const NAMES = [
  "Michael", "Gabriel", "Raphael", "Uriel", "Raguel", "Saraqael", "Remiel", "Phanuel",
  "Zadkiel", "Jophiel", "Chamuel", "Haniel", "Raziel", "Sandalphon", "Metatron", "Barachiel",
  "Jegudiel", "Selaphiel", "Cassiel", "Ariel", "Israfil", "Nuriel", "Seraphiel", "Jehudiel",
  "Tzaphqiel", "Camael", "Ophaniel", "Radueriel", "Galgaliel", "Lailah",
] as const;

const BYNAMES = [
  "the Measurer", "of the Quiet Gate", "the Lampbearer", "of the First Watch",
  "the Scribe", "of the Open Palm", "the Witness", "of the Level Foot",
  "the Keeper", "of the Inner Heart", "the Herald", "of the Fifth Finger",
  "the Healer", "of the True Arch", "the Steward", "of the Rested Sword",
  "the Warden", "of the Still Trumpet", "the Reader", "of the Diamond Seam",
  "the Counter", "of the Gold Rib", "the Mason", "of the Open Wing",
  "the Pilot", "of the Night Arc", "the Smith", "of the Clear Brow",
  "the Cantor", "of the Even Step", "the Guardian", "of the Whole Hand",
  "the Clerk", "of the Soft Light",
] as const;

export const POSE_LABEL: Record<PoseId, string> = {
  anticipation: "Anticipation",
  blessing: "Blessing",
  peace: "Peace",
  sword: "Sword at rest",
  trumpet: "Trumpet lowered",
  healing: "Healing",
  book: "The book",
  kneeling: "Kneeling",
  seated: "Seated",
  walking: "Walking",
  wings: "Wings open",
  heart: "At the heart",
};

const POSE_ORDER: PoseId[] = [
  "anticipation", "blessing", "peace", "healing", "walking", "wings",
  "heart", "book", "sword", "trumpet", "kneeling", "seated",
];

const ALLOYS = [
  { name: "Pale electrum", r: 228, g: 206, b: 164, ink: "#2a2114" },
  { name: "Ivory gold", r: 214, g: 184, b: 138, ink: "#2c2012" },
  { name: "Rose gold", r: 196, g: 132, b: 112, ink: "#2a1614" },
  { name: "Warm copper", r: 176, g: 104, b: 64, ink: "#24140e" },
  { name: "Antique gold", r: 168, g: 122, b: 58, ink: "#241c0e" },
  { name: "Bronze", r: 142, g: 92, b: 48, ink: "#1c140c" },
  { name: "Deep bronze", r: 112, g: 72, b: 40, ink: "#160e0a" },
  { name: "Umber gold", r: 86, g: 54, b: 32, ink: "#120c08" },
] as const;

const CUTS = [
  "brilliant", "rose", "emerald", "marquise", "pear", "oval",
  "asscher", "cushion", "baguette", "old-mine", "hex", "triangle",
] as const;

const RAW_INSTRUMENTS = `Astrolabe, Planispheric Astrolabe, Universal Astrolabe, Spherical Astrolabe, Mariner's Astrolabe, Linear Astrolabe, Rojas Astrolabe, Zarqaliyya Astrolabe, Astrolabic Quadrant, Sine Quadrant, Horary Quadrant, Shadow Quadrant, Mural Quadrant, Armillary Sphere, Celestial Globe, Terrestrial Globe, Equatorium, Torquetum, Nocturnal, Gnomon, Sundial, Equatorial Sundial, Horizontal Sundial, Vertical Sundial, Portable Sundial, Ring Dial, Astronomical Ring, Universal Ring Dial, Diptych Sundial, Cylinder Dial, Analemmatic Sundial, Dioptra, Parallactic Instrument, Parallactic Ruler, Jacob's Staff, Cross-Staff, Backstaff, Davis Quadrant, Octant, Sextant, Hadley's Octant, Astronomical Sextant, Transit Instrument, Meridian Circle, Transit Circle, Mural Circle, Zenith Sector, Quadrant of Altitude, Repeating Circle, Theodolite, Universal Instrument, Magnetic Compass, Mariner's Compass, Dry Compass, Liquid Compass, Azimuth Compass, Surveyor's Compass, Prismatic Compass, Gyrocompass, Fluxgate Compass, Celestial Navigation Computer, Nautical Hemisphere, Nautical Circle, Pelorus, Bearing Repeater, Marine Chronometer, Ship's Log, Log Line, Sounding Lead, Echo Sounder, Fathometer, Alidade, Plain Alidade, Telescopic Alidade, Plane Table, Graphometer, Groma, Cosmolabe, Surveying Chain, Engineer's Chain, Measuring Rod, Surveyor's Staff, Leveling Instrument, Dumpy Level, Spirit Level, Water Level, Abney Level, Clinometer, Inclinometer, Protractor, Sector, Proportional Compass, Geometric Compass, Dividers, Beam Compass, Proportional Scale, Logarithmic Scale, Slide Rule, Planimeter, Pantograph, Triquetrum, Astrolabic Sphere, Celestial Meridian Ring, Astronomical Ring Sphere, Diurnal Arc Instrument, Nocturnal Star Clock, Universal Horary Dial, Planetary Equatorium, Lunar Equatorium, Solar Quadrant, Stellar Quadrant, Zodiacal Astrolabe, Ecliptic Astrolabe, Magnetic Astrolabe, Geometric Astrolabe, Spherical Quadrant, Sinical Quadrant, Almucantar Quadrant, Azimuthal Quadrant, Altitude Quadrant, Declination Quadrant, Astronomical Cross-Staff, Babylonian Shadow Clock, Egyptian Shadow Clock, Egyptian Water Clock, Clepsydra, Chinese Armillary Sphere, Chinese Celestial Globe, Chinese Water-Powered Armillary Sphere, Chinese Astronomical Clock, Su Song Astronomical Clock Tower, Antikythera Mechanism, Planetarium, Orrery, Tellurium, Lunarium, Jovilabe, Saturnarium, Planetary Model, Heliocentric Demonstrator, Geocentric Demonstrator, Astronomical Regulator, Meridian Telescope, Transit Telescope, Zenith Telescope, Equatorial Telescope, Refracting Telescope, Reflecting Telescope, Gregorian Telescope, Cassegrain Telescope, Newtonian Telescope, Galilean Telescope, Keplerian Telescope, Herschelian Telescope, Aplanatic Telescope, Solar Telescope, Lunar Telescope, Star Transit Telescope, Astrometric Telescope, Photographic Telescope, Radio Telescope, Interferometer, Optical Interferometer, Radio Interferometer, Michelson Interferometer, Stellar Interferometer, Spectroheliograph, Spectroscope, Spectrograph, Spectrometer, Astronomical Photometer, Photographic Plate Holder, Heliometer, Filar Micrometer, Position Micrometer, Reticle Micrometer, Double-Image Micrometer, Solar Transit Instrument, Solar Meridian Circle, Sunspot Telescope, Coronagraph, Heliostat, Coelostat, Siderostat, Solar Tracker, Solar Altazimuth Instrument, Solar Spectrometer, Pyrheliometer, Pyranometer, Actinometer, Solarimeter, Insolation Recorder, Sunshine Recorder, Campbell–Stokes Recorder, Jordan Sunshine Recorder, Solar Compass, Astronomical Clock, Sidereal Clock, Regulator Clock`;

export const INSTRUMENTS: string[] = [
  ...new Set(RAW_INSTRUMENTS.split(",").map((s) => s.trim()).filter(Boolean)),
];

export const FOLIO_OUNCES = 8931;
export const FOLIO_RESERVE = 14_000_000_000_000;

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ang(a: Pt, b: Pt, c: Pt) {
  const ux = a.x - b.x;
  const uy = a.y - b.y;
  const uz = (a.z ?? 0) - (b.z ?? 0);
  const vx = c.x - b.x;
  const vy = c.y - b.y;
  const vz = (c.z ?? 0) - (b.z ?? 0);
  const nu = Math.hypot(ux, uy, uz);
  const nv = Math.hypot(vx, vy, vz);
  if (nu < 1e-6 || nv < 1e-6) return 0;
  const cos = Math.min(1, Math.max(-1, (ux * vx + uy * vy + uz * vz) / (nu * nv)));
  return (Math.acos(cos) * 180) / Math.PI;
}

function flex(a: Pt, b: Pt, c: Pt) {
  return 180 - ang(a, b, c);
}

function ik(root: Pt, goal: Pt, len1: number, len2: number, bend: number): { joint: Pt; end: Pt } {
  const rz = root.z ?? 0;
  const gz = goal.z ?? 0;
  let dx = goal.x - root.x;
  let dy = goal.y - root.y;
  let dz = gz - rz;
  let dist = Math.hypot(dx, dy, dz) || 1e-6;
  const max = len1 + len2 - 0.12;
  const min = Math.abs(len1 - len2) + 0.12;
  if (dist > max) {
    const s = max / dist;
    dx *= s;
    dy *= s;
    dz *= s;
    dist = max;
  } else if (dist < min) {
    const s = min / dist;
    dx *= s;
    dy *= s;
    dz *= s;
    dist = min;
  }
  const along = (len1 * len1 - len2 * len2 + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, len1 * len1 - along * along));
  const ux = dx / dist;
  const uy = dy / dist;
  const uz = dz / dist;
  const px = -uy;
  const py = ux;
  const pz = 0;
  return {
    joint: {
      x: root.x + ux * along + px * h * bend,
      y: root.y + uy * along + py * h * bend,
      z: rz + uz * along + pz * h * bend,
    },
    end: { x: root.x + dx, y: root.y + dy, z: rz + dz },
  };
}

function unit(x: number, y: number): Pt {
  const n = Math.hypot(x, y) || 1;
  return { x: x / n, y: y / n, z: 0 };
}

function add(p: Pt, d: Pt, s: number): Pt {
  return { x: p.x + d.x * s, y: p.y + d.y * s, z: (p.z ?? 0) + (d.z ?? 0) * s };
}

function handOf(wrist: Pt, elbow: Pt, side: "L" | "R", H: number, curl: number): Hand {
  const along = unit(wrist.x - elbow.x, wrist.y - elbow.y);
  const c1 = { x: -along.y, y: along.x, z: 0 };
  const c2 = { x: along.y, y: -along.x, z: 0 };
  const away = (c: Pt) => Math.abs(wrist.x + c.x) - Math.abs(wrist.x);
  const ulnar = away(c1) >= away(c2) ? c1 : c2;
  const length = H * 0.108;
  const P = (alongIn: number, ulnarIn: number): Pt => ({
    x: wrist.x + along.x * alongIn + ulnar.x * ulnarIn,
    y: wrist.y + along.y * alongIn + ulnar.y * ulnarIn,
    z: wrist.z ?? 0,
  });
  const specs: { name: Finger["name"]; x: number; len: number; w: number }[] = [
    { name: "index", x: -0.13, len: 0.44, w: 0.058 },
    { name: "middle", x: 0.0, len: 0.5, w: 0.062 },
    { name: "ring", x: 0.125, len: 0.46, w: 0.058 },
    { name: "little", x: 0.24, len: 0.34, w: 0.048 },
  ];
  const fingers: Finger[] = specs.map((spec) => {
    const segs = [0.4, 0.32, 0.28];
    const flen = length * spec.len;
    let y = length * 0.5;
    const x0 = length * spec.x;
    const joints = [P(y, x0)];
    segs.forEach((seg, i) => {
      y += flen * seg;
      const drift = (i + 1) * curl * length * (spec.name === "little" ? 0.035 : 0.012);
      joints.push(P(y, x0 + drift));
    });
    return { name: spec.name, joints, width: length * spec.w };
  });
  const radial = { x: -ulnar.x, y: -ulnar.y, z: 0 };
  const thumbDir = unit(along.x * 0.62 + radial.x * 0.95, along.y * 0.62 + radial.y * 0.95);
  const t0 = P(length * 0.2, -length * 0.2);
  const tlen = length * 0.4;
  const thumb: Finger = {
    name: "thumb",
    width: length * 0.07,
    joints: [t0, add(t0, thumbDir, tlen * 0.56), add(t0, thumbDir, tlen)],
  };
  return { side, wrist, along, ulnar, length, fingers: [thumb, ...fingers] };
}

function toesFrom(
  ball: Pt,
  dir: Pt,
  lateral: Pt,
  length: number,
  lift: number,
): Toe[] {
  const names: Toe["name"][] = ["big", "second", "third", "fourth", "fifth"];
  const lens = [0.23, 0.2, 0.18, 0.16, 0.14];
  const widths = [0.085, 0.055, 0.05, 0.046, 0.042];
  const medial = { x: -lateral.x, y: 0, z: -(lateral.z ?? 0) };
  return names.map((name, i) => {
    const across = (i - 0.1) / 4 - 0.48;
    const base = add(ball, lateral, length * 0.32 * across);
    if (name === "big") {
      base.x += medial.x * length * 0.04;
      base.z = (base.z ?? 0) + medial.z * length * 0.04;
    }
    base.y = ball.y;
    const mid = add(base, dir, length * lens[i] * 0.55);
    const tip = add(base, dir, length * lens[i]);
    mid.y = ball.y + lift * 0.4;
    tip.y = ball.y + lift;
    return { name, joints: [base, mid, tip], width: length * widths[i] };
  });
}

function footOf(ankle: Pt, side: "L" | "R", H: number, heading: number): Foot {
  const length = H * 0.152;
  const dir = { x: Math.sin(heading), y: 0, z: Math.cos(heading) };
  const yawLateral = { x: dir.z, y: 0, z: -dir.x };
  const lateral = side === "R" ? yawLateral : { x: -yawLateral.x, y: 0, z: -yawLateral.z };
  const heel = {
    x: ankle.x - dir.x * length * 0.22,
    y: 0.42,
    z: (ankle.z ?? 0) - dir.z * length * 0.22,
  };
  const ball = add(heel, dir, length * 0.72);
  ball.y = 0.48;
  const toes = toesFrom(ball, dir, lateral, length, 0.12);
  return { side, ankle, heel, dir, lateral, length, toes };
}

function tuckedFoot(ankle: Pt, side: "L" | "R", H: number): Foot {
  const length = H * 0.152;
  const lateral = side === "R" ? { x: 1, y: 0, z: 0 } : { x: -1, y: 0, z: 0 };
  const dir = { x: 0, y: 0.05, z: -1 };
  const heel = {
    x: ankle.x,
    y: Math.min(ankle.y + length * 0.28, H * 0.16),
    z: (ankle.z ?? 0) + length * 0.28,
  };
  const ball = {
    x: ankle.x,
    y: 0.5,
    z: (ankle.z ?? 0) - length * 0.35,
  };
  const toes = toesFrom(ball, dir, lateral, length, 0.35);
  return { side, ankle, heel, dir, lateral, length, toes };
}

type Family = "stand" | "kneel" | "sit";

function poseSpec(pose: PoseId): {
  family: Family;
  axL: number;
  axR: number;
  wxL: number;
  wyL: number;
  wxR: number;
  wyR: number;
  toeL: number;
  toeR: number;
} {
  switch (pose) {
    case "anticipation":
      return { family: "stand", axL: -0.1, axR: 0.1, wxL: -0.23, wyL: 0.6, wxR: 0.23, wyR: 0.6, toeL: -0.2, toeR: 0.2 };
    case "blessing":
      return { family: "stand", axL: -0.07, axR: 0.08, wxL: -0.2, wyL: 0.46, wxR: 0.26, wyR: 0.86, toeL: -0.16, toeR: 0.16 };
    case "peace":
      return { family: "stand", axL: -0.08, axR: 0.08, wxL: -0.2, wyL: 0.7, wxR: 0.2, wyR: 0.7, toeL: -0.14, toeR: 0.14 };
    case "sword":
      return { family: "stand", axL: -0.08, axR: 0.09, wxL: -0.2, wyL: 0.46, wxR: 0.24, wyR: 0.42, toeL: -0.14, toeR: 0.18 };
    case "trumpet":
      return { family: "stand", axL: -0.09, axR: 0.08, wxL: -0.24, wyL: 0.44, wxR: 0.2, wyR: 0.48, toeL: -0.18, toeR: 0.14 };
    case "healing":
      return { family: "stand", axL: -0.09, axR: 0.09, wxL: -0.24, wyL: 0.58, wxR: 0.24, wyR: 0.58, toeL: -0.18, toeR: 0.18 };
    case "book":
      return { family: "stand", axL: -0.075, axR: 0.075, wxL: -0.14, wyL: 0.66, wxR: 0.14, wyR: 0.66, toeL: -0.12, toeR: 0.12 };
    case "heart":
      return { family: "stand", axL: -0.07, axR: 0.07, wxL: -0.1, wyL: 0.7, wxR: 0.1, wyR: 0.66, toeL: -0.12, toeR: 0.12 };
    case "wings":
      return { family: "stand", axL: -0.11, axR: 0.11, wxL: -0.32, wyL: 0.62, wxR: 0.32, wyR: 0.62, toeL: -0.22, toeR: 0.22 };
    case "walking":
      return { family: "stand", axL: -0.04, axR: 0.16, wxL: -0.18, wyL: 0.52, wxR: 0.16, wyR: 0.5, toeL: -0.08, toeR: 0.26 };
    case "kneeling":
      return { family: "kneel", axL: 0, axR: 0, wxL: 0, wyL: 0, wxR: 0, wyR: 0, toeL: 0, toeR: 0 };
    case "seated":
      return { family: "sit", axL: -0.28, axR: 0.28, wxL: 0, wyL: 0, wxR: 0, wyR: 0, toeL: -0.28, toeR: 0.28 };
  }
}

export function buildSkeleton(pose: PoseId, H: number, curl: number): Skeleton {
  const spec = poseSpec(pose);
  const headLen = H / 7.5;
  const thigh = H * 0.255;
  const shin = H * 0.23;
  const upper = H * 0.186;
  const fore = H * 0.155;
  const hipHalf = H * 0.078;
  const shoulderHalf = H * 0.108;

  let hipY = H * 0.515;
  let shoulderY = H * 0.815;
  let kneeL: Pt;
  let kneeR: Pt;
  let ankleL: Pt;
  let ankleR: Pt;
  let hipL: Pt;
  let hipR: Pt;

  if (spec.family === "stand") {
    hipL = { x: -hipHalf, y: hipY, z: 0 };
    hipR = { x: hipHalf, y: hipY, z: 0 };
    ankleL = { x: spec.axL * H, y: H * 0.04, z: 0.4 };
    ankleR = { x: spec.axR * H, y: H * 0.04, z: pose === "walking" ? H * 0.08 : 0.6 };
    const l = ik(hipL, ankleL, thigh, shin, -1);
    const r = ik(hipR, ankleR, thigh, shin, 1);
    kneeL = l.joint;
    kneeR = r.joint;
    ankleL = l.end;
    ankleR = r.end;
  } else if (spec.family === "kneel") {
    kneeL = { x: -H * 0.075, y: H * 0.04, z: H * 0.04 };
    kneeR = { x: H * 0.075, y: H * 0.04, z: H * 0.04 };
    ankleL = { x: kneeL.x, y: H * 0.085, z: (kneeL.z ?? 0) - shin * 0.72 };
    ankleR = { x: kneeR.x, y: H * 0.085, z: (kneeR.z ?? 0) - shin * 0.72 };
    hipL = { x: kneeL.x, y: kneeL.y + thigh * 0.98, z: 0 };
    hipR = { x: kneeR.x, y: kneeR.y + thigh * 0.98, z: 0 };
    hipY = (hipL.y + hipR.y) / 2;
    shoulderY = hipY + H * 0.3;
  } else {
    hipY = H * 0.36;
    hipL = { x: -hipHalf * 0.9, y: hipY, z: 0 };
    hipR = { x: hipHalf * 0.9, y: hipY, z: 0 };
    ankleL = { x: -H * 0.16, y: H * 0.04, z: H * 0.12 };
    ankleR = { x: H * 0.16, y: H * 0.04, z: H * 0.12 };
    const l = ik(hipL, ankleL, thigh, shin, -1);
    const r = ik(hipR, ankleR, thigh, shin, 1);
    kneeL = l.joint;
    kneeR = r.joint;
    ankleL = l.end;
    ankleR = r.end;
    shoulderY = hipY + H * 0.3;
  }

  const chinY = spec.family === "stand" ? shoulderY + H * 0.05 : shoulderY + H * 0.048;
  const chin = { x: 0, y: chinY, z: 0 };
  const head = { x: 0, y: chinY + headLen * 0.48, z: 0 };
  const crown = { x: 0, y: chinY + headLen, z: 0 };
  const neck = { x: 0, y: (chin.y + shoulderY) / 2, z: 0 };
  const shoulderL = { x: -shoulderHalf, y: shoulderY, z: 0 };
  const shoulderR = { x: shoulderHalf, y: shoulderY, z: 0 };
  const wristGoalL =
    spec.family === "stand"
      ? { x: spec.wxL * H, y: spec.wyL * H, z: H * 0.02 }
      : { x: -H * 0.16, y: shoulderY - H * 0.12, z: H * 0.03 };
  const wristGoalR =
    spec.family === "stand"
      ? { x: spec.wxR * H, y: spec.wyR * H, z: H * 0.02 }
      : { x: H * 0.16, y: shoulderY - H * 0.12, z: H * 0.03 };
  const armL = ik(shoulderL, wristGoalL, upper, fore, -1);
  const armR = ik(shoulderR, wristGoalR, upper, fore, 1);
  const handL = handOf(armL.end, armL.joint, "L", H, curl);
  const handR = handOf(armR.end, armR.joint, "R", H, curl);
  const footL = spec.family === "kneel" ? tuckedFoot(ankleL, "L", H) : footOf(ankleL, "L", H, spec.toeL);
  const footR = spec.family === "kneel" ? tuckedFoot(ankleR, "R", H) : footOf(ankleR, "R", H, spec.toeR);

  return {
    crown, head, chin, headLen, neck,
    shoulderL, shoulderR, elbowL: armL.joint, elbowR: armR.joint, wristL: armL.end, wristR: armR.end,
    hipL, hipR, kneeL, kneeR, ankleL, ankleR, handL, handR, footL, footR,
  };
}

function tipGap(points: Pt[]) {
  let min = Infinity;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dz = (points[i].z ?? 0) - (points[j].z ?? 0);
      min = Math.min(min, Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y, dz));
    }
  }
  return min;
}

function assess(
  H: number,
  pose: PoseId,
  skel: Skeleton,
  goldOz: number,
  diamondOz: number,
  diamonds: Diamond[],
): Health {
  const notes: string[] = [];
  const knee: [number, number] = [
    flex(skel.hipL, skel.kneeL, skel.ankleL),
    flex(skel.hipR, skel.kneeR, skel.ankleR),
  ];
  const elbow: [number, number] = [
    flex(skel.shoulderL, skel.elbowL, skel.wristL),
    flex(skel.shoulderR, skel.elbowR, skel.wristR),
  ];
  const shoulderAng = (shoulder: Pt, elbow: Pt) => {
    const v = unit(elbow.x - shoulder.x, elbow.y - shoulder.y);
    const cos = Math.min(1, Math.max(-1, v.y * -1));
    return (Math.acos(cos) * 180) / Math.PI;
  };
  const shoulder: [number, number] = [
    shoulderAng(skel.shoulderL, skel.elbowL),
    shoulderAng(skel.shoulderR, skel.elbowR),
  ];
  const ankleVec = (knee: Pt, heel: Pt, toe: Pt) => {
    const shin = { x: knee.x - heel.x, y: knee.y - heel.y, z: (knee.z ?? 0) - (heel.z ?? 0) };
    const axis = { x: toe.x - heel.x, y: toe.y - heel.y, z: (toe.z ?? 0) - (heel.z ?? 0) };
    const nu = Math.hypot(shin.x, shin.y, shin.z);
    const nv = Math.hypot(axis.x, axis.y, axis.z);
    const cos = Math.min(1, Math.max(-1, (shin.x * axis.x + shin.y * axis.y + shin.z * axis.z) / (nu * nv)));
    return (Math.acos(cos) * 180) / Math.PI;
  };
  const ankle: [number, number] = [
    ankleVec(skel.kneeL, skel.footL.heel, skel.footL.toes[0].joints[2]),
    ankleVec(skel.kneeR, skel.footR.heel, skel.footR.toes[0].joints[2]),
  ];
  const inRange = (pair: [number, number], lo: number, hi: number, label: string) => {
    for (const v of pair) {
      if (v < lo || v > hi) notes.push(`${label} ${v.toFixed(1)}° outside ${lo}–${hi}`);
    }
  };
  if (pose === "kneeling") {
    inRange(knee, 15, 130, "Knee");
    inRange(ankle, 60, 140, "Ankle");
  } else if (pose === "seated") {
    inRange(knee, 35, 130, "Knee");
    inRange(ankle, 70, 125, "Ankle");
  } else {
    inRange(knee, 0, 90, "Knee");
    inRange(ankle, 70, 120, "Ankle");
  }
  inRange(elbow, 0, 145, "Elbow");
  inRange(shoulder, 0, 165, "Shoulder");
  const handsOk =
    skel.handL.fingers.length === 5 &&
    skel.handR.fingers.length === 5 &&
    skel.handL.fingers.every((f) => f.joints.length >= 3) &&
    skel.handR.fingers.every((f) => f.joints.length >= 3);
  if (!handsOk) notes.push("Finger count is not five");
  if (skel.footL.toes.length !== 5 || skel.footR.toes.length !== 5) notes.push("Toe count is not five");
  const gapL = tipGap(skel.handL.fingers.map((f) => f.joints[f.joints.length - 1]));
  const gapR = tipGap(skel.handR.fingers.map((f) => f.joints[f.joints.length - 1]));
  if (gapL < 0.28 || gapR < 0.28) notes.push("Fingertips collide");
  const toeGapL = tipGap(skel.footL.toes.map((t) => t.joints[2]));
  const toeGapR = tipGap(skel.footR.toes.map((t) => t.joints[2]));
  if (toeGapL < 0.12 || toeGapR < 0.12) notes.push("Toes collide");
  const handIn = skel.handL.length;
  const footIn = skel.footL.length;
  if (handIn / H < 0.1 || handIn / H > 0.116) notes.push("Hand scale is not normal");
  if (footIn / H < 0.145 || footIn / H > 0.16) notes.push("Foot scale is not normal");
  if (H < 68 || H > 72) notes.push("Stature outside 5 ft 8 in–6 ft 0 in");
  if (goldOz + diamondOz !== FOLIO_OUNCES) notes.push("Ounces do not sum to 8,931");
  if (new Set(diamonds.map((d) => d.ounces)).size !== diamonds.length) notes.push("Diamonds repeat an ounce");
  const cutKey = new Set(diamonds.map((d) => `${d.cut}:${d.aspect.toFixed(3)}:${d.turn.toFixed(3)}`));
  if (cutKey.size !== diamonds.length) notes.push("Diamonds are not distinct");
  if (skel.headLen / H < 1 / 8.05 || skel.headLen / H > 1 / 7.2) notes.push("Head is not an adult proportion");
  const finite = [skel.kneeL, skel.kneeR, skel.ankleL, skel.ankleR, skel.elbowL, skel.elbowR, skel.head];
  if (finite.some((p) => !Number.isFinite(p.x) || !Number.isFinite(p.y))) notes.push("Joint failed");
  if (pose !== "kneeling" && pose !== "seated") {
    for (const foot of [skel.footL, skel.footR]) {
      if (foot.heel.y > 1.4 || foot.toes[0].joints[2].y > 2.2) notes.push("Foot is not on the floor");
    }
  }
  return { ok: notes.length === 0, notes, knee, elbow, ankle, shoulder, handIn, footIn };
}

function diamondsFor(id: number, diamondOz: number, rnd: () => number): Diamond[] {
  const n = 26 + (id % 11);
  const base = Array.from({ length: n }, (_, i) => i + 1);
  let sum = (n * (n + 1)) / 2;
  let rem = diamondOz - sum;
  const addAll = Math.floor(rem / n);
  for (let i = 0; i < n; i++) base[i] += addAll;
  rem = diamondOz - base.reduce((a, b) => a + b, 0);
  for (let i = n - 1; i >= 0 && rem > 0; i--) {
    base[i] += 1;
    rem -= 1;
  }
  return base.map((ounces, i) => ({
    id: `${id}-${i + 1}`,
    cut: CUTS[(id + i * 3) % CUTS.length],
    ounces,
    aspect: 0.55 + rnd() * 1.15,
    turn: rnd() * Math.PI,
    place: (i + 0.5) / n,
  }));
}

export function buildLot(id: number): Lot {
  const pair = id - 1;
  const name = `${NAMES[pair % NAMES.length]}, ${BYNAMES[Math.floor(pair / NAMES.length)]}`;
  const pose = POSE_ORDER[(id * 5) % POSE_ORDER.length];
  const heightIn = 68 + ((id * 3) % 5);
  const diamondOz = 1600 + id;
  const goldOz = FOLIO_OUNCES - diamondOz;
  const rnd = mulberry(id * 9973 + 17);
  const diamonds = diamondsFor(id, diamondOz, rnd);
  const alloy = ALLOYS[id % ALLOYS.length];
  const hair = id % 6;
  const curl = pose === "book" || pose === "sword" || pose === "trumpet" ? 0.55 : 0.12;
  const skel = buildSkeleton(pose, heightIn, curl);
  const start = (id * 7) % INSTRUMENTS.length;
  const instruments = Array.from({ length: 6 }, (_, k) => INSTRUMENTS[(start + k * 19) % INSTRUMENTS.length]);
  const health = assess(heightIn, pose, skel, goldOz, diamondOz, diamonds);
  return {
    id,
    name,
    pose,
    poseLabel: POSE_LABEL[pose],
    heightIn,
    goldOz,
    diamondOz,
    diamonds,
    alloy,
    hair,
    beard: hair === 0 || hair === 3,
    veil: hair === 4,
    face: {
      width: 0.74 + rnd() * 0.1,
      jaw: 0.62 + rnd() * 0.16,
      eyeGap: 0.33 + rnd() * 0.07,
      eyeTilt: -0.08 + rnd() * 0.16,
      brow: 0.35 + rnd() * 0.55,
      noseW: 0.09 + rnd() * 0.045,
      noseL: 0.3 + rnd() * 0.08,
      lip: 0.038 + rnd() * 0.028,
    },
    feathers: 11 + (id % 6),
    instruments,
    ink: {
      turn: ((id * 17) % 21) - 10,
      scale: 1.25 + (id % 8) * 0.07,
      x: ((id * 13) % 180) - 90,
      y: ((id * 29) % 180) - 70,
    },
    skel,
    health,
  };
}

export const LOTS: Lot[] = Array.from({ length: 1000 }, (_, i) => buildLot(i + 1));

export const GOLD_SPOT_USD = 3603.6;
export const GOLD_SPOT_LABEL = "Kitco, 1 December 2026, 12:35 p.m. ET";
export const FOLIO_GOLD_OZ = LOTS.reduce((sum, lot) => sum + lot.goldOz, 0);
export const FOLIO_GOLD_USD = Math.round(FOLIO_GOLD_OZ * GOLD_SPOT_USD);

export function auditFolio(lots: Lot[] = LOTS) {
  const failed = lots.filter((l) => !l.health.ok);
  return {
    count: lots.length,
    passed: lots.length - failed.length,
    failed: failed.slice(0, 8).map((l) => ({ id: l.id, pose: l.pose, notes: l.health.notes })),
    uniqueNames: new Set(lots.map((l) => l.name)).size,
    heights: lots.every((l) => l.heightIn >= 68 && l.heightIn <= 72),
    ounces: lots.every((l) => l.goldOz + l.diamondOz === FOLIO_OUNCES),
    instrumentCount: INSTRUMENTS.length,
    instrumentsShown: new Set(lots.flatMap((l) => l.instruments)).size,
  };
}

export function formatStature(inches: number) {
  return `${Math.floor(inches / 12)} ft ${inches % 12} in`;
}

export function formatOunces(n: number) {
  return n.toLocaleString("en-US");
}
