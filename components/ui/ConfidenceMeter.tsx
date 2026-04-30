'use client';

interface ConfidenceMeterProps {
  value: number; // 0-100
  size?: 'sm' | 'md';
}

export function ConfidenceMeter({ value, size = 'md' }: ConfidenceMeterProps) {
  const color = value >= 90 ? '#00ff88' : value >= 75 ? '#00d4ff' : value >= 50 ? '#ffb800' : '#ff2d55';
  const radius = size === 'sm' ? 18 : 24;
  const stroke = size === 'sm' ? 3 : 4;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const svgSize = (radius + stroke) * 2;

  return (
    <div className="relative flex items-center justify-center" style={{ width: svgSize, height: svgSize }}>
      <svg width={svgSize} height={svgSize} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={radius + stroke}
          cy={radius + stroke}
          r={radius}
          fill="none"
          stroke="var(--border-hover)"
          strokeWidth={stroke}
        />
        {/* Progress circle */}
        <circle
          cx={radius + stroke}
          cy={radius + stroke}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease-out, stroke 0.3s' }}
        />
      </svg>
      <span
        className="absolute font-bold font-mono"
        style={{ fontSize: size === 'sm' ? 10 : 13, color }}
      >
        {value}%
      </span>
    </div>
  );
}
