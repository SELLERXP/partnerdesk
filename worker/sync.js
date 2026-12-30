// Atomic compare-and-swap. A revision is a consistent snapshot including deletions.
export async function sync(request, env, headers) {
  if (!env.DB) return new Response(null, { status: 503 });
  const owner = "admin";
  const raw = await request.text();
  if (raw.length > 60000) return new Response(null, { status: 413 });
  const data = JSON.parse(raw);
  const get = async () =>
    (await env.DB.prepare(
      "SELECT version,payload,updated_at FROM sync_changes WHERE owner=? ORDER BY version DESC LIMIT 1",
    )
      .bind(owner)
      .first()) || { version: 0, payload: null };
  if (data?.action === "read") return Response.json(await get(), { headers });
  if (
    data?.action !== "write" ||
    !Number.isSafeInteger(data.version) ||
    data.version < 0 ||
    typeof data.payload !== "string"
  )
    return new Response(null, { status: 400 });
  const sealed = JSON.parse(data.payload);
  if (
    sealed?.format !== "pd-aes-v1" ||
    !["salt", "iv", "cipher"].every(
      (k) =>
        typeof sealed[k] === "string" && /^[A-Za-z0-9+/]+=*$/.test(sealed[k]),
    )
  )
    return new Response(null, { status: 400 });
  const row = await env.DB.prepare(
    "INSERT INTO sync_changes(owner,payload) SELECT ?,? WHERE (SELECT COALESCE(MAX(version),0) FROM sync_changes WHERE owner=?)=? RETURNING version",
  )
    .bind(owner, data.payload, owner, data.version)
    .first();
  return row
    ? Response.json(row, { headers })
    : new Response(null, { status: 409 });
}
