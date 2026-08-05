import { getStore } from "@netlify/blobs";

// One JSON blob holds the whole tracker state.
const KEY = "state";
const STORE = "snooze-tracker";

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export default async (req) => {
  const store = getStore(STORE);

  // ---- READ: anyone with the link can view the live data ----
  if (req.method === "GET") {
    const data = await store.get(KEY, { type: "json" });
    return json(data || {}); // {} until the first save seeds it
  }

  // ---- WRITE: gated by an optional editor token ----
  if (req.method === "POST") {
    const required = process.env.EDIT_TOKEN || "";
    if (required) {
      const got = req.headers.get("x-edit-token") || "";
      if (got !== required) return json({ error: "unauthorized" }, 401);
    }

    let body;
    try {
      body = await req.json();
    } catch {
      return json({ error: "invalid JSON" }, 400);
    }
    if (!body || !Array.isArray(body.suppliers)) {
      return json({ error: "payload must include a suppliers array" }, 400);
    }

    await store.setJSON(KEY, body);
    return json({ ok: true, savedAt: new Date().toISOString() });
  }

  return json({ error: "method not allowed" }, 405);
};
