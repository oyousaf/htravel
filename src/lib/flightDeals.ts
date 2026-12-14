import { redis } from "./redis";
import { isUpcoming } from "./packages";
import { flightDeals, type FlightDeal } from "../data/flightDeals";

// Saved by deal id, so adding, removing or reordering deals in the data file
// never applies one deal's prices to another.
export type DealEdit = { enabled: boolean; adult: number; child: number };
export type DealEdits = Record<string, DealEdit>;

export type DealView = FlightDeal & { enabled: boolean; departDate: string; returnDate: string };

const KEY = "offers:flights";
let memory: DealEdits | null = null;

async function getEdits(): Promise<DealEdits> {
  if (!redis) return memory ?? {};
  return (await redis.get<DealEdits>(KEY)) ?? {};
}

// Every deal with saved edits applied, for the dashboard.
export async function getDeals(): Promise<DealView[]> {
  const edits = await getEdits().catch(() => ({}) as DealEdits);
  return flightDeals.map((d) => {
    const e = edits[d.id];
    return {
      ...d,
      enabled: e?.enabled ?? true,
      adult: e?.adult ?? d.adult,
      child: e?.child ?? d.child,
      departDate: d.flights[0].date,
      returnDate: d.flights[d.flights.length - 1].date,
    };
  });
}

// The deals the public sees: switched on and not yet departed, soonest first.
export async function getLiveDeals(): Promise<DealView[]> {
  return (await getDeals())
    .filter((d) => d.enabled && isUpcoming(d.departDate))
    .sort((a, b) => a.departDate.localeCompare(b.departDate));
}

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function price(value: unknown, label: string): number {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1 || n > 100000) throw new Error(`${label} must be a whole number of pounds.`);
  return n;
}

export function validateDeals(body: Record<string, unknown>): Result<DealEdits> {
  try {
    const raw = (body.deals ?? {}) as Record<string, unknown>;
    const value: DealEdits = {};
    for (const deal of flightDeals) {
      const e = raw[deal.id] as Record<string, unknown> | undefined;
      if (!e) throw new Error("The form is out of date. Reload the page and try again.");
      value[deal.id] = {
        enabled: e.enabled === true,
        adult: price(e.adult, `${deal.destination.city} adult price`),
        child: price(e.child, `${deal.destination.city} youth & child price`),
      };
    }
    return { ok: true, value };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Invalid details." };
  }
}

export async function saveDeals(edits: DealEdits): Promise<void> {
  if (!redis) memory = edits;
  else await redis.set(KEY, edits);
}
