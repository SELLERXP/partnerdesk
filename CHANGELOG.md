# Changes

## Unreleased · schema 4

- Back up and import the three legacy stores, preserve row identities, support recovery and undo deletion.
- Separate Worker signing credentials, rate limit login, support session revocation and protect responses and CSV output.
- Bundle JavaScript modules with esbuild and add static checks.
- Add mobile layouts, keyboard controls, dark mode, sample data and list tools.
- Add financial charts, tracking links, follow-up history, encrypted exports, offline caching and optional versioned D1 snapshots.
- Add portable browser, unit and Worker tests and deployment guidance.

Before upgrading, export existing data and configure SESSION_SECRET and LOGIN_LIMIT for the Worker. The public and protected editions have separate browser storage when hosted on different origins.
