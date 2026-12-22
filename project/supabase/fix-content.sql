-- Run once in Supabase > SQL Editor. Replaces the original sample content with accurate text.
DELETE FROM achievements WHERE title IN ('Detection Accuracy','Audit Time Reduction','Research Sources','Vulnerability Classes Covered');

UPDATE objectives SET status = 'in_progress' WHERE title IN ('Intelligent Vulnerability Detection','Contextual Threat Understanding','Structured Vulnerability Management','Guided Response Recommendations');
UPDATE objectives SET status = 'planned' WHERE title = 'Verification & Closure';

UPDATE milestones SET title = 'Core Platform Development', description = 'Building OWASP ZAP scanning, alert import, the findings dashboard and the database.', status = 'in_progress' WHERE phase = 'Phase 4';
UPDATE milestones SET description = 'Planned: guided remediation and fix verification.', status = 'planned' WHERE phase = 'Phase 5';
UPDATE milestones SET status = 'planned' WHERE phase = 'Phase 6';

UPDATE lab_features SET description = 'Planned: AI-assisted explanation of findings.', capabilities = '{}' WHERE title = 'AI-Assisted Analysis';
UPDATE lab_features SET description = 'Planned: retest and confirm that a vulnerability has been fixed.', capabilities = '{}' WHERE title = 'Verification Workflow';
UPDATE lab_features SET description = 'Planned: audit reports and export.', capabilities = '{}' WHERE title = 'Reporting & Export';
UPDATE lab_features SET description = 'Scans authorized web applications with OWASP ZAP.', capabilities = '{}' WHERE title = 'Automated Detection';

UPDATE research_entries SET findings = 'Under study. Not yet validated in Sentrix.' WHERE title = 'AI in Vulnerability Detection';

INSERT INTO technologies (name, category, description, icon, url, sort_order)
SELECT * FROM (VALUES
 ('Django','Backend','Backend of the Sentrix security platform.','Server','https://www.djangoproject.com',0),
 ('OWASP ZAP','Security','Scanner integrated with the Sentrix platform.','ShieldCheck','https://www.zaproxy.org',0)
) AS v(name, category, description, icon, url, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM technologies t WHERE t.name = v.name);
UPDATE technologies SET description = 'Database and authentication for this website.' WHERE name = 'Supabase';

UPDATE site_settings SET hero_badge = 'Cybersecurity, Made Actionable.';
