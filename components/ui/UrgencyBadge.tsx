import { UrgencyLevel } from '@/types';

const config: Record<UrgencyLevel, { bg: string; text: string; dot: string; label: string }> = {
  critical: { bg: 'bg-[#F47C62]/10', text: 'text-[#F47C62]', dot: 'bg-[#F47C62]', label: 'Critical' },
  severe: { bg: 'bg-amber-500/10', text: 'text-amber-600', dot: 'bg-amber-500', label: 'Severe' },
  moderate: { bg: 'bg-[var(--primary-teal)]/10', text: 'text-[var(--primary-teal)]', dot: 'bg-[var(--primary-teal)]', label: 'Moderate' },
  stable: { bg: 'bg-green-500/10', text: 'text-green-600', dot: 'bg-green-500', label: 'Stable' },
};

export function UrgencyBadge({ level }: { level: UrgencyLevel }) {
  const c = config[level];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${c.bg} ${c.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot} ${level === 'critical' ? 'animate-pulse' : ''}`} />
      {c.label}
    </span>
  );
}
