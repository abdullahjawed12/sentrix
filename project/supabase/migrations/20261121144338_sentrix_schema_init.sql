/*
# Sentrix — Core Schema Initialization

## Overview
Creates the complete database schema for the Sentrix cybersecurity FYP website CMS.
All content is managed through the admin dashboard and displayed on the public site.

## New Tables
1. `site_settings` — global site configuration (title, tagline, hero copy, contact info)
2. `page_sections` — reusable content sections that can be attached to any page
3. `objectives` — project objectives/goals with icon, description, status
4. `milestones` — development journey timeline entries with phase, date, description
5. `technologies` — technologies & tools used (editable, technology-independent)
6. `achievements` — project achievements, awards, metrics
7. `documents` — project documentation files with category and download link
8. `team_members` — team profiles with role, bio, photo, links
9. `lab_features` — security lab feature showcases for the Security Lab page
10. `research_entries` — research topics and findings
11. `media_library` — uploaded media files metadata (path, type, size, alt text)

## Security Model
- The app HAS a sign-in screen (admin dashboard), so policies are scoped to `authenticated` for writes.
- Public content (published rows) is readable by `anon, authenticated`.
- All write operations (INSERT, UPDATE, DELETE) are restricted to `authenticated` (admin) users.
- Row Level Security is enabled on every table.
- Grants: SELECT to anon+authenticated for public reads; full CRUD to authenticated for admin writes.

## Important Notes
1. All tables have a `published` boolean (default true) so admins can draft content.
2. Most tables have a `sort_order` integer for manual ordering in the CMS.
3. Timestamps track creation and updates for audit.
4. The `page_sections` table is flexible (JSONB content) to support arbitrary page blocks.
5. Admin access is controlled by Supabase Auth — any authenticated user is an admin (single-admin model for FYP).
*/

-- ============================================================
-- 1. SITE SETTINGS
-- ============================================================
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_title text NOT NULL DEFAULT 'Sentrix',
  site_subtitle text NOT NULL DEFAULT 'AI-Assisted Web Application Security Audit and Response Platform',
  hero_heading text NOT NULL DEFAULT 'Securing the Web with Intelligence',
  hero_subheading text NOT NULL DEFAULT 'An AI-assisted platform that helps developers and security teams identify, understand, manage, respond to, and verify vulnerabilities in authorized web applications.',
  hero_badge text NOT NULL DEFAULT 'Final Year Project',
  contact_email text NOT NULL DEFAULT 'contact@sentrix.io',
  contact_location text NOT NULL DEFAULT 'Department of Computer Science',
  github_url text DEFAULT '',
  linkedin_url text DEFAULT '',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON site_settings TO anon, authenticated;
GRANT UPDATE ON site_settings TO authenticated;

DROP POLICY IF EXISTS "public_read_site_settings" ON site_settings;
CREATE POLICY "public_read_site_settings" ON site_settings FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_update_site_settings" ON site_settings;
CREATE POLICY "admin_update_site_settings" ON site_settings FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

-- ============================================================
-- 2. PAGE SECTIONS (flexible content blocks per page)
-- ============================================================
CREATE TABLE IF NOT EXISTS page_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_key text NOT NULL,
  section_key text NOT NULL,
  title text NOT NULL,
  subtitle text,
  content jsonb NOT NULL DEFAULT '{}'::jsonb,
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE page_sections ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON page_sections TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON page_sections TO authenticated;

DROP POLICY IF EXISTS "public_read_page_sections" ON page_sections;
CREATE POLICY "public_read_page_sections" ON page_sections FOR SELECT
  TO anon, authenticated USING (published = true);

DROP POLICY IF EXISTS "admin_insert_page_sections" ON page_sections;
CREATE POLICY "admin_insert_page_sections" ON page_sections FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_page_sections" ON page_sections;
CREATE POLICY "admin_update_page_sections" ON page_sections FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_page_sections" ON page_sections;
CREATE POLICY "admin_delete_page_sections" ON page_sections FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_page_sections_page ON page_sections(page_key, sort_order);

-- ============================================================
-- 3. OBJECTIVES
-- ============================================================
CREATE TABLE IF NOT EXISTS objectives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL DEFAULT 'Target',
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'planned')),
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE objectives ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON objectives TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON objectives TO authenticated;

