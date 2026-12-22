import { Roadmap } from '@/components/Sections';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { useMilestones } from '@/lib/hooks';

const STATUS_ICON = {
  completed: CheckCircle2,
  in_progress: Clock,
  planned: Circle,
};

const STATUS_COLOR = {
  completed: 'text-success',
  in_progress: 'text-warning',
  planned: 'text-slate-500',
};

export function JourneyPage() {
  const { data: milestones, loading } = useMilestones();

  return (
    <div>
      <PageHero
        badge="Development Journey"
        title={<>The road from <span className="text-gradient">concept to platform</span></>}
        subtitle="A phased timeline documenting the research, design, development, and delivery of Sentrix."
      />

      <Roadmap />

      <section className="section-pad relative">
        <div className="absolute inset-0 bg-grid opacity-15" />
        <div className="container-x relative">
          {loading ? (
            <div className="text-center text-slate-500 py-20">Loading journey…</div>
          ) : (
            <div className="relative max-w-4xl mx-auto">
              {/* vertical line */}
              <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyber-cyan via-cyber-violet to-transparent" />

              <div className="space-y-8">
                {milestones.map((m, i) => {
                  const Icon = STATUS_ICON[m.status] ?? Circle;
                  return (
                    <Reveal key={m.id} delay={i * 100}>
                      <div className="relative pl-14 sm:pl-16">
                        {/* node */}
                        <div className={`absolute left-0 top-1 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-midnight-900 border-2 ${m.status === 'completed' ? 'border-success' : m.status === 'in_progress' ? 'border-warning' : 'border-slate-600'} flex items-center justify-center`}>
                          <Icon size={18} className={STATUS_COLOR[m.status]} />
                        </div>

                        <div className="card group">
                          <div className="flex flex-wrap items-center gap-3 mb-3">
                            <span className="text-xs font-mono text-cyber-violet uppercase tracking-wider">{m.phase}</span>
                            <span className="text-xs text-slate-500">·</span>
                            <span className="text-xs font-mono text-slate-400">{m.date_label}</span>
                            <span className={`ml-auto text-xs font-mono px-2 py-0.5 rounded-full ${STATUS_COLOR[m.status]} bg-current/10`}>
                              {m.status.replace('_', ' ')}
                            </span>
                          </div>
                          <h3 className="font-display text-xl text-white mb-2">{m.title}</h3>
                          <p className="text-sm text-slate-400 leading-relaxed">{m.description}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
