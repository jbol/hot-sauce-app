-- Users table
CREATE TABLE IF NOT EXISTS users (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  username       TEXT    NOT NULL UNIQUE,
  email          TEXT    NOT NULL UNIQUE,
  password_hash  TEXT    NOT NULL,
  created_at     DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Hot sauces table
CREATE TABLE IF NOT EXISTS sauces (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  name           TEXT    NOT NULL,
  brand          TEXT    NOT NULL,
  description    TEXT,
  pepper_type    TEXT,
  scoville_min   INTEGER,
  scoville_max   INTEGER,
  image_url      TEXT,
  added_by       INTEGER NOT NULL REFERENCES users(id),
  created_at     DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Reviews table (one review per user per sauce)
CREATE TABLE IF NOT EXISTS reviews (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id        INTEGER NOT NULL REFERENCES users(id),
  sauce_id       INTEGER NOT NULL REFERENCES sauces(id) ON DELETE CASCADE,
  overall_rating INTEGER NOT NULL CHECK (overall_rating BETWEEN 1 AND 5),
  heat_rating    INTEGER NOT NULL CHECK (heat_rating    BETWEEN 1 AND 5),
  flavor_rating  INTEGER NOT NULL CHECK (flavor_rating  BETWEEN 1 AND 5),
  review_text    TEXT,
  created_at     DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, sauce_id)
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_sauces_added_by   ON sauces(added_by);
CREATE INDEX IF NOT EXISTS idx_reviews_sauce_id  ON reviews(sauce_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user_id   ON reviews(user_id);
