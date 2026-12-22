import { Stack } from '@/components/Sections';
import { ExternalLink } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/PageHero';
import { DynamicIcon } from '@/components/DynamicIcon';
import { useTechnologies } from '@/lib/hooks';

export function TechnologiesPage() {
  const { data: technologies, loading } = useTechnologies();

  const categories = Array.from(new Set(technologies.map((t) => t.category)));

  return (
    <div>
      <PageHero
        badge="Technologies & Tools"
        title={<>The <span className="text-gradient">stack</span> behind Sentrix</>}
        subtitle="The project is technology-independent by design. The tools listed here reflect the current implementation and are fully editable from the CMS."
      />

      <Stack />

      <section className="section-pad">
        <div className="container-x">
          <Reveal>
            <div className="card mb-12 border-cyber-violet/20">
              <p className="text-sm text-slate-400 leading-relaxed">
                <span className="text-cyber-cyan font-mono text-xs uppercase tracking-wider">Note</span>
                <span className="ml-2">
                  Sentrix's objectives and project identity are not tied to any specific technology. This list
                  documents the current tools used during development and may evolve as the project progresses.
                </span>
              </p>
            </div>
          </Reveal>

          {loading ? (
            <div className="text-center text-slate-500 py-20">Loading technologies…</div>
          ) : (
            <div className="space-y-12">
              {categories.map((cat) => (
                <div key={cat}>
                  <Reveal>
                    <h3 className="font-display text-sm label-mono mb-6">{cat}</h3>
                  </Reveal>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {technologies.filter((t) => t.category === cat).map((tech, i) => (
                      <Reveal key={tech.id} delay={i * 60}>
                        <div className="card group h-full">
                          <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-violet/20 to-cyber-cyan/10 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                              <DynamicIcon name={tech.icon} size={24} className="text-cyber-cyan-bright" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h4 className="font-display text-white">{tech.name}</h4>
                                {tech.url && (
                                  <a href={tech.url} target="_blank" rel="noopener noreferrer"
                                    className="text-slate-500 hover:text-cyber-cyan transition-colors">
                                    <ExternalLink size={14} />
                                  </a>
                                )}
                              </div>
                              <p className="text-sm text-slate-400 leading-relaxed mt-1.5">{tech.description}</p>
                            </div>
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
