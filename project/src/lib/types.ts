export interface SiteSettings {
  id: string;
  site_title: string;
  site_subtitle: string;
  hero_heading: string;
  hero_subheading: string;
  hero_badge: string;
  contact_email: string;
  contact_location: string;
  github_url: string;
  linkedin_url: string;
  updated_at: string;
}

export interface PageSection {
  id: string;
  page_key: string;
  section_key: string;
  title: string;
  subtitle: string | null;
  content: Record<string, unknown>;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Objective {
  id: string;
  title: string;
  description: string;
  icon: string;
  status: 'active' | 'completed' | 'planned' | 'in_progress';
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Milestone {
  id: string;
  phase: string;
  title: string;
  description: string;
  date_label: string;
  status: 'completed' | 'in_progress' | 'planned';
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Technology {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  url: string;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  metric_value: string;
  metric_label: string;
  icon: string;
  category: string;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  description: string;
  category: string;
  file_url: string;
  file_type: string;
  file_size: number;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo_url: string;
  email: string;
  linkedin_url: string;
  github_url: string;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface LabFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
  feature_type: string;
  capabilities: string[];
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ResearchEntry {
  id: string;
  title: string;
  summary: string;
  findings: string;
  topic_area: string;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface MediaItem {
  id: string;
  filename: string;
  file_path: string;
  file_url: string;
  file_type: string;
  mime_type: string;
  file_size: number;
  alt_text: string;
  width: number;
  height: number;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}
