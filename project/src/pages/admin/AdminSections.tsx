import { CMSManager } from '@/components/CMSManager';

export function AdminObjectives() {
  return (
    <CMSManager
      table="objectives"
      label="Objective"
      displayFields={[{ key: 'title', label: 'Title' }, { key: 'status', label: 'Status' }]}
      iconLabel
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true, full: true, placeholder: 'e.g. Intelligent Vulnerability Detection' },
        { key: 'description', label: 'Description', type: 'textarea', required: true, full: true, placeholder: 'Detailed description of the objective' },
        { key: 'icon', label: 'Icon (Lucide name)', type: 'icon-picker', placeholder: 'ScanSearch' },
        {
          key: 'status', label: 'Status', type: 'select',
          options: [
            { value: 'completed', label: 'Completed' },
            { value: 'in_progress', label: 'In Progress' },
            { value: 'planned', label: 'Planned' },
            { value: 'active', label: 'Active' },
          ],
        },
        { key: 'sort_order', label: 'Sort Order', type: 'number' },
        { key: 'published', label: 'Published', type: 'boolean' },
      ]}
    />
  );
}

export function AdminMilestones() {
  return (
    <CMSManager
      table="milestones"
      label="Milestone"
      displayFields={[{ key: 'phase', label: 'Phase' }, { key: 'title', label: 'Title' }, { key: 'date_label', label: 'Date' }]}
      fields={[
        { key: 'phase', label: 'Phase', type: 'text', required: true, placeholder: 'e.g. Phase 1' },
        { key: 'title', label: 'Title', type: 'text', required: true, full: true, placeholder: 'e.g. Project Conception & Research' },
        { key: 'description', label: 'Description', type: 'textarea', required: true, full: true },
        { key: 'date_label', label: 'Date Label', type: 'text', required: true, placeholder: 'e.g. Sep 2025' },
        {
          key: 'status', label: 'Status', type: 'select',
          options: [
            { value: 'completed', label: 'Completed' },
            { value: 'in_progress', label: 'In Progress' },
            { value: 'planned', label: 'Planned' },
          ],
        },
        { key: 'sort_order', label: 'Sort Order', type: 'number' },
        { key: 'published', label: 'Published', type: 'boolean' },
      ]}
    />
  );
}

export function AdminTechnologies() {
  return (
    <CMSManager
      table="technologies"
      label="Technology"
      displayFields={[{ key: 'name', label: 'Name' }, { key: 'category', label: 'Category' }]}
      iconLabel
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'e.g. React' },
        { key: 'category', label: 'Category', type: 'text', required: true, placeholder: 'e.g. Frontend' },
        { key: 'description', label: 'Description', type: 'textarea', required: true, full: true },
        { key: 'icon', label: 'Icon (Lucide name)', type: 'icon-picker', placeholder: 'Code2' },
        { key: 'url', label: 'URL', type: 'text', placeholder: 'https://…' },
        { key: 'sort_order', label: 'Sort Order', type: 'number' },
        { key: 'published', label: 'Published', type: 'boolean' },
      ]}
    />
  );
}

export function AdminLabFeatures() {
  return (
    <CMSManager
      table="lab_features"
      label="Lab Feature"
      displayFields={[{ key: 'title', label: 'Title' }, { key: 'feature_type', label: 'Type' }]}
      iconLabel
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true, full: true },
        { key: 'description', label: 'Description', type: 'textarea', required: true, full: true },
        { key: 'icon', label: 'Icon (Lucide name)', type: 'icon-picker', placeholder: 'ScanSearch' },
        {
          key: 'feature_type', label: 'Feature Type', type: 'select',
          options: [
            { value: 'detection', label: 'Detection' },
            { value: 'analysis', label: 'Analysis' },
            { value: 'response', label: 'Response' },
            { value: 'verification', label: 'Verification' },
            { value: 'reporting', label: 'Reporting' },
          ],
        },
        { key: 'capabilities', label: 'Capabilities', type: 'json-list', full: true, placeholder: 'Add a capability…' },
        { key: 'sort_order', label: 'Sort Order', type: 'number' },
        { key: 'published', label: 'Published', type: 'boolean' },
      ]}
    />
  );
}

