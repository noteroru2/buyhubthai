CREATE TABLE IF NOT EXISTS rc88_drafts (
 day TEXT NOT NULL, site TEXT NOT NULL, slug TEXT NOT NULL, payload TEXT NOT NULL,
 PRIMARY KEY(day,site), UNIQUE(site,slug)
);
