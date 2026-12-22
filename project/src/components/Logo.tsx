import { Shield } from 'lucide-react';

export function Logo({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative" style={{ width: size, height: size }}>
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyber-cyan to-cyber-violet opacity-20 blur-md" />
        <div className="relative w-full h-full rounded-lg bg-midnight-800 border border-cyber-violet/30 flex items-center justify-center glow-violet">
          <Shield size={size * 0.55} className="text-cyber-cyan-bright" />
        </div>
      </div>
      <span className="font-display font-bold text-white text-lg tracking-tight">
        Sent<span className="text-gradient">rix</span>
      </span>
    </div>
  );
}
