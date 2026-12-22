import { Link } from '@/lib/router';

const PAGES = [
  ['/about', 'The problem and our solution', 'Why findings alone are not enough, who Sentrix is for and proposed pricing.'],
  ['/lab', 'See the working MVP', 'Real screens from our lab scan.'],
  ['/technologies', 'What is built, what is planned', 'Working features kept separate from future ones.'],
  ['/journey', 'Roadmap', 'Where we are now and what comes next.'],
  ['/team', 'Meet the team', 'Three co-founders from SSUET.'],
  ['/contact', 'Work with us', 'Pilots, partnerships and industry collaboration.'],
];

export function HomePage() {
  return (
    <div className="overflow-hidden">
      <section className="px-4 sm:px-6 lg:px-8 pt-32 pb-20 bg-grid">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-display font-bold tracking-[0.3em] text-white">SENTRIX</p>
            <p className="mt-1 text-cyber-cyan">Cybersecurity, Made Actionable.</p>
            <h1 className="mt-6 text-4xl sm:text-5xl xl:text-6xl font-bold text-white leading-tight">From Vulnerability Detection to Verified Protection.</h1>
            <p className="mt-6 text-lg text-slate-400 max-w-xl">An AI-assisted web application security platform, built to help businesses find weaknesses, understand how to fix them and confirm the fix. AI analysis is in development.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/lab" className="btn-primary">Explore Platform</Link>
              <Link to="/contact" onClick={() => sessionStorage.setItem('topic', 'Pilot request')} className="btn-ghost">Request a Pilot</Link>
              <Link to="/contact" onClick={() => sessionStorage.setItem('topic', 'Partnership')} className="btn-ghost">Partner With Us</Link>
            </div>
          </div>
          <figure>
            <img src="/shots/findings.jpg" alt="Sentrix findings list with severity levels" className="w-full rounded-xl border border-cyber-cyan/30 glow-cyan" />
            <figcaption className="mt-3 text-sm text-slate-500">Real Sentrix screen from a scan of DVWA, a deliberately vulnerable lab application.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section-pad bg-midnight-900/50">
        <div className="container-x">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Don’t Just Find the Vulnerability. Prove It’s Fixed.</h2>
          <p className="mt-4 text-slate-400">Scan → Analyze → Guide → Remediate → Retest → Verify</p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PAGES.map(([to, title, text]) => (
              <Link key={to} to={to} className="card block">
                <h3 className="text-lg text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-400">{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
