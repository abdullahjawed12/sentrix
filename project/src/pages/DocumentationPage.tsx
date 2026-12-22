import { FileText, Download, File } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { useDocuments } from '@/lib/hooks';

function formatSize(bytes: number) {
  if (!bytes) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function DocumentationPage() {
  const { data: documents, loading } = useDocuments();

  const categories = Array.from(new Set(documents.map((d) => d.category)));

  return (
    <div>
      <PageHero
        badge="Documentation"
        title={<>Project <span className="text-gradient">documentation</span> & resources</>}
        subtitle="Thesis chapters, reports, presentations, and supporting documents from the Sentrix project."
      />

      <section className="section-pad">
        <div className="container-x">
          {loading ? (
            <div className="text-center text-slate-500 py-20">Loading documents…</div>
          ) : documents.length === 0 ? (
            <Reveal>
              <div className="card text-center py-16">
                <FileText size={48} className="text-slate-600 mx-auto mb-4" />
                <h3 className="font-display text-white mb-2">No documents published yet</h3>
                <p className="text-sm text-slate-400">Documents will appear here once they are uploaded through the admin dashboard.</p>
              </div>
            </Reveal>
          ) : (
            <div className="space-y-10">
              {categories.map((cat) => (
                <div key={cat}>
                  <Reveal>
                    <h3 className="font-display text-sm label-mono mb-5 capitalize">{cat}</h3>
                  </Reveal>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {documents.filter((d) => d.category === cat).map((doc, i) => (
                      <Reveal key={doc.id} delay={i * 80}>
                        <a
                          href={doc.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card group flex items-center gap-5 hover:glow-violet"
                        >
                          <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-cyber-violet/20 to-cyber-cyan/10 border border-white/10 flex items-center justify-center">
                            <File size={26} className="text-cyber-cyan-bright" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-display text-white truncate group-hover:text-cyber-cyan transition-colors">{doc.title}</h4>
                            <p className="text-sm text-slate-400 line-clamp-2 mt-1">{doc.description}</p>
                            <div className="flex items-center gap-3 mt-2 text-xs text-slate-500 font-mono">
                              <span className="uppercase">{doc.file_type}</span>
                              <span>·</span>
                              <span>{formatSize(doc.file_size)}</span>
                            </div>
                          </div>
                          <Download size={20} className="text-slate-500 group-hover:text-cyber-cyan transition-colors flex-shrink-0" />
                        </a>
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
