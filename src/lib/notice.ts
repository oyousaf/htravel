import { redis } from "./redis";
import { isValidYmd, todayInLondon } from "./packages";

// A message the client can pin to the top of the homepage when something unexpected
// happens: a bereavement, an office closure, an airline strike.
export type NoticeTone = "notice" | "urgent";

export interface Notice {
  enabled: boolean;
  tone: NoticeTone;
  title: string; // optional headline, e.g. "Office closed today"
  message: string;
  until: string; // YYYY-MM-DD, last day shown; "" keeps it up until switched off
  updatedAt: string;
}

const KEY = "notice:homepage";

export const emptyNotice: Notice = { enabled: false, tone: "notice", title: "", message: "", until: "", updatedAt: "" };

let memory: Notice | null = null;

export async function getNotice(): Promise<Notice> {
  if (!redis) return memory ?? emptyNotice;
  return (await redis.get<Notice>(KEY)) ?? emptyNotice;
}

// The notice as the public sees it: null when it's off, empty or past its end date.
export async function getLiveNotice(): Promise<Notice | null> {
  const notice = await getNotice().catch(() => null);
  if (!notice?.enabled || !notice.message) return null;
  if (notice.until && notice.until < todayInLondon()) return null;
  return notice;
}

// "Monday 16 November": the Monday after today (a week away when today is Monday).
export function nextMonday(today = todayInLondon()): string {
  const base = new Date(`${today}T00:00:00Z`);
  const ahead = (8 - base.getUTCDay()) % 7 || 7;
  return new Date(base.getTime() + ahead * 24 * 60 * 60 * 1000).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export const TITLE_MAX = 80;
export const MESSAGE_MAX = 400;

export function validateNotice(body: Record<string, unknown>): Result<Notice> {
  const enabled = body.enabled === true;
  const tone: NoticeTone = body.tone === "urgent" ? "urgent" : "notice";
  const title = typeof body.title === "string" ? body.title.trim() : "";
  // Keep line breaks the client typed, but collapse runs of blank lines.
  const message = typeof body.message === "string" ? body.message.trim().replace(/\n{3,}/g, "\n\n") : "";
  const until = typeof body.until === "string" ? body.until : "";

  if (title.length > TITLE_MAX) return { ok: false, error: `The headline is too long (${TITLE_MAX} characters max).` };
  if (message.length > MESSAGE_MAX) return { ok: false, error: `The message is too long (${MESSAGE_MAX} characters max).` };
  if (enabled && !message) return { ok: false, error: "Write a message before switching the banner on." };
  if (until && !isValidYmd(until)) return { ok: false, error: "Enter a valid end date." };
  if (enabled && until && until < todayInLondon()) return { ok: false, error: "The end date has already passed." };

  return { ok: true, value: { enabled, tone, title, message, until, updatedAt: new Date().toISOString() } };
}

export async function saveNotice(notice: Notice): Promise<void> {
  if (!redis) memory = notice;
  else await redis.set(KEY, notice);
}
