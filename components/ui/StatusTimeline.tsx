'use client';

import { EmergencyEvent } from '@/types';
import { CheckCircle2, Clock, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface StatusTimelineProps {
  events: EmergencyEvent[];
}

const statusConfig = {
  resolved: { icon: CheckCircle2, line: 'bg-green-500/40', badge: 'bg-green-500/10 text-green-600' },
  'in-progress': { icon: Loader2, line: 'bg-[var(--primary-teal)]/40', badge: 'bg-[var(--primary-teal)]/10 text-[var(--primary-teal)]' },
  pending: { icon: Clock, line: 'bg-[var(--border-light)]', badge: 'bg-[#F9FBFD] border border-[var(--border-light)] text-[var(--text-muted)]' },
};

export function StatusTimeline({ events }: StatusTimelineProps) {
  return (
    <div className="space-y-0">
      {events.map((event, i) => {
        const config = statusConfig[event.status];
        const isLast = i === events.length - 1;
        const Icon = config.icon;
        const spinning = event.status === 'in-progress';

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className="flex gap-3"
          >
            <div className="flex flex-col items-center">
              <Icon className={`w-4 h-4 flex-shrink-0 ${spinning ? 'text-[var(--primary-teal)] animate-spin' : event.status === 'resolved' ? 'text-green-500' : 'text-[var(--text-muted)]'}`} />
              {!isLast && <div className={`w-0.5 flex-1 my-1 ${config.line}`} />}
            </div>
            <div className="pb-4">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xs font-mono font-bold text-[var(--text-muted)]">{event.time}</span>
                <span className={`text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-full ${config.badge}`}>
                  {event.status}
                </span>
              </div>
              <p className="text-sm font-semibold text-[var(--text-main)]">{event.description}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
