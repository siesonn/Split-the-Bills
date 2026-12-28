-- One running total per article and reaction. No visitors, no dates.
CREATE TABLE IF NOT EXISTS reactions (article TEXT NOT NULL, reaction TEXT NOT NULL, total INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (article, reaction)) WITHOUT ROWID;
