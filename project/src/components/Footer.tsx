import { Github, Linkedin, Mail, Shield } from 'lucide-react';
import { Link } from '@/lib/router';
import { useSiteSettings } from '@/lib/hooks';

export function Footer() {
  const { settings } = useSiteSettings();

  const links = [
    { label: 'About', to: '/about' },
    { label: 'Objectives', to: '/objectives' },
    { label: 'Development Journey', to: '/journey' },
    { label: 'Security Lab', to: '/lab' },
    { label: 'Technologies', to: '/technologies' },
    { label: 'Achievements', to: '/achievements' },
    { label: 'Documentation', to: '/documentation' },
    { label: 'Team', to: '/team' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <footer className="relative border-t border-white/5 bg-midnight-950">
      <div className="container-x px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-midnight-800 border border-cyber-violet/30 flex items-center justify-center glow-violet">
                <Shield size={18} className="text-cyber-cyan-bright" />
              </div>
              <span className="font-display font-bold text-white text-lg">
                Sent<span className="text-gradient">rix</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              {settings?.site_subtitle ?? 'AI-Assisted Web Application Security Audit and Response Platform'}
            </p>
            <div className="flex items-center gap-3 mt-6">
              {settings?.github_url && (
                <a href={settings.github_url} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-cyber-cyan transition-colors">
                  <Github size={18} />
                </a>
              )}
              {settings?.linkedin_url && (
                <a href={settings.linkedin_url} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-cyber-cyan transition-colors">
                  <Linkedin size={18} />
                </a>
              )}
              {settings?.contact_email && (
                <a href={`mailto:${settings.contact_email}`}
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-cyber-cyan transition-colors">
                  <Mail size={18} />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-display text-white text-sm mb-4 label-mono">Navigate</h4>
            <ul className="space-y-2.5">
            {links.slice(0, 5).map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-slate-400 hover:text-white transition-colors">{l.label}</Link>
              </li>
            ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-white text-sm mb-4 label-mono">Explore</h4>
            <ul className="space-y-2.5">
              {links.slice(5).map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-slate-400 hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/admin" className="text-sm text-slate-500 hover:text-cyber-violet transition-colors">Admin</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Sentrix. Built at SSUET. All rights reserved.
          </p>
          <p className="text-xs text-slate-500 font-mono">
            Authorized use only · Security research platform
          </p>
        </div>
      </div>
    </footer>
  );
}
