-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Images table
CREATE TABLE images (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category      TEXT NOT NULL CHECK (category IN ('women', 'men', 'kids')),
  url           TEXT NOT NULL,
  storage_path  TEXT NOT NULL,
  alt           TEXT DEFAULT '',
  display_order INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE images ENABLE ROW LEVEL SECURITY;

-- Public can SELECT
CREATE POLICY "Public read images"
  ON images FOR SELECT USING (true);

-- Index for fast category filtering
CREATE INDEX idx_images_category ON images(category);
CREATE INDEX idx_images_order ON images(display_order, created_at DESC);
