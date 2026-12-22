import { AboutSections } from '@/components/Sections';
import { Shield, Target, Eye, Workflow, BookOpen, Users } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/PageHero';
import { Link } from '@/lib/router';
import { ArrowRight } from 'lucide-react';
import { useSiteSettings, useResearchEntries } from '@/lib/hooks';

export function AboutPage() {
  const { settings } = useSiteSettings();
  const { data: research } = useResearchEntries();

  const pillars = [
    { icon: Target, title: 'Mission', desc: 'Make web application security accessible, intelligent, and actionable for every development team.' },
    { icon: Eye, title: 'Vision', desc: 'A future where vulnerabilities are detected, understood, and resolved before they can be exploited.' },
    { icon: Shield, title: 'Values', desc: 'Research integrity, ethical security practices, and developer empowerment guide every decision.' },
  ];


  return (
    <div>
      <PageHero
        badge="About the Project"
        title={<>An intelligent approach to <span className="text-gradient">web security</span></>}
        subtitle="Sentrix is an AI-assisted web application security platform, built to take businesses from a finding to a verified fix. It started as our university project at SSUET."
      />

      {/* Mission / Vision / Values */}
      <section className="section-pad">
        <div className="container-x">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <div className="card h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-violet/20 to-cyber-cyan/20 border border-white/10 flex items-center justify-center mb-5">
                    <p.icon size={24} className="text-cyber-cyan-bright" />
                  </div>
                  <h3 className="font-display text-xl text-white mb-3">{p.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AboutSections />

      {/* Research preview */}
      {research.length > 0 && (
        <section className="section-pad bg-midnight-900/50 relative">
          <div className="absolute inset-0 bg-radial-glow opacity-30" />
          <div className="container-x relative">
            <SectionHeading
              label="Research"
              title={<>Grounded in <span className="text-gradient">academic research</span></>}
              subtitle="Key research areas explored during the project."
            />
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {research.map((r, i) => (
                <Reveal key={r.id} delay={i * 100}>
                  <div className="card">
                    <span className="text-xs font-mono text-cyber-cyan uppercase">{r.topic_area}</span>
                    <h3 className="font-display text-white mt-2 mb-3">{r.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{r.summary}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-pad">
        <div className="container-x">
          <Reveal>
            <div className="text-center">
              <Link to="/objectives" className="btn-primary group">
                See the Project Objectives
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
