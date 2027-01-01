-- Ritavo anonymous download request counter schema (idempotent).
-- Privacy invariant: never stores raw IP addresses, fingerprints, or persistent visitor IDs.

CREATE TABLE IF NOT EXISTS download_counters (
  id TEXT PRIMARY KEY CHECK (id = 'ritavo_exe_v1'),
  baseline_users INTEGER NOT NULL DEFAULT 692 CHECK (baseline_users = 692),
  request_count INTEGER NOT NULL DEFAULT 0 CHECK (request_count >= 0),
  tracking_started_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

INSERT OR IGNORE INTO download_counters (
  id,
  baseline_users,
  request_count,
  tracking_started_at,
  updated_at
) VALUES (
  'ritavo_exe_v1',
  692,
  0,
  strftime('%Y-%m-%dT%H:%M:%SZ', 'now'),
  strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
);

CREATE TABLE IF NOT EXISTS download_events (
  event_id TEXT PRIMARY KEY,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_download_events_created_at
  ON download_events (created_at);

CREATE TRIGGER IF NOT EXISTS trg_download_events_after_insert
AFTER INSERT ON download_events
BEGIN
  UPDATE download_counters
  SET
    request_count = request_count + 1,
    updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
  WHERE id = 'ritavo_exe_v1';
END;

CREATE TABLE IF NOT EXISTS rate_limit_buckets (
  bucket_key TEXT PRIMARY KEY,
  hits INTEGER NOT NULL DEFAULT 1,
  expires_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rate_limit_buckets_expires_at
  ON rate_limit_buckets (expires_at);
