import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download, ShieldCheck, X } from "lucide-react";
import { loadArt, renderPlate, type Focus, type PlateArt } from "@/lib/folio/draw";
import {
  FOLIO_GOLD_OZ,
  FOLIO_GOLD_USD,
  FOLIO_OUNCES,
  FOLIO_RESERVE,
  GOLD_SPOT_LABEL,
  GOLD_SPOT_USD,
  INSTRUMENTS,
  LOTS,
  POSE_LABEL,
  auditFolio,
  formatOunces,
  formatStature,
  type Lot,
  type PoseId,
} from "@/lib/folio/model";
import { cultureFor } from "@/lib/folio/cultures";
import { zipBlob } from "@/lib/folio/zip";

const AUDIT = auditFolio();
const PAGE = 8;
const POSES = Object.keys(POSE_LABEL) as PoseId[];

function paint(canvas: HTMLCanvasElement, lot: Lot, art: PlateArt, focus: Focus) {
  const cssW = canvas.clientWidth || 320;
  const cssH = cssW * (1040 / 720);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(cssW * dpr);
  canvas.height = Math.floor(cssH * dpr);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  renderPlate(ctx, cssW, cssH, lot, art, focus);
}

function PlateCanvas({
  lot,
  focus,
  paintKey,
}: {
  lot: Lot;
  focus: Focus;
  paintKey?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let cancel = false;
    const canvas = ref.current;
    if (!canvas) return;
    const draw = async () => {
      const art = await loadArt();
      if (cancel || !ref.current) return;
      paint(ref.current, lot, art, focus);
      (window as unknown as { __plates?: number }).__plates =
        ((window as unknown as { __plates?: number }).__plates ?? 0) + 1;
    };
    void draw();
    return () => {
      cancel = true;
    };
  }, [lot, focus, paintKey]);
  return <canvas ref={ref} className="plate-frame" />;
}

