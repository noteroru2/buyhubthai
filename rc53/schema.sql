CREATE TABLE IF NOT EXISTS rc53_click (
  site TEXT NOT NULL CHECK(site IN ('korat','khonkaen','ubon','camera','buyhubthai')),
  id TEXT NOT NULL,
  day TEXT NOT NULL DEFAULT (date('now','+7 hours')),
  product_group TEXT NOT NULL,
  cta_location TEXT NOT NULL,
  page_path TEXT NOT NULL,
  device_context TEXT NOT NULL,
  PRIMARY KEY(site,id)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS rc53_days ON rc53_click(day,site);

CREATE TABLE IF NOT EXISTS rc59_round (slot INTEGER PRIMARY KEY, checked INTEGER NOT NULL, checks TEXT NOT NULL);

CREATE TABLE IF NOT EXISTS rc60_incident (
 site TEXT NOT NULL, started INTEGER NOT NULL, confirmed INTEGER NOT NULL,
 reason TEXT NOT NULL, recovered INTEGER, PRIMARY KEY(site,started)
) WITHOUT ROWID;
CREATE UNIQUE INDEX IF NOT EXISTS rc60_one_open ON rc60_incident(site) WHERE recovered IS NULL;

CREATE TABLE IF NOT EXISTS rc62_receipt (
 site TEXT NOT NULL, kind TEXT NOT NULL, device TEXT NOT NULL, sha TEXT NOT NULL,
 placement TEXT NOT NULL, checked INTEGER NOT NULL,
 PRIMARY KEY(site,kind,device)
) WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS rc64_home (
 slot INTEGER PRIMARY KEY, checked INTEGER NOT NULL, checks TEXT NOT NULL
);