DROP POLICY IF EXISTS "public_read_objectives" ON objectives;
CREATE POLICY "public_read_objectives" ON objectives FOR SELECT
  TO anon, authenticated USING (published = true);

DROP POLICY IF EXISTS "admin_insert_objectives" ON objectives;
CREATE POLICY "admin_insert_objectives" ON objectives FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_objectives" ON objectives;
CREATE POLICY "admin_update_objectives" ON objectives FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_objectives" ON objectives;
CREATE POLICY "admin_delete_objectives" ON objectives FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- 4. MILESTONES (Development Journey)
-- ============================================================
CREATE TABLE IF NOT EXISTS milestones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phase text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  date_label text NOT NULL,
  status text NOT NULL DEFAULT 'completed' CHECK (status IN ('completed', 'in_progress', 'planned')),
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE milestones ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON milestones TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON milestones TO authenticated;

DROP POLICY IF EXISTS "public_read_milestones" ON milestones;
CREATE POLICY "public_read_milestones" ON milestones FOR SELECT
  TO anon, authenticated USING (published = true);

DROP POLICY IF EXISTS "admin_insert_milestones" ON milestones;
CREATE POLICY "admin_insert_milestones" ON milestones FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_milestones" ON milestones;
CREATE POLICY "admin_update_milestones" ON milestones FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_milestones" ON milestones;
CREATE POLICY "admin_delete_milestones" ON milestones FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- 5. TECHNOLOGIES (editable, technology-independent)
-- ============================================================
CREATE TABLE IF NOT EXISTS technologies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL DEFAULT 'Framework',
  description text NOT NULL,
  icon text NOT NULL DEFAULT 'Code2',
  url text DEFAULT '',
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE technologies ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON technologies TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON technologies TO authenticated;

DROP POLICY IF EXISTS "public_read_technologies" ON technologies;
CREATE POLICY "public_read_technologies" ON technologies FOR SELECT
  TO anon, authenticated USING (published = true);

DROP POLICY IF EXISTS "admin_insert_technologies" ON technologies;
CREATE POLICY "admin_insert_technologies" ON technologies FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_technologies" ON technologies;
CREATE POLICY "admin_update_technologies" ON technologies FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_technologies" ON technologies;
CREATE POLICY "admin_delete_technologies" ON technologies FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- 6. ACHIEVEMENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  metric_value text NOT NULL,
  metric_label text NOT NULL,
  icon text NOT NULL DEFAULT 'Award',
  category text NOT NULL DEFAULT 'general',
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON achievements TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON achievements TO authenticated;

DROP POLICY IF EXISTS "public_read_achievements" ON achievements;
CREATE POLICY "public_read_achievements" ON achievements FOR SELECT
  TO anon, authenticated USING (published = true);

DROP POLICY IF EXISTS "admin_insert_achievements" ON achievements;
CREATE POLICY "admin_insert_achievements" ON achievements FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_achievements" ON achievements;
CREATE POLICY "admin_update_achievements" ON achievements FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_achievements" ON achievements;
CREATE POLICY "admin_delete_achievements" ON achievements FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- 7. DOCUMENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL DEFAULT 'report',
  file_url text NOT NULL,
  file_type text DEFAULT 'pdf',
  file_size bigint DEFAULT 0,
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON documents TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON documents TO authenticated;

DROP POLICY IF EXISTS "public_read_documents" ON documents;
CREATE POLICY "public_read_documents" ON documents FOR SELECT
  TO anon, authenticated USING (published = true);

DROP POLICY IF EXISTS "admin_insert_documents" ON documents;
CREATE POLICY "admin_insert_documents" ON documents FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_documents" ON documents;
CREATE POLICY "admin_update_documents" ON documents FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_documents" ON documents;
CREATE POLICY "admin_delete_documents" ON documents FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- 8. TEAM MEMBERS
-- ============================================================
CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  bio text NOT NULL,
  photo_url text DEFAULT '',
  email text DEFAULT '',
  linkedin_url text DEFAULT '',
  github_url text DEFAULT '',
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON team_members TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON team_members TO authenticated;

DROP POLICY IF EXISTS "public_read_team_members" ON team_members;
CREATE POLICY "public_read_team_members" ON team_members FOR SELECT
  TO anon, authenticated USING (published = true);

