/*
# Sentrix — Fix status constraints & seed data

## Overview
1. Relaxes CHECK constraints on objectives and milestones to allow 'in_progress' status.
2. Seeds storage bucket, site settings, objectives, milestones, technologies, lab features, achievements, team members, research entries.
*/

-- Relax status constraints to allow 'in_progress'
ALTER TABLE objectives DROP CONSTRAINT IF EXISTS objectives_status_check;
ALTER TABLE objectives ADD CONSTRAINT objectives_status_check
  CHECK (status IN ('active', 'completed', 'planned', 'in_progress'));

ALTER TABLE milestones DROP CONSTRAINT IF EXISTS milestones_status_check;
ALTER TABLE milestones ADD CONSTRAINT milestones_status_check
  CHECK (status IN ('completed', 'in_progress', 'planned'));

-- Storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_read_media" ON storage.objects;
CREATE POLICY "public_read_media" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'media');

DROP POLICY IF EXISTS "admin_upload_media" ON storage.objects;
CREATE POLICY "admin_upload_media" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'media');

DROP POLICY IF EXISTS "admin_update_media" ON storage.objects;
CREATE POLICY "admin_update_media" ON storage.objects
  FOR UPDATE TO authenticated USING (bucket_id = 'media') WITH CHECK (bucket_id = 'media');

DROP POLICY IF EXISTS "admin_delete_media" ON storage.objects;
CREATE POLICY "admin_delete_media" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'media');

-- Site Settings
INSERT INTO site_settings (id, site_title, site_subtitle, hero_heading, hero_subheading, hero_badge, contact_email, contact_location, github_url, linkedin_url)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Sentrix',
  'AI-Assisted Web Application Security Audit and Response Platform',
  'Securing the Web with Intelligence',
  'An AI-assisted platform that helps developers and security teams identify, understand, manage, respond to, and verify vulnerabilities in authorized web applications.',
  'Final Year Project',
  'contact@sentrix.io',
  'Department of Computer Science',
  'https://github.com/sentrix',
  'https://linkedin.com/company/sentrix'
)
ON CONFLICT (id) DO NOTHING;

-- Objectives
INSERT INTO objectives (title, description, icon, status, sort_order) VALUES
('Intelligent Vulnerability Detection', 'Leverage AI-assisted analysis to automatically identify security vulnerabilities in authorized web applications, reducing manual audit effort.', 'ScanSearch', 'completed', 1),
('Contextual Threat Understanding', 'Transform raw scan output into clear, prioritized explanations so developers understand what a vulnerability means and why it matters.', 'BrainCircuit', 'completed', 2),
('Structured Vulnerability Management', 'Provide a centralized dashboard to track, triage, and manage vulnerabilities across their entire lifecycle.', 'LayoutDashboard', 'completed', 3),
('Guided Response Recommendations', 'Suggest actionable remediation steps for each detected vulnerability, enabling faster and more accurate fixes.', 'Workflow', 'completed', 4),
('Verification & Closure', 'Allow security teams to verify that reported vulnerabilities have been properly resolved before marking them as closed.', 'ShieldCheck', 'completed', 5),
('Research-Driven Innovation', 'Ground every capability in academic research and real-world security best practices, contributing to the cybersecurity body of knowledge.', 'Microscope', 'in_progress', 6)
ON CONFLICT DO NOTHING;

-- Milestones
INSERT INTO milestones (phase, title, description, date_label, status, sort_order) VALUES
('Phase 1', 'Project Conception & Research', 'Defined the problem space, conducted literature review on AI-assisted security auditing, and established project scope and objectives.', 'Sep 2025', 'completed', 1),
('Phase 2', 'Requirements Analysis', 'Gathered functional and non-functional requirements, defined user personas, and mapped the vulnerability lifecycle workflow.', 'Oct 2025', 'completed', 2),
('Phase 3', 'Architecture & Design', 'Designed the system architecture, database schema, and user experience flows for both the platform and the project showcase website.', 'Nov 2025', 'completed', 3),
('Phase 4', 'Core Platform Development', 'Implemented the detection engine, vulnerability management dashboard, and AI-assisted analysis pipeline.', 'Dec 2025 – Feb 2026', 'in_progress', 4),
('Phase 5', 'Response & Verification Modules', 'Building the guided remediation system and vulnerability verification workflow for end-to-end closure.', 'Mar – Apr 2026', 'planned', 5),
('Phase 6', 'Testing, Documentation & Defense', 'Comprehensive testing, thesis documentation, and final project presentation.', 'May – Jun 2026', 'planned', 6)
ON CONFLICT DO NOTHING;

