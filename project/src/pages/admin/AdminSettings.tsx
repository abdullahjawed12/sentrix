import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { SiteSettings } from '@/lib/types';
import { Check, Loader2 } from 'lucide-react';

export function AdminSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('site_settings').select('*').limit(1).maybeSingle().then(({ data }) => {
      setSettings(data as SiteSettings | null);
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    setError('');
    setSaved(false);

    const { id, ...rest } = settings;
    const { error } = await supabase.from('site_settings').update(rest).eq('id', settings.id);
    if (error) {
      setError(error.message);
    } else {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
    setSaving(false);
  };

  const set = (key: keyof SiteSettings, value: string) => {
    if (!settings) return;
    setSettings({ ...settings, [key]: value });
  };

  if (loading) return <div className="text-center text-slate-500 py-12">Loading settings…</div>;
  if (!settings) return <div className="text-center text-slate-500 py-12">No settings found.</div>;

  return (
    <div>
      <h1 className="font-display font-bold text-2xl text-white mb-2">Site Settings</h1>
      <p className="text-sm text-slate-400 mb-8">Control global site configuration, hero content, and contact info.</p>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-error/10 border border-error/20">
          <p className="text-sm text-error">{error}</p>
        </div>
      )}

      <div className="glass-strong rounded-2xl p-6 space-y-5">
        <div>
          <label className="block text-sm text-slate-300 mb-2">Site Title</label>
          <input type="text" value={settings.site_title} onChange={(e) => set('site_title', e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-2">Site Subtitle</label>
          <input type="text" value={settings.site_subtitle} onChange={(e) => set('site_subtitle', e.target.value)} className="input-field" />
        </div>

        <div className="pt-4 border-t border-white/5">
          <h3 className="font-display text-sm text-cyber-cyan mb-4 uppercase tracking-wider font-mono">Hero Section</h3>
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-2">Hero Badge</label>
          <input type="text" value={settings.hero_badge} onChange={(e) => set('hero_badge', e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-2">Hero Heading</label>
          <input type="text" value={settings.hero_heading} onChange={(e) => set('hero_heading', e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-2">Hero Subheading</label>
          <textarea rows={3} value={settings.hero_subheading} onChange={(e) => set('hero_subheading', e.target.value)} className="input-field resize-none" />
        </div>

        <div className="pt-4 border-t border-white/5">
          <h3 className="font-display text-sm text-cyber-cyan mb-4 uppercase tracking-wider font-mono">Contact & Social</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-300 mb-2">Contact Email</label>
            <input type="email" value={settings.contact_email} onChange={(e) => set('contact_email', e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-2">Contact Location</label>
            <input type="text" value={settings.contact_location} onChange={(e) => set('contact_location', e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-2">GitHub URL</label>
            <input type="text" value={settings.github_url} onChange={(e) => set('github_url', e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-slate-300 mb-2">LinkedIn URL</label>
            <input type="text" value={settings.linkedin_url} onChange={(e) => set('linkedin_url', e.target.value)} className="input-field" />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-5 border-t border-white/5">
          <button onClick={handleSave} disabled={saving} className="btn-primary disabled:opacity-60">
            {saving ? <><Loader2 size={18} className="animate-spin" /> Saving…</> : <><Check size={18} /> Save Settings</>}
          </button>
          {saved && <span className="text-sm text-success">Saved successfully</span>}
        </div>
      </div>
    </div>
  );
}
