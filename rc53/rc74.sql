CREATE TABLE IF NOT EXISTS rc74_usage(
 day TEXT PRIMARY KEY, reserve INTEGER NOT NULL CHECK(reserve>0),
 state TEXT NOT NULL, report TEXT, input_tokens INTEGER, output_tokens INTEGER
);
