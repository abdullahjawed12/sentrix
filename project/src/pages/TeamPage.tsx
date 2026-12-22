import { Mail, Linkedin, Github, User } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { useTeamMembers } from '@/lib/hooks';

export function TeamPage() {
  const { data: members, loading } = useTeamMembers();

  return (
    <div>
      <PageHero
        badge="The Team"
        title={<>The people behind <span className="text-gradient">Sentrix</span></>}
        subtitle="Three co-founders with an academic background at Sir Syed University of Engineering and Technology (SSUET)."
      />

      <section className="section-pad">
        <div className="container-x">
          {loading ? (
            <div className="text-center text-slate-500 py-20">Loading team…</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {members.map((m, i) => (
                <Reveal key={m.id} delay={i * 100}>
                  <div className="card group text-center h-full">
                    <div className="relative inline-block mb-5">
                      {m.photo_url ? (
                        <img
                          src={m.photo_url}
                          alt={m.name}
                          className="w-24 h-24 rounded-full object-cover border-2 border-cyber-violet/30 group-hover:glow-violet transition-all"
                        />
                      ) : (
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyber-violet/20 to-cyber-cyan/20 border-2 border-cyber-violet/30 flex items-center justify-center group-hover:glow-violet transition-all">
                          <User size={36} className="text-cyber-cyan-bright" />
                        </div>
                      )}
                    </div>
                    <h3 className="font-display text-lg text-white">{m.name}</h3>
                    <p className="text-sm text-cyber-cyan mt-1">{m.role}</p>
                    <p className="text-sm text-slate-400 mt-3 leading-relaxed">{m.bio}</p>

                    <div className="flex items-center justify-center gap-3 mt-5">
                      {m.email && (
                        <a href={`mailto:${m.email}`} className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-cyber-cyan transition-colors">
                          <Mail size={16} />
                        </a>
                      )}
                      {m.linkedin_url && (
                        <a href={m.linkedin_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-cyber-cyan transition-colors">
                          <Linkedin size={16} />
                        </a>
                      )}
                      {m.github_url && (
                        <a href={m.github_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-cyber-cyan transition-colors">
                          <Github size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
