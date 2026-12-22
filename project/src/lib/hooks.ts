import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type {
  SiteSettings, Objective, Milestone, Technology, Achievement,
  DocumentItem, TeamMember, LabFeature, ResearchEntry, MediaItem, ContactMessage,
} from '@/lib/types';

// Generic hook factory for simple table fetches
function useTableFetch<T>(
  table: string,
  orderBy: string = 'sort_order',
  ascending: boolean = true,
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    const { data: rows, error: err } = await supabase
      .from(table)
      .select('*')
      .order(orderBy, { ascending });
    if (err) {
      setError(err.message);
    } else {
      setData((rows ?? []) as T[]);
      setError(null);
    }
    setLoading(false);
  }, [table, orderBy, ascending]);

  useEffect(() => { refetch(); }, [refetch]);
  return { data, loading, error, refetch };
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('site_settings').select('*').limit(1).maybeSingle()
      .then(({ data }) => {
        setSettings(data as SiteSettings | null);
        setLoading(false);
      });
  }, []);

  return { settings, loading };
}

export function useObjectives() {
  return useTableFetch<Objective>('objectives');
}
export function useMilestones() {
  return useTableFetch<Milestone>('milestones');
}
export function useTechnologies() {
  return useTableFetch<Technology>('technologies');
}
export function useAchievements() {
  const r = useTableFetch<Achievement>('achievements');
  // Hide the unverified sample metrics from the original seed data
  const sample = ['Detection Accuracy', 'Audit Time Reduction', 'Research Sources', 'Vulnerability Classes Covered'];
  return { ...r, data: r.data.filter((a) => !sample.includes(a.title)) };
}
export function useDocuments() {
  return useTableFetch<DocumentItem>('documents');
}
export function useTeamMembers() {
  const { data, loading, error, refetch } = useTableFetch<TeamMember>('team_members');

  const localTeam: TeamMember[] = [
    {
      id: 'local-1',
      name: 'Huba Iftikhar',
      role: 'Founder & Backend Engineering Lead',
      bio: 'Leads the vision of Sentrix and builds its backend, including the server logic, database and security tool integrations.',
      photo_url: '',
      email: '',
      linkedin_url: '',
      github_url: '',
      published: true,
      sort_order: 1,
      created_at: '',
      updated_at: '',
    },
    {
      id: 'local-2',
      name: 'Abdullah Jawed',
      role: 'Co-Founder & Security Research Analyst',
      bio: 'Researches web application vulnerabilities, analyzes scan findings and shapes clear, practical remediation guidance.',
      photo_url: '',
      email: '',
      linkedin_url: '',
      github_url: '',
      published: true,
      sort_order: 2,
      created_at: '',
      updated_at: '',
    },
    {
      id: 'local-3',
      name: 'Tooba Sahar',
      role: 'Co-Founder & Front-End Engineering Lead',
      bio: 'Designs and builds the Sentrix interface, turning complex security data into a clear and responsive user experience.',
      photo_url: '',
      email: '',
      linkedin_url: '',
      github_url: '',
      published: true,
      sort_order: 3,
      created_at: '',
      updated_at: '',
    },
  ];

  return { data: localTeam, loading: false, error, refetch };
}
export function useLabFeatures() {
  return useTableFetch<LabFeature>('lab_features');
}
export function useResearchEntries() {
  return useTableFetch<ResearchEntry>('research_entries');
}
export function useMediaLibrary() {
  return useTableFetch<MediaItem>('media_library', 'created_at', false);
}
export function useContactMessages() {
  return useTableFetch<ContactMessage>('contact_messages', 'created_at', false);
}
