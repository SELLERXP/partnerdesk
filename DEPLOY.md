# PartnerDesk on Cloudflare Pages

Connect this GitHub repository to **Pages** using Git integration. Use branch `main`, framework None, no build command, output directory `pages`. Keep Pages Functions enabled and set fail mode to closed. Never deploy the directory to a static-only host.

Set a secret named `DESK_PASSWORD` in Cloudflare Pages production settings before deployment. Generate a unique random ASCII password of at least 16 characters. Redeploy after changes. Unconfigured environments return 503. Sign in over HTTPS as `admin`. Use a private browser window on shared devices and close it after use.

The repository contains no account data. Keep all credentials, exports and backups out of Git. The optional Partner API key passes through the Worker to PartnerStack on each manual sync. No database is configured. Offers and leads stay in browser storage on each origin. Use the backup and restore buttons to move them. Only share the exported marketing page after review.
