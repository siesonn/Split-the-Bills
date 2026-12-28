-- One row per answer to "Why are you single?". Saving one means both agreements were ticked. status: new, yes (okay to post), posted.
CREATE TABLE IF NOT EXISTS answers (id INTEGER PRIMARY KEY, code TEXT NOT NULL UNIQUE, day TEXT NOT NULL, years TEXT NOT NULL, why TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'new');
CREATE INDEX IF NOT EXISTS answers_day ON answers (day);
-- One row per message from the Say hello page. name and email are empty unless they were given. status: new, done.
CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY, day TEXT NOT NULL, about TEXT NOT NULL, message TEXT NOT NULL, name TEXT NOT NULL DEFAULT '', email TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'new');
CREATE INDEX IF NOT EXISTS messages_day ON messages (day);
