import { UrgencyLevel } from '@/types';

export function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

export function urgencyColor(level: UrgencyLevel) {
  const map: Record<UrgencyLevel, { text: string; bg: string; border: string; glow: string }> = {
    critical: { text: 'text-emergency', bg: 'bg-emergency', border: 'border-emergency/30', glow: 'glow-red' },
    severe: { text: 'text-warning', bg: 'bg-warning', border: 'border-warning/30', glow: '' },
    moderate: { text: 'text-cyan', bg: 'bg-cyan', border: 'border-cyan/30', glow: 'glow-cyan' },
    stable: { text: 'text-success', bg: 'bg-success', border: 'border-success/30', glow: 'glow-green' },
  };
  return map[level];
}

export function formatTime(isoString: string) {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
}

export function formatDate(isoString: string) {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function timeAgo(isoString: string) {
  const now = new Date();
  const date = new Date(isoString);
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return `${Math.floor(diffHr / 24)}d ago`;
}
