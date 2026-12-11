// Pure helpers for animating a statistic from zero up to its real value.
// A figure is kept as authored text (e.g. "389,000+" or "27 of 34") and split
// into the numbers inside it, so the words, separators and suffixes never move.

export type FigureSegment =
  | { kind: "text"; text: string }
  | { kind: "number"; value: number; grouped: boolean; decimals: number };

const NUMBER_PATTERN = /\d[\d,]*(?:\.\d+)?/g;

export function parseFigure(figure: string): FigureSegment[] {
  const segments: FigureSegment[] = [];
  let cursor = 0;

  for (const match of figure.matchAll(NUMBER_PATTERN)) {
    const raw = match[0];
    const index = match.index ?? 0;

    if (index > cursor) {
      segments.push({ kind: "text", text: figure.slice(cursor, index) });
    }

    const value = Number(raw.replace(/,/g, ""));
    if (Number.isFinite(value)) {
      const fraction = raw.split(".")[1] ?? "";
      segments.push({
        kind: "number",
        value,
        grouped: raw.includes(","),
        decimals: fraction.length,
      });
    } else {
      segments.push({ kind: "text", text: raw });
    }

    cursor = index + raw.length;
  }

  if (cursor < figure.length) {
    segments.push({ kind: "text", text: figure.slice(cursor) });
  }

  return segments;
}

export function formatNumber(value: number, segment: { grouped: boolean; decimals: number }): string {
  const fixed = segment.decimals > 0 ? value.toFixed(segment.decimals) : Math.round(value).toString();
  if (!segment.grouped) return fixed;

  const [whole = "0", fraction] = fixed.split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fraction ? `${grouped}.${fraction}` : grouped;
}

export function figureAtProgress(segments: FigureSegment[], progress: number): string {
  return segments
    .map((segment) =>
      segment.kind === "text" ? segment.text : formatNumber(segment.value * progress, segment),
    )
    .join("");
}

export function figureHasNumber(segments: FigureSegment[]): boolean {
  return segments.some((segment) => segment.kind === "number" && segment.value > 0);
}

export function easeOutCubic(t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  return 1 - (1 - clamped) ** 3;
}
