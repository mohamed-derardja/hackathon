'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, Info, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface AlertBannerProps {
  title: string;
  message: string;
  variant?: 'critical' | 'warning' | 'info';
  dismissible?: boolean;
}

const variantConfig = {
  critical: {
    bg: 'bg-[#0ae16b]/8',
    border: 'border-[#0ae16b]/25',
    text: 'text-[#0ae16b]',
    icon: AlertTriangle,
    glow: '0 0 30px rgba(244, 124, 98, 0.08)',
    iconBg: 'bg-[#0ae16b]/15',
  },
  warning: {
    bg: 'bg-amber-500/8',
    border: 'border-amber-500/25',
    text: 'text-amber-600',
    icon: AlertTriangle,
    glow: '0 0 30px rgba(245, 158, 11, 0.08)',
    iconBg: 'bg-amber-500/15',
  },
  info: {
    bg: 'bg-[var(--light-mint)]',
    border: 'border-[var(--primary-teal)]/25',
    text: 'text-[var(--primary-teal)]',
    icon: Info,
    glow: '0 0 30px rgba(22, 101, 100, 0.08)',
    iconBg: 'bg-[var(--primary-teal)]/15',
  },
};

export function AlertBanner({ title, message, variant = 'critical', dismissible = true }: AlertBannerProps) {
  const [visible, setVisible] = useState(true);
  const config = variantConfig[variant];
  const Icon = config.icon;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, height: 0, marginBottom: 0 }}
          animate={{ opacity: 1, height: 'auto', marginBottom: 16 }}
          exit={{ opacity: 0, height: 0, marginBottom: 0 }}
          transition={{ duration: 0.3 }}
          className={`flex items-center gap-4 px-5 py-4 rounded-2xl border ${config.bg} ${config.border} ${config.text}`}
          style={{ boxShadow: config.glow }}
        >
          <div className={`w-10 h-10 rounded-xl ${config.iconBg} flex items-center justify-center flex-shrink-0`}>
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="font-bold text-sm">{title}</span>
            <span className="text-sm opacity-75 ml-2">{message}</span>
          </div>
          {variant === 'critical' && (
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#0ae16b]/15 text-[#0ae16b] animate-pulse hidden sm:inline-block flex-shrink-0">
              URGENT
            </span>
          )}
          {dismissible && (
            <button
              onClick={() => setVisible(false)}
              className="p-1.5 rounded-lg hover:bg-white/20 transition-colors flex-shrink-0"
              aria-label="Dismiss alert"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
