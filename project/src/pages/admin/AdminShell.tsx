import { type ReactNode, useState } from 'react';
import {
  LayoutDashboard, Target, GitBranch, Cpu, Award, FileText,
  Users, FlaskConical, Image, Settings, LogOut, Menu, X, ExternalLink,
} from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { Link, useRouter } from '@/lib/router';
import { Logo } from '@/components/Logo';

export interface AdminSection {
  key: string;
  label: string;
  icon: typeof Target;
}

export const ADMIN_SECTIONS: AdminSection[] = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'settings', label: 'Site Settings', icon: Settings },
  { key: 'objectives', label: 'Objectives', icon: Target },
  { key: 'milestones', label: 'Milestones', icon: GitBranch },
  { key: 'technologies', label: 'Technologies', icon: Cpu },
  { key: 'lab', label: 'Security Lab', icon: FlaskConical },
  { key: 'achievements', label: 'Achievements', icon: Award },
  { key: 'documents', label: 'Documents', icon: FileText },
  { key: 'team', label: 'Team', icon: Users },
  { key: 'research', label: 'Research', icon: FlaskConical },
  { key: 'media', label: 'Media Library', icon: Image },
  { key: 'messages', label: 'Messages', icon: FileText },
];

export function AdminShell({
  active,
  children,
}: {
  active: string;
  children: ReactNode;
}) {
  const { signOut, user } = useAuth();
  const { navigate } = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-midnight-950 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 glass-strong border-r border-white/5 flex flex-col transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="p-5 border-b border-white/5">
          <Link to="/admin"><Logo size={32} /></Link>
          <p className="text-xs text-slate-500 mt-3 font-mono">CMS Dashboard</p>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 scrollbar-hide">
          {ADMIN_SECTIONS.map((s) => (
            <Link
              key={s.key}
              to={`/admin/${s.key === 'overview' ? '' : s.key}`}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active === s.key
                  ? 'bg-cyber-violet/15 text-white border border-cyber-violet/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <s.icon size={18} />
              {s.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5 space-y-2">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
            <ExternalLink size={16} /> View Site
          </Link>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-error hover:bg-error/5 transition-colors"
          >
            <LogOut size={16} /> Sign Out
          </button>
          {user && (
            <p className="text-xs text-slate-600 px-3 truncate font-mono">{user.email}</p>
          )}
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 glass-strong border-b border-white/5 px-4 sm:px-6 py-4 flex items-center justify-between lg:hidden">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-300 p-2">
            {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <span className="font-display text-white text-sm">Sentrix CMS</span>
          <div className="w-10" />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
