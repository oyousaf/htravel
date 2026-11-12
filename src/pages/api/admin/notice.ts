import type { APIRoute } from "astro";
import { isAuthed, json } from "../../../lib/adminAuth";
import { saveNotice, validateNotice } from "../../../lib/notice";

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAuthed(cookies)) return json({ error: "Your session has expired. Log in again." }, 401);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const result = validateNotice(body);
  if (!result.ok) return json({ error: result.error }, 400);
  await saveNotice(result.value);
  return json({ ok: true, notice: result.value });
};
