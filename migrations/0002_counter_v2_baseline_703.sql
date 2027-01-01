-- Backward-compatible, idempotent cutover migration for Ritavo combined counter (v2).
-- Fixed reference baseline = 703 (692 reported users + 11 past GitHub downloads snapshot).
-- Records the existing download_counters.request_count once as request_offset without
-- deleting or mutating historical rows, so:
--   visible_total = 703 + max(0, request_count - request_offset)
-- If rolled back, download_counters remains completely intact for Worker v1.

CREATE TABLE IF NOT EXISTS counter_cutovers (
  counter_id TEXT PRIMARY KEY,
  reference_base INTEGER NOT NULL CHECK (reference_base = 703),
  reported_users INTEGER NOT NULL CHECK (reported_users = 692),
  past_github_downloads INTEGER NOT NULL CHECK (past_github_downloads = 11),
  request_offset INTEGER NOT NULL CHECK (request_offset >= 0),
  cutover_at TEXT NOT NULL
);

INSERT OR IGNORE INTO counter_cutovers (
  counter_id,
  reference_base,
  reported_users,
  past_github_downloads,
  request_offset,
  cutover_at
)
SELECT
  id,
  703,
  692,
  11,
  request_count,
  strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
FROM download_counters
WHERE id = 'ritavo_exe_v1';
