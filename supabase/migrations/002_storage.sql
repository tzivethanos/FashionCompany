-- Make bucket public so getPublicUrl() works without signed tokens
UPDATE storage.buckets
SET public = true
WHERE name = 'fashion-images';

-- Allow anonymous visitors to read files from the bucket
CREATE POLICY "Public can view images"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'fashion-images');

-- Drop any conflicting old policies on images table
DROP POLICY IF EXISTS "Public read images" ON images;
DROP POLICY IF EXISTS "Public read" ON images;

-- Allow anonymous visitors to SELECT from images table
CREATE POLICY "Public read images"
  ON images
  FOR SELECT
  TO public
  USING (true);

-- Confirm RLS is enabled
ALTER TABLE images ENABLE ROW LEVEL SECURITY;
