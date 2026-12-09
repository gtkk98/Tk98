/**
 * Determines whether the annual December holiday theme should be active.
 * Scheduled automatically for December 1 – December 31 every year.
 */
export function isDecemberSeason(date: Date = new Date()): boolean {
  return date.getMonth() === 11;
}

export function getSeasonYear(date: Date = new Date()): number {
  return date.getFullYear();
}
