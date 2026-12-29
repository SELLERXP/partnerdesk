# PartnerDesk on Cloudflare Workers

Connect main with Workers Builds, root /, no build command, deploy command `npx wrangler deploy`. The Worker checks authentication before serving assets. Never deploy pages alone.

Under Worker Settings → Variables and Secrets, add a runtime secret DESK_PASSWORD with a unique random ASCII password of at least 16 characters. Save and deploy. Sign in over HTTPS as admin. Without a valid secret the Worker returns 503.

The repository contains no account data. Keep all credentials, exports and backups out of Git. The optional Partner API key passes through the Worker to PartnerStack on each manual sync. No database is configured. Offers and leads stay in browser storage on each origin. Use the backup and restore buttons to move them. Only share the exported marketing page after review.
