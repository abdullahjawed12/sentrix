import * as Icons from 'lucide-react';
import type { ComponentType } from 'react';

type IconProps = { size?: number; className?: string };

export function DynamicIcon({ name, size = 24, className = '' }: { name: string; size?: number; className?: string }) {
  const lib = Icons as unknown as Record<string, ComponentType<IconProps>>;
  const Cmp = lib[name] ?? lib['Circle'];
  return <Cmp size={size} className={className} />;
}
