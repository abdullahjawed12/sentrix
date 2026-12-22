import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { DynamicIcon } from '@/components/DynamicIcon';
import { useObjectives } from '@/lib/hooks';

const STATUS_STYLE: Record<string, string> = {
  completed: 'bg-success/15 text-success border-success/20',
  in_progress: 'bg-warning/15 text-warning border-warning/20',
  planned: 'bg-slate-500/15 text-slate-400 border-slate-500/20',
  active: 'bg-cyber-cyan/15 text-cyber-cyan border-cyber-cyan/20',
};

export function ObjectivesPage() {
  const { data: objectives, loading } = useObjectives();

  return (
    <div>
      <PageHero
        badge="Project Objectives"
        title={<>Six goals driving <span className="text-gradient">Sentrix</span></>}
        subtitle="Each objective targets a specific stage of the vulnerability lifecycle — from intelligent detection to research-driven innovation."
      />

      <section className="section-pad">
        <div className="container-x">
          {loading ? (
            <div className="text-center text-slate-500 py-20">Loading objectives…</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {objectives.map((obj, i) => (
                <Reveal key={obj.id} delay={i * 80}>
                  <div className="card group h-full">
                    <div className="flex items-start gap-5">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-cyber-violet/20 to-cyber-cyan/20 border border-white/10 flex items-center justify-center group-hover:glow-violet transition-all">
                        <DynamicIcon name={obj.icon} size={28} className="text-cyber-cyan-bright" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <h3 className="font-display text-lg text-white">{obj.title}</h3>
                          <span className={`text-xs font-mono px-2.5 py-1 rounded-full border ${STATUS_STYLE[obj.status] ?? STATUS_STYLE.active}`}>
                            {obj.status.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed">{obj.description}</p>
                      </div>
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
