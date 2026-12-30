import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { sync } from "./worker/sync.js";
import assert from "node:assert/strict";
import { seal, unseal } from "./src/vault.js";
const db = new DatabaseSync(":memory:");
db.exec(readFileSync("schema.sql", "utf8"));
const env = {
  DB: {
    prepare: (sql) => ({
      bind: (...values) => ({
        first: async () => db.prepare(sql).get(...values),
      }),
    }),
  },
};
const run = (body) =>
  sync(
    new Request("https://test.local/vault", {
      method: "POST",
      body: JSON.stringify(body),
    }),
    env,
    {},
  );
const password = crypto.randomUUID(),
  payload = await seal("test", password);
assert.equal((await (await run({ action: "read" })).json()).version, 0);
const data = { action: "write", version: 0, payload };
assert.equal((await run(data)).status, 200);
assert.equal((await run(data)).status, 409);
assert.equal((await run({ ...data, version: 1 })).status, 200);
const result = await (await run({ action: "read" })).json();
assert.equal(result.version, 2);
assert.equal(await unseal(result.payload, password), "test");
await assert.rejects(() => unseal(result.payload, crypto.randomUUID()));
assert.equal(db.prepare("select count(*) n from sync_changes").get().n, 2);
console.log("Sync OK");
