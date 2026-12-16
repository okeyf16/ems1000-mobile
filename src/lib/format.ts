/** Data older than this is shown greyed as "old" (contract v0.3; never disables commands). */
export const STALE_AFTER_S = 150;

/** "updated 34 s ago" / "updated 3 min ago" / "updated 2 h ago" */
export function formatAge(ageS: number): string {
  if (ageS < 60) return `updated ${Math.max(0, Math.round(ageS))} s ago`;
  if (ageS < 3600) return `updated ${Math.round(ageS / 60)} min ago`;
  if (ageS < 86_400) return `updated ${Math.round(ageS / 3600)} h ago`;
  return `updated ${Math.round(ageS / 86_400)} d ago`;
}

export function isStale(ageS: number): boolean {
  return ageS > STALE_AFTER_S;
}
