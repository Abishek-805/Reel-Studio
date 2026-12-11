import type { Caption } from "@remotion/captions";

/**
 * Find the spoken start timestamp (seconds) of the first caption token containing `needle`.
 * Falls back cleanly to `fallbackSec` if a phrase word is skipped or re-ordered.
 */
export function findWordSec(
  captions: Caption[],
  needle: string,
  fallbackSec: number,
  minSec = 0
): number {
  const clean = needle.trim().toLowerCase();
  for (const cap of captions) {
    if (cap.startMs / 1000 < minSec) continue;
    const token = cap.text.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
    if (token.includes(clean)) {
      return cap.startMs / 1000;
    }
  }
  return fallbackSec;
}
