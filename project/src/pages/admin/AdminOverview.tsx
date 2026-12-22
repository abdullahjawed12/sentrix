import { Link } from '@/lib/router';
import { useObjectives, useMilestones, useTechnologies, useAchievements, useTeamMembers, useLabFeatures, useContactMessages, useDocuments, useResearchEntries } from '@/lib/hooks';
import { Target, GitBranch, Cpu, Award, Users, FlaskConical, FileText, Mail, ArrowRight, Image } from 'lucide-react';

export function AdminOverview() {
  const { data: objectives } = useObjectives();
  const { data: milestones } = useMilestones();
  const { data: technologies } = useTechnologies();
  const { data: achievements } = useAchievements();
  const { data: team } = useTeamMembers();
  const { data: lab } = useLabFeatures();
  const { data: messages } = useContactMessages();
  const { data: documents } = useDocuments();
  const { data: research } = useResearchEntries();

  const unreadCount = messages.filter((m) => !m.is_read).length;

  const stats = [
    { label: 'Objectives', count: objectives.length, icon: Target, to: '/admin/objectives' },
    { label: 'Milestones', count: milestones.length, icon: GitBranch, to: '/admin/milestones' },
    { label: 'Technologies', count: technologies.length, icon: Cpu, to: '/admin/technologies' },
    { label: 'Lab Features', count: lab.length, icon: FlaskConical, to: '/admin/lab' },
    { label: 'Achievements', count: achievements.length, icon: Award, to: '/admin/achievements' },
    { label: 'Documents', count: documents.length, icon: FileText, to: '/admin/documents' },
    { label: 'Team Members', count: team.length, icon: Users, to: '/admin/team' },
    { label: 'Research', count: research.length, icon: FlaskConical, to: '/admin/research' },
    { label: 'Media', count: 0, icon: Image, to: '/admin/media' },
    { label: 'Messages', count: messages.length, badge: unreadCount, icon: Mail, to: '/admin/messages' },
  ];

  return (
    <div>
      <h1 className="font-display font-bold text-2xl text-white mb-2">Dashboard Overview</h1>
      <p className="text-sm text-slate-400 mb-8">Manage all content on the Sentrix website from here.</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="card group hover:glow-violet relative"
          >
            <div className="flex items-center justify-between mb-3">
              <s.icon size={20} className="text-cyber-cyan" />
              {s.badge ? (
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-error/15 text-error">{s.badge} new</span>
              ) : (
                <ArrowRight size={16} className="text-slate-600 group-hover:text-cyber-violet transition-colors" />
              )}
            </div>
            <div className="font-display font-bold text-3xl text-white">{s.count}</div>
            <div className="text-xs text-slate-400 mt-1">{s.label}</div>
          </Link>
        ))}
      </div>

      {/* Recent messages */}
      {messages.length > 0 && (
        <div className="mt-10">
          <h2 className="font-display text-lg text-white mb-4">Recent Messages</h2>
          <div className="card p-0 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-4 py-3 text-xs font-mono text-slate-500 uppercase">Name</th>
                  <th className="text-left px-4 py-3 text-xs font-mono text-slate-500 uppercase">Subject</th>
                  <th className="text-left px-4 py-3 text-xs font-mono text-slate-500 uppercase">Date</th>
                  <th className="text-left px-4 py-3 text-xs font-mono text-slate-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody>
                {messages.slice(0, 5).map((m) => (
                  <tr key={m.id} className="border-b border-white/5 last:border-0">
                    <td className="px-4 py-3 text-slate-300">{m.name}</td>
                    <td className="px-4 py-3 text-slate-400">{m.subject}</td>
                    <td className="px-4 py-3 text-slate-500 font-mono text-xs">{new Date(m.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      {m.is_read ? (
                        <span className="text-xs text-slate-500">Read</span>
                      ) : (
                        <span className="text-xs text-cyber-cyan font-mono">New</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
