import type { NewTrip } from "../api/trips";

/** Property values Pendo accepts on a Track Event. */
export type TrackProperties = Record<string, string | number | boolean>;

declare global {
  interface Window {
    /** The Pendo agent, when its install snippet is on the page. */
    pendo?: {
      track: (event: string, properties?: TrackProperties) => void;
    };
  }
}

/**
 * Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded, and never
 * throws, so tracking can't break the flow it's measuring. Pendo attaches the visitor and
 * account itself, so don't pass them as properties.
 */
export function trackEvent(name: string, properties: TrackProperties = {}): void {
  try {
    window.pendo?.track(name, properties);
  } catch {
    // Tracking failures must not affect the app.
  }
}

/** Trip length in days, counting the start and end dates, or 0 when the dates can't be read. */
export function tripLengthDays(trip: Pick<NewTrip, "startDate" | "endDate">): number {
  const start = Date.parse(trip.startDate);
  const end = Date.parse(trip.endDate);
  if (Number.isNaN(start) || Number.isNaN(end)) return 0;
  return Math.max(0, Math.round((end - start) / 86_400_000) + 1);
}
