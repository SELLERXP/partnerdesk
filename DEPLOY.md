# Deployment

## Public local-first edition

Publish only docs/ on GitHub Pages. Select the reviewed branch and /docs in Settings → Pages. Anyone can load the application. Data belongs to the browser origin. Other sites under the same origin may access storage, so prefer a dedicated origin for sensitive records. Never publish pages/ directly.

## Protected Cloudflare Worker

Back up existing data. Test on a separate staging Worker before changing production. Use the repository root and wrangler.jsonc. The Worker handles requests before assets. Keep the LOGIN_LIMIT binding with five login attempts per minute per IP at the serving location.

1. Run `npm ci` and `npm run build`. Use a compatible Wrangler 4 release. Authenticate with `npx wrangler login`.
2. Set DESK_PASSWORD (16 or more characters) and SESSION_SECRET (independent random secret of at least 32 characters) in Cloudflare Variables and Secrets as secrets. For an existing Worker you can instead use the interactive commands below. Never put the values in Git, logs or command arguments.
3. Deploy only after approval. For a connected build use `npm ci && npm run build` and deploy from the root with `npx wrangler deploy`.

```sh
npx wrangler secret put DESK_PASSWORD
npx wrangler secret put SESSION_SECRET
npx wrangler deploy
```

Check login in each language, failed attempts, logout, and direct asset denial. Sessions expire after eight hours. Change SESSION_EPOCH to a new unique value and redeploy to revoke all sessions. Rotate SESSION_SECRET on exposure. Password changes alone do not revoke cookies. Signing out does not erase browser data. Use a private device.

## Optional integrations

Leave integrations disconnected unless their privacy, pricing and access controls have been reviewed. AI and AI_MODEL configure Workers AI. N8N_URL and CAMPAIGN_WEBHOOK are HTTPS secrets for manual actions. Only connect workflows that keep drafts private and require manual approval. Never connect an automatic sender.

For optional encrypted snapshots, create a dedicated D1 database only after approving usage. Apply schema.sql with `npx wrangler d1 execute DATABASE_NAME --remote --file=schema.sql`. Add a d1_databases array in wrangler.jsonc containing an object with binding DB, database_name and database_id for that instance. Redeploy and verify with synthetic data on two devices.

One deployment represents one owner. Each upload appends a complete encrypted snapshot. The vault endpoint limits the serialized request to 60,000 characters. A stale revision returns HTTP 409. Preview and save the remote copy before choosing which version to keep. There is no automatic record merge. Old revisions persist until the database operator removes them. Monitor storage and costs.