DROP POLICY IF EXISTS "admin_insert_team_members" ON team_members;
CREATE POLICY "admin_insert_team_members" ON team_members FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_team_members" ON team_members;
CREATE POLICY "admin_update_team_members" ON team_members FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_team_members" ON team_members;
CREATE POLICY "admin_delete_team_members" ON team_members FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- 9. LAB FEATURES (Security Lab showcase)
-- ============================================================
CREATE TABLE IF NOT EXISTS lab_features (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL DEFAULT 'ShieldCheck',
  feature_type text NOT NULL DEFAULT 'detection' CHECK (feature_type IN ('detection', 'analysis', 'response', 'verification', 'reporting')),
  capabilities jsonb NOT NULL DEFAULT '[]'::jsonb,
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE lab_features ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON lab_features TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON lab_features TO authenticated;

DROP POLICY IF EXISTS "public_read_lab_features" ON lab_features;
CREATE POLICY "public_read_lab_features" ON lab_features FOR SELECT
  TO anon, authenticated USING (published = true);

DROP POLICY IF EXISTS "admin_insert_lab_features" ON lab_features;
CREATE POLICY "admin_insert_lab_features" ON lab_features FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_lab_features" ON lab_features;
CREATE POLICY "admin_update_lab_features" ON lab_features FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_lab_features" ON lab_features;
CREATE POLICY "admin_delete_lab_features" ON lab_features FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- 10. RESEARCH ENTRIES
-- ============================================================
CREATE TABLE IF NOT EXISTS research_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  summary text NOT NULL,
  findings text NOT NULL,
  topic_area text NOT NULL DEFAULT 'general',
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE research_entries ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON research_entries TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON research_entries TO authenticated;

DROP POLICY IF EXISTS "public_read_research_entries" ON research_entries;
CREATE POLICY "public_read_research_entries" ON research_entries FOR SELECT
  TO anon, authenticated USING (published = true);

DROP POLICY IF EXISTS "admin_insert_research_entries" ON research_entries;
CREATE POLICY "admin_insert_research_entries" ON research_entries FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_research_entries" ON research_entries;
CREATE POLICY "admin_update_research_entries" ON research_entries FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_research_entries" ON research_entries;
CREATE POLICY "admin_delete_research_entries" ON research_entries FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- 11. MEDIA LIBRARY
-- ============================================================
CREATE TABLE IF NOT EXISTS media_library (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  filename text NOT NULL,
  file_path text NOT NULL,
  file_url text NOT NULL,
  file_type text NOT NULL DEFAULT 'image',
  mime_type text NOT NULL DEFAULT 'image/png',
  file_size bigint NOT NULL DEFAULT 0,
  alt_text text DEFAULT '',
  width integer DEFAULT 0,
  height integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE media_library ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON media_library TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON media_library TO authenticated;

DROP POLICY IF EXISTS "public_read_media_library" ON media_library;
CREATE POLICY "public_read_media_library" ON media_library FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_media_library" ON media_library;
CREATE POLICY "admin_insert_media_library" ON media_library FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_media_library" ON media_library;
CREATE POLICY "admin_update_media_library" ON media_library FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_media_library" ON media_library;
CREATE POLICY "admin_delete_media_library" ON media_library FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- CONTACT MESSAGES
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
GRANT INSERT ON contact_messages TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON contact_messages TO authenticated;

DROP POLICY IF EXISTS "public_insert_contact_messages" ON contact_messages;
CREATE POLICY "public_insert_contact_messages" ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_read_contact_messages" ON contact_messages;
CREATE POLICY "admin_read_contact_messages" ON contact_messages FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_update_contact_messages" ON contact_messages;
CREATE POLICY "admin_update_contact_messages" ON contact_messages FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_contact_messages" ON contact_messages;
CREATE POLICY "admin_delete_contact_messages" ON contact_messages FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- UPDATED_AT trigger function
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$
DECLARE t text;
BEGIN
  FOR t IN SELECT unnest(ARRAY['site_settings','page_sections','objectives','milestones','technologies','achievements','documents','team_members','lab_features','research_entries'])
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS set_updated_at ON %I', t);
    EXECUTE format('CREATE TRIGGER set_updated_at BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION update_updated_at()', t);
  END LOOP;
END $$;
