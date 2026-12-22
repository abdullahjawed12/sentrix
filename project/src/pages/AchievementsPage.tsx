import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { DynamicIcon } from '@/components/DynamicIcon';
import { useAchievements } from '@/lib/hooks';

export function AchievementsPage() {
  const { data: achievements, loading } = useAchievements();

  return (
    <div>
      <PageHero
        badge="Achievements"
        title={<>Milestones of <span className="text-gradient">impact</span></>}
        subtitle="Verified outcomes from the development and testing of Sentrix."
      />

      <section className="section-pad">
        <div className="container-x">
          {loading ? (
            <div className="text-center text-slate-500 py-20">Loading achievements…</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((a, i) => (
                <Reveal key={a.id} delay={i * 80}>
                  <div className="card group h-full text-center relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-cyber-violet/10 rounded-full blur-3xl group-hover:bg-cyber-violet/20 transition-all" />
                    <div className="relative">
                      <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-violet/20 to-cyber-cyan/20 border border-white/10 items-center justify-center mb-5 glow-violet">
                        <DynamicIcon name={a.icon} size={30} className="text-cyber-cyan-bright" />
                      </div>
                      <div className="font-display font-bold text-4xl text-gradient mb-1">{a.metric_value}</div>
                      <div className="text-sm text-slate-300 font-display">{a.metric_label}</div>
                      <h3 className="font-display text-white mt-4 mb-2">{a.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{a.description}</p>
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