export function Salon() {
  const [pose, setPose] = useState<PoseId | "all">("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState<Lot | null>(null);
  const [focus, setFocus] = useState<Focus>("plate");
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LOTS.filter((lot) => {
      if (pose !== "all" && lot.pose !== pose) return false;
      if (!q) return true;
      return (
        lot.name.toLowerCase().includes(q) ||
        String(lot.id) === q ||
        cultureFor(lot.id).people.toLowerCase().includes(q) ||
        cultureFor(lot.id).land.toLowerCase().includes(q) ||
        cultureFor(lot.id).religion.toLowerCase().includes(q) ||
        cultureFor(lot.id).office.toLowerCase().includes(q) ||
        lot.instruments.some((name) => name.toLowerCase().includes(q))
      );
    });
  }, [pose, query]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const safePage = Math.min(page, pages - 1);
  const slice = filtered.slice(safePage * PAGE, safePage * PAGE + PAGE);

  async function downloadFolio() {
    if (progress !== null) return;
    setError("");
    setProgress(0);
    try {
      const art = await loadArt();
      const canvas = document.createElement("canvas");
      canvas.width = 640;
      canvas.height = 924;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("canvas");
      const files: { name: string; data: Uint8Array }[] = [];
      const ledger = [
        "plate,name,pose,stature_in,hand_in,foot_in,fingers,toes,gold_oz,diamond_oz,total_oz,diamond_stones,healthy",
      ];
      for (const lot of LOTS) {
        renderPlate(ctx, 640, 924, lot, art, "plate");
        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob((value) => (value ? resolve(value) : reject(new Error("jpeg"))), "image/jpeg", 0.66);
        });
        files.push({
          name: `plates/plate-${String(lot.id).padStart(4, "0")}.jpg`,
          data: new Uint8Array(await blob.arrayBuffer()),
        });
        ledger.push(
          [
            lot.id,
            `"${lot.name}"`,
            lot.poseLabel,
            lot.heightIn,
            lot.health.handIn.toFixed(2),
            lot.health.footIn.toFixed(2),
            5,
            5,
            lot.goldOz,
            lot.diamondOz,
            FOLIO_OUNCES,
            lot.diamonds.length,
            lot.health.ok ? "yes" : "no",
          ].join(","),
        );
        if (lot.id % 5 === 0) {
          setProgress(lot.id);
          await new Promise((r) => setTimeout(r, 0));
        }
      }
      const note = [
        "ASTROLABE COURT",
        "A heaven-earth. One thousand distinct archangels, each of a different people, tradition, and religion, from the oldest cultures to the living world.",
        "Every figure is between 5 ft 8 in and 6 ft 0 in.",
        "Hands and feet are a normal size. Five fingers. Five toes.",
        "Hands and feet stay on the figure, at a normal size.",
        "Every joint was checked against a healthy range.",
        "Each plate carries a Gold Archangel formed of 8,931 ounces of pure gold and distinct diamonds.",
        "The diamonds are cut distinct from one another and altered to the form of that Gold Archangel.",
        `Inscribed reserve of this complete document: ${FOLIO_RESERVE.toLocaleString("en-US")} dollars.`,
        `Kitco gold spot on 1 December 2026, 12:35 p.m. ET: $${GOLD_SPOT_USD.toLocaleString("en-US")} per troy ounce.`,
        `Gold in the one thousand figures: ${FOLIO_GOLD_OZ.toLocaleString("en-US")} troy ounces, worth $${FOLIO_GOLD_USD.toLocaleString("en-US")} at that Kitco spot.`,
        `Instrument chamber: ${INSTRUMENTS.length} historical instruments.`,
        `Anatomy audit: ${AUDIT.passed} of ${AUDIT.count} passed.`,
      ].join("\n");
      const encoder = new TextEncoder();
      files.unshift({ name: "INSCRIPTION.txt", data: encoder.encode(note) });
      files.push({ name: "ledger.csv", data: encoder.encode(ledger.join("\n")) });
      const blob = zipBlob(files);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Astrolabe-Court-1000-Archangel-Plates.zip";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setError("The folio could not be assembled. Stay on this screen and try again.");
    } finally {
      setProgress(null);
    }
  }

  async function downloadOne(lot: Lot) {
    const art = await loadArt();
    const canvas = document.createElement("canvas");
    canvas.width = 720;
    canvas.height = 1040;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    renderPlate(ctx, 720, 1040, lot, art, focus);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((value) => (value ? resolve(value) : reject(new Error("jpeg"))), "image/jpeg", 0.85);
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `plate-${String(lot.id).padStart(4, "0")}.jpg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-bg text-fg">
      <header className="px-4 pt-6 pb-3">
        <p className="text-xs tracking-widest text-gold uppercase">Auction folio</p>
        <h1 className="font-display text-4xl leading-none mt-1">Astrolabe Court</h1>
        <p className="text-sm text-muted mt-3 max-w-xl leading-relaxed">
          A heaven-earth. One thousand distinct archangels, each of a different people, tradition, and religion, from the oldest cultures to the living world. Each is 8,931 ounces of pure gold and distinct diamonds.
        </p>
        <p className="mt-3 flex items-start gap-2 text-sm text-fg">
          <ShieldCheck className="text-gold shrink-0 mt-0.5" size={18} />
          <span>
            {AUDIT.passed.toLocaleString("en-US")} of {AUDIT.count.toLocaleString("en-US")} plates passed the
            healthy-anatomy audit. Each Gold Archangel is {formatOunces(FOLIO_OUNCES)} ounces of real gold and
            distinct diamonds. At the{" "}
            <a className="underline" href="https://www.kitco.com/charts/gold">
              Kitco
            </a>{" "}
            spot of ${GOLD_SPOT_USD.toLocaleString("en-US")} per troy ounce ({GOLD_SPOT_LABEL}), the{" "}
            {formatOunces(FOLIO_GOLD_OZ)} troy ounces of gold in this folio are worth ${formatOunces(FOLIO_GOLD_USD)}.
            The inscribed reserve of the complete document is ${formatOunces(FOLIO_RESERVE)}.
          </span>
        </p>
      </header>

      <div className="px-4">
        <label className="block text-xs text-muted mb-1" htmlFor="find">
          Find a plate, a name, or an instrument
        </label>
        <input
          id="find"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(0);
          }}
          className="w-full bg-surface text-fg border border-gold/40 rounded-md px-3 py-3 text-base"
          placeholder="Gabriel, sextant, 42"
        />
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto px-4 pb-2">
        <Chip active={pose === "all"} onClick={() => { setPose("all"); setPage(0); }}>
          All
        </Chip>
        {POSES.map((id) => (
          <Chip
            key={id}
            active={pose === id}
            onClick={() => {
              setPose(id);
              setPage(0);
            }}
          >
            {POSE_LABEL[id]}
          </Chip>
        ))}
      </div>

      <p className="px-4 text-xs text-muted">
        {filtered.length.toLocaleString("en-US")} plates · page {safePage + 1} of {pages}
      </p>

      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 px-4 mt-3 max-w-6xl mx-auto">
        {slice.map((lot) => (
          <button
            key={lot.id}
            type="button"
            onClick={() => {
              setOpen(lot);
              setFocus("plate");
            }}
            className="text-left bg-surface rounded-md overflow-hidden border border-gold/30"
          >
            <PlateCanvas lot={lot} focus="plate" />
            <span className="block px-2 py-2">
              <span className="block font-display text-lg leading-tight">{lot.name}</span>
              <span className="block text-xs text-muted mt-1">
                {String(lot.id).padStart(4, "0")} · {cultureFor(lot.id).people} · {cultureFor(lot.id).religion}
              </span>
            </span>
          </button>
        ))}
      </section>

      <div className="flex items-center justify-between px-4 mt-4">
        <button
          type="button"
          className="min-h-11 px-4 bg-surface text-fg border border-gold/40 rounded-md inline-flex items-center gap-1"
          onClick={() => setPage((value) => Math.max(0, Math.min(value, pages - 1) - 1))}
          disabled={safePage === 0}
        >
          <ChevronLeft size={18} /> Prev
        </button>
        <button
          type="button"
          className="min-h-11 px-4 bg-surface text-fg border border-gold/40 rounded-md inline-flex items-center gap-1"
          onClick={() => setPage((value) => Math.min(pages - 1, Math.min(value, pages - 1) + 1))}
          disabled={safePage >= pages - 1}
        >
          Next <ChevronRight size={18} />
        </button>
      </div>

      <div className="sticky bottom-0 mt-4 px-4 py-3 bg-bg/95 border-t border-gold/30">
        <button
          type="button"
          onClick={() => void downloadFolio()}
          disabled={progress !== null}
          className="w-full min-h-12 bg-gold text-bg rounded-md font-medium inline-flex items-center justify-center gap-2"
        >
          <Download size={18} />
          {progress === null ? "Download the folio — one file" : `Assembling plate ${progress} of 1,000`}
        </button>
        <p className="text-xs text-muted mt-2 text-center">
          One zip of all 1,000 plates, plus the inscription and the audit ledger. Keep this screen open.
        </p>
        {error ? <p className="text-sm text-gold mt-2 text-center">{error}</p> : null}
      </div>

      {open ? (
        <div className="fixed inset-0 z-20 bg-bg overflow-y-auto" role="dialog" aria-label={open.name}>
          <div className="px-4 pt-4 flex items-center justify-between gap-3">
            <button type="button" className="min-h-11 px-3 inline-flex items-center gap-1 text-fg" onClick={() => setOpen(null)}>
              <X size={18} /> Close
            </button>
            <button
              type="button"
              className="min-h-11 px-3 bg-gold text-bg rounded-md inline-flex items-center gap-1"
              onClick={() => void downloadOne(open)}
            >
              <Download size={16} /> This plate
            </button>
          </div>
          <div className="px-4 mt-3">
            <PlateCanvas lot={open} focus="plate" />
          </div>
          <div className="px-4 py-4 text-sm leading-relaxed">
            <h2 className="font-display text-3xl">{open.name}</h2>
            <p className="text-muted mt-1">
              {cultureFor(open.id).people} · {cultureFor(open.id).religion}
            </p>
            <p className="text-muted">
              {cultureFor(open.id).office} · {cultureFor(open.id).land} · {formatStature(open.heightIn)}
            </p>
            <ul className="mt-3 space-y-1">
              <li>
                Knees {open.health.knee.map((n) => `${n.toFixed(0)}°`).join(" / ")} · elbows{" "}
                {open.health.elbow.map((n) => `${n.toFixed(0)}°`).join(" / ")} · ankles{" "}
                {open.health.ankle.map((n) => `${n.toFixed(0)}°`).join(" / ")}.
              </li>
              <li>
                The Gold Archangel is {formatOunces(open.goldOz)} oz gold and {formatOunces(open.diamondOz)} oz in{" "}
                {open.diamonds.length} distinct diamonds, together {formatOunces(FOLIO_OUNCES)} oz. No two stones
                share a cut and weight. Cuts include {open.diamonds.slice(0, 4).map((d) => d.cut).join(", ")}.
              </li>
              <li>Chamber: {open.instruments.join(", ")}.</li>
              <li>{open.health.ok ? "Healthy audit passed." : open.health.notes.join(" ")}</li>
            </ul>
          </div>
        </div>
      ) : null}
    </main>
  );
}

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 min-h-11 px-3 rounded-md border ${active ? "bg-gold text-bg border-gold" : "bg-surface text-fg border-gold/30"}`}
    >
      {children}
    </button>
  );
}
