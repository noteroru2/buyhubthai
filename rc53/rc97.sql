CREATE TABLE IF NOT EXISTS rc97_deals (
 book TEXT NOT NULL, id TEXT NOT NULL, rev INTEGER NOT NULL CHECK(rev>0),
 site TEXT NOT NULL, source TEXT NOT NULL CHECK(source IN ('guide','site','unknown')),
 lead TEXT NOT NULL, state TEXT NOT NULL CHECK(state IN ('open','lost','stock','sold','void')),
 bought TEXT, sold TEXT, cost INTEGER, price INTEGER, extra INTEGER NOT NULL,
 updated TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(book,id,rev)
) WITHOUT ROWID;
