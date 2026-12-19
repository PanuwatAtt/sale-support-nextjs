export function expandMultiRange(
  prefix: string,
  rangeInput: string,
  excludeInput?: string | null
): string[] {
  const excludes = new Set<number>();
  if (excludeInput) {
    for (const part of excludeInput.split(",")) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      const n = Number(trimmed);
      if (Number.isInteger(n)) excludes.add(n);
    }
  }

  const results: string[] = [];
  for (const segment of rangeInput.split(",")) {
    const seg = segment.trim();
    if (!seg) continue;

    if (seg.includes("-")) {
      const [rawStart, rawEnd] = seg.split("-").map((s) => s.trim());
      const start = Number(rawStart);
      const end = Number(rawEnd);
      if (Number.isInteger(start) && Number.isInteger(end) && end >= start) {
        const padLen = rawStart.length;
        for (let n = start; n <= end; n++) {
          if (!excludes.has(n)) {
            results.push(`${prefix}${String(n).padStart(padLen, "0")}`);
          }
        }
      }
    } else {
      const single = Number(seg);
      if (Number.isInteger(single) && !excludes.has(single)) {
        results.push(`${prefix}${seg}`);
      }
    }
  }

  return results;
}