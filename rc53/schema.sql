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
