interface VitalSignProps {
  label: string;
  value: string | number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  icon?: React.ReactNode;
}

const statusColors = {
  normal: 'text-success border-success/20',
  warning: 'text-warning border-warning/20',
  critical: 'text-emergency border-emergency/20',
};

export function VitalSign({ label, value, unit, status, icon }: VitalSignProps) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border bg-white/[0.02] ${statusColors[status]}`}>
      {icon && <div className="text-white/30">{icon}</div>}
      <div className="flex-1 min-w-0">
        <p className="text-[11px] text-white/40 uppercase tracking-wider">{label}</p>
        <p className="text-lg font-bold">
          {value}
          <span className="text-xs font-normal text-white/40 ml-1">{unit}</span>
        </p>
      </div>
      {status === 'critical' && (
        <span className="w-2 h-2 rounded-full bg-emergency animate-pulse flex-shrink-0" />
      )}
    </div>
  );
}
