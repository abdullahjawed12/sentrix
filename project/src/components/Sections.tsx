import { useState, type ReactNode } from 'react';

const PROBLEMS = [
  'Businesses struggle to identify and understand web application vulnerabilities.',
  'Security reports often list findings without clear remediation direction.',
  'Businesses need a way to verify that vulnerabilities have actually been fixed.',
];
const FLOW = [
  ['Scan', 'Run OWASP ZAP against an authorized target.', 'Working'],
  ['Analyze', 'Organize alerts by severity and confidence.', 'Working'],
  ['Guide', 'Show the recommended fix with each finding.', 'Working'],
  ['Remediate', 'Your developers apply the fix.', 'Your team'],
  ['Retest', 'Scan the application again.', 'Manual'],
  ['Verify', 'Confirm with evidence that the issue is gone.', 'In development'],
];
const SHOTS = [
  ['findings', 'Findings and severity', 'Findings imported from a ZAP scan, ranked by severity.'],
  ['details', 'Finding details', 'Affected URL, evidence and recommended fix for one finding.'],
  ['register', 'Target registration', 'A target is registered with its authorization and scope.'],
  ['scan', 'Scan progress', 'Live progress reported by OWASP ZAP.'],
  ['dashboard', 'Dashboard', 'The security overview before the first scan.'],
];
const MARKET = [
  ['Software houses and IT companies', 'Check client applications before handover.'],
  ['SMEs and startups', 'Understand risks without a dedicated security team.'],
  ['Web development companies', 'Give developers fix directions they can act on.'],
  ['Security consultants and providers', 'Keep targets, scans and findings in one place.'],
];
const PLANS = [
  ['Scan', 'PKR 25,000–40,000'],
  ['Secure', 'PKR 50,000–85,000'],
  ['Client-Ready', 'PKR 100,000–180,000'],
];
const ROADMAP = [
  ['Current', 'Working MVP and controlled laboratory testing.'],
  ['Next', 'Industry discussions, customer discovery and authorized pilot deployments.'],
  ['Future', 'AI-assisted remediation, SIEM and SOAR integration, enterprise deployment and stronger verification.'],
];
const SEEK = [
  'Industry connections with software houses, SMEs and technology companies.',
  'Introductions to cybersecurity professionals and decision-makers.',
  'Opportunities to understand real business security problems.',
  'Mentorship to identify gaps and improve our solution.',
  'Authorized pilot opportunities to validate Sentrix.',
  'Guidance on commercialization, partnerships and reaching our first customers.',
];
const panel = 'rounded-xl border border-white/10 bg-midnight-900 p-6';

export function Section({ id, title, lead, alt, children }: { id?: string; title: string; lead?: string; alt?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`section-pad scroll-mt-16 ${alt ? 'bg-midnight-900/50' : ''}`}>
      <div className="container-x">
        <h2 className="text-3xl sm:text-4xl font-bold text-white max-w-3xl">{title}</h2>
        {lead && <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">{lead}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export function AboutSections() {
  return (
    <>
      <Section title="Finding a vulnerability is only the start" alt>
        <div className="grid md:grid-cols-3 gap-5">
          {PROBLEMS.map((p) => <p key={p} className={panel}>{p}</p>)}
        </div>
      </Section>
      <Section title="Beyond Detection. Towards Remediation." lead="Sentrix is an AI-assisted web application security platform built around one workflow. Each stage shows what works today.">
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FLOW.map(([name, text, state], i) => (
            <li key={name} className={panel}>
              <h3 className="text-xl text-white">{i + 1}. {name}</h3>
              <p className="mt-2 text-slate-400">{text}</p>
              <p className={`mt-3 text-sm ${state === 'Working' ? 'text-success' : 'text-warning'}`}>{state}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="Who Sentrix is for" alt>
        <div className="grid sm:grid-cols-2 gap-5">
          {MARKET.map(([who, why]) => (
            <div key={who} className={panel}><h3 className="text-lg text-white">{who}</h3><p className="mt-2 text-slate-400">{why}</p></div>
          ))}
        </div>
      </Section>
      <Section title="From Security Findings to Measurable Action." lead="Proposed subscription packages. Pricing will be validated through industry feedback and pilot engagements.">
        <div className="grid md:grid-cols-3 gap-5">
          {PLANS.map(([name, price]) => (
            <div key={name} className={panel}><h3 className="text-xl text-cyber-cyan">{name}</h3><p className="mt-3 text-2xl font-display text-white">{price}</p><p className="text-slate-500">per month, proposed</p></div>
          ))}
        </div>
      </Section>
    </>
  );
}

export function Demo() {
  const [shot, setShot] = useState(0);
  const [file, label, caption] = SHOTS[shot];
  return (
      <Section title="See the working MVP" lead="Screens captured from our own lab run. Target: DVWA, not a customer system." alt>
        <div className="flex flex-wrap gap-2 mb-5">
          {SHOTS.map((s, i) => (
            <button key={s[0]} onClick={() => setShot(i)} aria-pressed={shot === i}
              className={`px-4 py-2 rounded-lg border text-sm ${shot === i ? 'border-cyber-cyan bg-cyber-cyan/10 text-white' : 'border-white/10 text-slate-400'}`}>{s[1]}</button>
          ))}
        </div>
        <img src={`/shots/${file}.jpg`} alt={label} className={`rounded-xl border border-white/10 mx-auto ${file === 'details' ? 'w-full max-w-md' : 'w-full'}`} />
        <p className="mt-3 text-center text-slate-400">{caption}</p>
      </Section>
  );
}

export function Stack() {
  return (
    <>
      <Section title="Don’t Just Find the Vulnerability. Prove It’s Fixed." lead="What is built today, and what comes next.">
        <div className="grid md:grid-cols-2 gap-5">
          <div className={panel}>
            <h3 className="text-xl text-success mb-3">Implemented</h3>
            <ul className="space-y-2">{['React', 'Django', 'PostgreSQL', 'OWASP ZAP integration'].map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className={`${panel} border-dashed`}>
            <h3 className="text-xl text-warning mb-3">Planned enhancements</h3>
            <ul className="space-y-2">{['AI-assisted analysis', 'Wazuh SIEM', 'Shuffle SOAR', 'Tamper-evident evidence'].map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </Section>
    </>
  );
}

export function Roadmap() {
  return (
    <>
      <Section title="Roadmap and future vision" alt>
        <ol className="grid md:grid-cols-3 gap-6">
          {ROADMAP.map(([when, what]) => (
            <li key={when} className="border-t-2 border-cyber-cyan pt-4"><h3 className="text-xl text-white">{when}</h3><p className="mt-2 text-slate-400">{what}</p></li>
          ))}
        </ol>
      </Section>
    </>
  );
}

export function Ask() {
  return (
    <>
      <Section title="We Have Built the Foundation. Now We Want to Validate It With the Industry." lead="We are not primarily seeking immediate funding. We want STIC to connect us with the industry, so we can understand real business problems, find unmet security needs and turn Sentrix into a product businesses can trust and adopt.">
        <ul className="grid sm:grid-cols-2 gap-4">{SEEK.map((s) => <li key={s} className={panel}>{s}</li>)}</ul>
      </Section>
    </>
  );
}

