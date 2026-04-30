'use client';

import { Emergency } from '@/types';
import { UrgencyBadge } from './UrgencyBadge';
import { StatusTimeline } from './StatusTimeline';
import { MapPin, Users, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface EmergencyCardProps {
  emergency: Emergency;
  index?: number;
}

export function EmergencyCard({ emergency, index = 0 }: EmergencyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`card p-6 ${emergency.status === 'active' ? 'border-[#F47C62] bg-[#F47C62]/5' : 'border-[var(--border-light)]'}`}
      style={{ boxShadow: emergency.status === 'active' ? '0 10px 30px rgba(244, 124, 98, 0.15)' : 'var(--shadow-soft)' }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-[var(--text-main)]">{emergency.type}</h3>
          <p className="text-sm font-semibold text-[var(--text-muted)]">{emergency.patientName}</p>
        </div>
        <UrgencyBadge level={emergency.severity} />
      </div>

      <div className="flex gap-4 mb-5 text-xs text-[var(--text-muted)] font-bold">
        <span className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[var(--primary-teal)]" /> {emergency.location}
        </span>
        <span className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-[var(--primary-teal)]" /> {emergency.assignedTeam.length} assigned
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-[var(--primary-teal)]" /> {new Date(emergency.startedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
        </span>
      </div>

      <div className="mb-4">
        <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest font-bold mb-3">Team</p>
        <div className="flex flex-wrap gap-2">
          {emergency.assignedTeam.map((member) => (
            <span key={member} className="px-2.5 py-1 rounded-full bg-[#F9FBFD] border border-[var(--border-light)] text-xs text-[var(--text-main)] font-semibold shadow-sm">
              {member}
            </span>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest font-bold mb-3">Timeline</p>
        <StatusTimeline events={emergency.timeline} />
      </div>
    </motion.div>
  );
}