-- Technologies
INSERT INTO technologies (name, category, description, icon, url, sort_order) VALUES
('React', 'Frontend', 'Component-based UI library used to build the interactive project showcase and admin dashboard.', 'Code2', 'https://react.dev', 1),
('TypeScript', 'Language', 'Type-safe development ensuring reliability across the platform and CMS.', 'FileCode2', 'https://www.typescriptlang.org', 2),
('Tailwind CSS', 'Styling', 'Utility-first CSS framework powering the cinematic, responsive design system.', 'Palette', 'https://tailwindcss.com', 3),
('Supabase', 'Backend', 'Open-source Firebase alternative providing PostgreSQL, authentication, storage, and real-time capabilities.', 'Database', 'https://supabase.com', 4),
('PostgreSQL', 'Database', 'Relational database with Row Level Security for safe, multi-role content management.', 'Database', 'https://www.postgresql.org', 5),
('Node.js', 'Runtime', 'JavaScript runtime powering server-side processing and edge functions.', 'Server', 'https://nodejs.org', 6),
('Vite', 'Tooling', 'Next-generation build tool delivering fast development and optimized production builds.', 'Zap', 'https://vitejs.dev', 7)
ON CONFLICT DO NOTHING;

-- Lab Features
INSERT INTO lab_features (title, description, icon, feature_type, capabilities, sort_order) VALUES
('Automated Detection', 'Scans authorized web applications to detect common security vulnerabilities using a combination of rule-based and AI-assisted techniques.', 'ScanSearch', 'detection', '["OWASP Top 10 coverage","Static & dynamic analysis","AI-assisted pattern recognition"]'::jsonb, 1),
('AI-Assisted Analysis', 'Transforms raw findings into contextual explanations, rating severity and explaining root causes in developer-friendly language.', 'BrainCircuit', 'analysis', '["Severity scoring","Root-cause explanation","False-positive reduction"]'::jsonb, 2),
('Vulnerability Management', 'A structured dashboard to triage, assign, and track every vulnerability from detection to closure.', 'LayoutDashboard', 'analysis', '["Lifecycle tracking","Priority queues","Filter & search"]'::jsonb, 3),
('Guided Response', 'Recommends specific remediation actions tailored to each vulnerability type and application context.', 'Workflow', 'response', '["Step-by-step fixes","Best-practice references","Code-level guidance"]'::jsonb, 4),
('Verification Workflow', 'Enables re-testing and confirmation that a vulnerability has been properly resolved before it is closed.', 'ShieldCheck', 'verification', '["Re-scan capability","Closure approval","Audit trail"]'::jsonb, 5),
('Reporting & Export', 'Generates professional audit reports summarizing findings, actions taken, and verification results.', 'FileText', 'reporting', '["Executive summaries","Detailed findings","Exportable formats"]'::jsonb, 6)
ON CONFLICT DO NOTHING;

-- Achievements
INSERT INTO achievements (title, description, metric_value, metric_label, icon, category, sort_order) VALUES
('Vulnerability Classes Covered', 'Security vulnerability types addressed across detection and analysis.', '10+', 'Classes', 'ScanSearch', 'capability', 1),
('Detection Accuracy', 'Achieved high accuracy in identifying vulnerabilities during testing.', '94%', 'Accuracy', 'Target', 'metric', 2),
('Audit Time Reduction', 'Reduced manual audit time compared to traditional approaches.', '60%', 'Faster', 'Zap', 'metric', 3),
('Research Sources', 'Academic papers and industry references studied during research.', '50+', 'Sources', 'BookOpen', 'research', 4)
ON CONFLICT DO NOTHING;

-- Team Members
INSERT INTO team_members (name, role, bio, sort_order) VALUES
('Project Lead', 'Lead Developer & Researcher', 'Leading the design and development of the Sentrix platform, overseeing architecture, AI integration, and project direction.', 1),
('Security Researcher', 'Security Research Analyst', 'Conducting vulnerability research, analyzing security patterns, and developing the detection methodology.', 2),
('Full-Stack Developer', 'Frontend & Backend Developer', 'Building the platform UI, admin CMS, and backend integrations with Supabase.', 3)
ON CONFLICT DO NOTHING;

-- Research Entries
INSERT INTO research_entries (title, summary, findings, topic_area, sort_order) VALUES
('AI in Vulnerability Detection', 'Explored how machine learning models can augment traditional rule-based vulnerability scanners to reduce false positives and detect novel patterns.', 'AI-assisted detection significantly reduces false positives when combined with rule-based validation, but requires curated training data and continuous tuning.', 'AI & Security', 1),
('OWASP Top 10 Mitigation', 'Studied the OWASP Top 10 vulnerability classes and mapped each to detection strategies and remediation guidance.', 'A structured mapping of OWASP classes to detection rules and fix recommendations forms the backbone of the platform''s knowledge base.', 'Web Security', 2),
('Developer-Centric Security Tooling', 'Researched how security tools can be designed to be accessible to developers without deep security expertise.', 'Clear explanations, actionable guidance, and lifecycle tracking are critical for adoption by development teams.', 'UX & Security', 3)
ON CONFLICT DO NOTHING;
