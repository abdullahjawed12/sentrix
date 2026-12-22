import { type ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';

export function PageHero({
  badge,
  title,
  subtitle,
  children,
}: {
  badge: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-radial-glow blur-3xl" />
      <div className="container-x relative px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
            <span className="label-mono">{badge}</span>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] max-w-4xl">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={200}>
            <p className="mt-6 text-lg text-slate-400 max-w-2xl leading-relaxed">{subtitle}</p>
          </Reveal>
        )}
        {children && <Reveal delay={300}><div className="mt-8">{children}</div></Reveal>}
      </div>
    </section>
  );
}

export function SectionHeading({
  label,
  title,
  subtitle,
  center = false,
}: {
  label: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? 'text-center' : ''}>
      <span className="label-mono">{label}</span>
      <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-slate-400 ${center ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>{subtitle}</p>
      )}
    </Reveal>
  );
}
