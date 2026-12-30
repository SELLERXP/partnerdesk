-- Single-owner workspace, never shared across deployments.
CREATE TABLE IF NOT EXISTS sync_changes (
  version INTEGER PRIMARY KEY AUTOINCREMENT,
  owner TEXT NOT NULL,
  payload TEXT NOT NULL,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS owner_version ON sync_changes(owner,version);
