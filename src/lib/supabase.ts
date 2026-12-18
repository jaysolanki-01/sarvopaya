import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export function getServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

/*
 * Supabase schema — run in your project's SQL editor:
 *
 * CREATE TABLE ces2027_gallery (
 *   id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
 *   title text NOT NULL,
 *   description text,
 *   image_url text NOT NULL,
 *   media_type text DEFAULT 'design' CHECK (media_type IN ('image','video','motion','design')),
 *   link_url text,
 *   is_featured boolean DEFAULT false,
 *   sort_order integer DEFAULT 0,
 *   created_at timestamptz DEFAULT now()
 * );
 * ALTER TABLE ces2027_gallery ENABLE ROW LEVEL SECURITY;
 * CREATE POLICY "Public read" ON ces2027_gallery FOR SELECT USING (true);
 *
 * CREATE TABLE ces2027_enquiries (
 *   id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
 *   name text NOT NULL,
 *   company text,
 *   email text NOT NULL,
 *   phone text,
 *   goals text,
 *   budget text,
 *   created_at timestamptz DEFAULT now()
 * );
 * ALTER TABLE ces2027_enquiries ENABLE ROW LEVEL SECURITY;
 * CREATE POLICY "Public insert" ON ces2027_enquiries FOR INSERT WITH CHECK (true);
 *
 * -- Storage bucket (in Dashboard → Storage):
 * -- Bucket name: ces2027-gallery   Public: true
 */
