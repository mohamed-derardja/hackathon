'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: { value: number; label: string };
  variant?: 'default' | 'critical' | 'success' | 'warning';
}

const variantStyles = {
  default: '',
  critical: 'border-red-500/20',
  success: 'border-green-500/20',
  warning: 'border-amber-500/20',
};

const variantGlow = {
  default: 'rgba(22, 101, 100, 0.08)',
  critical: 'rgba(239, 68, 68, 0.12)',
  success: 'rgba(34, 197, 94, 0.12)',
  warning: 'rgba(245, 158, 11, 0.12)',
};

export function StatCard({ label, value, icon, trend, variant = 'default' }: StatCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-150, 150], [8, -8]);
  const rotateY = useTransform(mouseX, [-150, 150], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{
        boxShadow: `0 20px 40px ${variantGlow[variant]}, 0 8px 16px rgba(0,0,0,0.04)`,
      }}
      className={`card p-5 cursor-default group ${variantStyles[variant]}`}
      tabIndex={-1}
    >
      <div className="flex items-start justify-between mb-3" style={{ transform: 'translateZ(20px)' }}>
        <motion.div
          className="p-2.5 rounded-xl bg-[var(--light-mint)] text-[var(--primary-teal)]"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          {icon}
        </motion.div>
        {trend && (
          <motion.span
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className={`text-xs font-bold px-2 py-1 rounded-full ${
              trend.value >= 0
                ? 'text-[var(--primary-teal)] bg-[var(--primary-teal)]/10'
                : 'text-[var(--accent-coral)] bg-[var(--accent-coral)]/10'
            }`}
          >
            {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}% {trend.label}
          </motion.span>
        )}
      </div>
      <p className="text-3xl font-bold text-[var(--text-main)] font-sans" style={{ transform: 'translateZ(30px)' }}>
        {value}
      </p>
      <p className="text-sm text-[var(--text-muted)] font-semibold mt-1" style={{ transform: 'translateZ(15px)' }}>
        {label}
      </p>
    </motion.div>
  );
}
