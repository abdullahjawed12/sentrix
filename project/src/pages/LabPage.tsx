import { Demo } from '@/components/Sections';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/PageHero';
import { DynamicIcon } from '@/components/DynamicIcon';
import { useLabFeatures, useResearchEntries } from '@/lib/hooks';

const TYPE_LABEL: Record<string, string> = {
  detection: 'Detection',
  analysis: 'Analysis',
  response: 'Response',
  verification: 'Verification',
  reporting: 'Reporting',
};

export function LabPage() {
  const { data: labFeatures, loading } = useLabFeatures();
  const { data: research } = useResearchEntries();

  return (
    <div>
      <PageHero
        badge="Security Lab"
        title={<>Inside the <span className="text-gradient">Sentrix</span> security lab</>}
        subtitle="A modular toolkit covering the complete audit and response workflow — from automated detection to verified closure and professional reporting."
      />

      <Demo />

      {/* Lab Features */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading
            label="Capabilities"
            title={<>Platform <span className="text-gradient">modules</span></>}
            subtitle="Each module addresses a distinct stage of the vulnerability lifecycle."
          />

          {loading ? (
            <div className="text-center text-slate-500 py-20">Loading lab features…</div>
          ) : (
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {labFeatures.map((feat, i) => (
                <Reveal key={feat.id} delay={i * 80}>
                  <div className="card group h-full relative overflow-hidden">
                    <div className="absolute -top-12 -right-12 w-32 h-32 bg-cyber-violet/5 rounded-full blur-2xl group-hover:bg-cyber-violet/15 transition-all duration-500" />
                    <div className="relative">
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-violet/20 to-cyber-cyan/10 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <DynamicIcon name={feat.icon} size={24} className="text-cyber-cyan-bright" />
                        </div>
                        <span className="text-xs font-mono text-cyber-violet uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyber-violet/10 border border-cyber-violet/20">
                          {TYPE_LABEL[feat.feature_type] ?? feat.feature_type}
                        </span>
                      </div>
                      <h3 className="font-display text-lg text-white mb-2">{feat.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed mb-4">{feat.description}</p>
                      {feat.capabilities?.length > 0 && (
                        <ul className="space-y-2 pt-4 border-t border-white/5">
                          {feat.capabilities.map((c) => (
                            <li key={c} className="text-sm text-slate-300 flex items-center gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                              {c}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Research */}
      {research.length > 0 && (
        <section className="section-pad bg-midnight-900/50 relative">
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="container-x relative">
            <SectionHeading
              label="Research Foundation"
              title={<>Research behind the <span className="text-gradient">lab</span></>}
              subtitle="The academic and industry research that informed the platform's design."
            />
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {research.map((r, i) => (
                <Reveal key={r.id} delay={i * 100}>
                  <div className="card h-full">
                    <span className="text-xs font-mono text-cyber-cyan uppercase tracking-wider">{r.topic_area}</span>
                    <h3 className="font-display text-white mt-2 mb-3">{r.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-4">{r.summary}</p>
                    <div className="pt-4 border-t border-white/5">
                      <p className="text-xs text-slate-500 mb-1 uppercase font-mono">Key Finding</p>
                      <p className="text-sm text-slate-300 leading-relaxed">{r.findings}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
