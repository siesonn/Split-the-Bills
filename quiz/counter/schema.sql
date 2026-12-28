-- One row per card. Nothing about who answered or when.
CREATE TABLE IF NOT EXISTS tally (card TEXT PRIMARY KEY, yes INTEGER NOT NULL DEFAULT 0, no INTEGER NOT NULL DEFAULT 0) WITHOUT ROWID;
INSERT OR IGNORE INTO tally (card) VALUES ('stood-up'),('split-bill'),('you-ghosted'),('photos'),('marriage'),('scam-money'),('looked-up'),('ghosted'),('situationship'),('fake-emergency'),('scam-crisis'),('the-ex'),('second-date');