export function AdminAchievements() {
  return (
    <CMSManager
      table="achievements"
      label="Achievement"
      displayFields={[{ key: 'title', label: 'Title' }, { key: 'metric_value', label: 'Metric' }]}
      iconLabel
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true, full: true },
        { key: 'description', label: 'Description', type: 'textarea', required: true, full: true },
        { key: 'metric_value', label: 'Metric Value', type: 'text', required: true, placeholder: 'e.g. 94%' },
        { key: 'metric_label', label: 'Metric Label', type: 'text', required: true, placeholder: 'e.g. Accuracy' },
        { key: 'icon', label: 'Icon (Lucide name)', type: 'icon-picker', placeholder: 'Award' },
        { key: 'category', label: 'Category', type: 'text', placeholder: 'e.g. metric' },
        { key: 'sort_order', label: 'Sort Order', type: 'number' },
        { key: 'published', label: 'Published', type: 'boolean' },
      ]}
    />
  );
}

export function AdminDocuments() {
  return (
    <CMSManager
      table="documents"
      label="Document"
      displayFields={[{ key: 'title', label: 'Title' }, { key: 'category', label: 'Category' }]}
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true, full: true },
        { key: 'description', label: 'Description', type: 'textarea', required: true, full: true },
        { key: 'category', label: 'Category', type: 'text', required: true, placeholder: 'e.g. report' },
        { key: 'file_url', label: 'File URL', type: 'media-url', required: true, full: true, placeholder: 'Upload from Media Library and paste the URL' },
        { key: 'file_type', label: 'File Type', type: 'text', placeholder: 'pdf' },
        { key: 'file_size', label: 'File Size (bytes)', type: 'number' },
        { key: 'sort_order', label: 'Sort Order', type: 'number' },
        { key: 'published', label: 'Published', type: 'boolean' },
      ]}
    />
  );
}

export function AdminTeam() {
  return (
    <CMSManager
      table="team_members"
      label="Team Member"
      displayFields={[{ key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }]}
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true, full: true },
        { key: 'role', label: 'Role', type: 'text', required: true, placeholder: 'e.g. Lead Developer' },
        { key: 'bio', label: 'Bio', type: 'textarea', required: true, full: true },
        { key: 'photo_url', label: 'Photo URL', type: 'media-url', placeholder: 'Upload from Media Library' },
        { key: 'email', label: 'Email', type: 'text', placeholder: 'name@example.com' },
        { key: 'linkedin_url', label: 'LinkedIn URL', type: 'text', placeholder: 'https://linkedin.com/in/…' },
        { key: 'github_url', label: 'GitHub URL', type: 'text', placeholder: 'https://github.com/…' },
        { key: 'sort_order', label: 'Sort Order', type: 'number' },
        { key: 'published', label: 'Published', type: 'boolean' },
      ]}
    />
  );
}

export function AdminResearch() {
  return (
    <CMSManager
      table="research_entries"
      label="Research Entry"
      displayFields={[{ key: 'title', label: 'Title' }, { key: 'topic_area', label: 'Topic' }]}
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true, full: true },
        { key: 'summary', label: 'Summary', type: 'textarea', required: true, full: true },
        { key: 'findings', label: 'Key Findings', type: 'textarea', required: true, full: true },
        { key: 'topic_area', label: 'Topic Area', type: 'text', required: true, placeholder: 'e.g. AI & Security' },
        { key: 'sort_order', label: 'Sort Order', type: 'number' },
        { key: 'published', label: 'Published', type: 'boolean' },
      ]}
    />
  );
}
