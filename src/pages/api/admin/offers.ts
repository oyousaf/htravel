import type { APIRoute } from "astro";
import { isAuthed, json } from "../../../lib/adminAuth";
import { saveDeals, validateDeals } from "../../../lib/flightDeals";

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAuthed(cookies)) return json({ error: "Your session has expired. Log in again." }, 401);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const result = validateDeals(body);
  if (!result.ok) return json({ error: result.error }, 400);
  await saveDeals(result.value);
  return json({ ok: true });
};
