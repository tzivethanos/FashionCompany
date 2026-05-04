-- ════════════════════════════════════════════════
-- FAShiON — PASTE THIS ENTIRE FILE INTO
-- Supabase Dashboard → SQL Editor → Run
-- ════════════════════════════════════════════════

-- 1. Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Images table
CREATE TABLE IF NOT EXISTS images (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category      TEXT NOT NULL CHECK (category IN ('women', 'men', 'kids')),
  url           TEXT NOT NULL,
  storage_path  TEXT NOT NULL,
  alt           TEXT DEFAULT '',
  display_order INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Row Level Security
ALTER TABLE images ENABLE ROW LEVEL SECURITY;

-- 4. Public read policy on images table
DROP POLICY IF EXISTS "Public read images" ON images;
CREATE POLICY "Public read images"
  ON images FOR SELECT TO public USING (true);

-- 5. Indexes
CREATE INDEX IF NOT EXISTS idx_images_category ON images(category);
CREATE INDEX IF NOT EXISTS idx_images_order ON images(display_order, created_at DESC);

-- 6. Make storage bucket public
UPDATE storage.buckets SET public = true WHERE name = 'fashion-images';

-- 7. Public read policy on storage
DROP POLICY IF EXISTS "Public can view images" ON storage.objects;
CREATE POLICY "Public can view images"
  ON storage.objects FOR SELECT TO public
  USING (bucket_id = 'fashion-images');

-- 8. Service role can upload/delete files
DROP POLICY IF EXISTS "Service role storage access" ON storage.objects;
CREATE POLICY "Service role storage access"
  ON storage.objects FOR ALL TO service_role
  USING (bucket_id = 'fashion-images')
  WITH CHECK (bucket_id = 'fashion-images');
