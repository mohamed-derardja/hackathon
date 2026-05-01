'use client';

import { Patient } from '@/types';
import { UrgencyBadge } from './UrgencyBadge';
import { Heart, Thermometer, Wind, Droplets } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface PatientCardProps {
  patient: Patient;
  index?: number;
  compact?: boolean;
}

export function PatientCard({ patient, index = 0, compact = false }: PatientCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-100, 100], [6, -6]);
  const rotateY = useTransform(mouseX, [-100, 100], [-6, 6]);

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

  const urgencyGlow = {
    critical: '0 8px 32px rgba(244, 124, 98, 0.15)',
    severe: '0 8px 32px rgba(245, 158, 11, 0.12)',
    moderate: '0 8px 32px rgba(22, 101, 100, 0.10)',
    stable: '0 8px 32px rgba(34, 197, 94, 0.10)',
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
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      whileHover={{
        boxShadow: urgencyGlow[patient.urgency],
      }}
      className={`card p-4 group cursor-pointer transition-colors duration-300 ${
        patient.urgency === 'critical' ? 'border-[var(--accent-coral)] bg-red-50/50' : 'border-[var(--border-light)]'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3" style={{ transform: 'translateZ(12px)' }}>
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
              patient.gender === 'F'
                ? 'bg-[#0ae16b]/15 text-[#0ae16b]'
                : 'bg-[var(--primary-teal)]/15 text-[var(--primary-teal)]'
            }`}
          >
            {patient.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
          </motion.div>
          <div>
            <h3 className="font-bold text-[var(--text-main)] text-sm group-hover:text-[var(--primary-teal)] transition-colors">
              {patient.name}
            </h3>
            <p className="text-xs text-[var(--text-muted)] font-semibold">
              {patient.age}y • {patient.gender === 'M' ? 'Male' : 'Female'} • Room {patient.roomNumber}
            </p>
          </div>
        </div>
        <UrgencyBadge level={patient.urgency} />
      </div>

      <p className="text-sm text-[var(--text-muted)] font-medium mb-3">{patient.condition}</p>

      {/* Vitals Grid */}
      {!compact && (
        <div className="grid grid-cols-4 gap-2 mb-3" style={{ transform: 'translateZ(8px)' }}>
          {[
            { icon: Heart, value: patient.vitals.heartRate, color: 'text-[var(--accent-coral)]', alert: patient.vitals.heartRate > 120 },
            { icon: Droplets, value: `${patient.vitals.oxygenSaturation}%`, color: 'text-[var(--primary-teal)]', alert: patient.vitals.oxygenSaturation < 90 },
            { icon: Thermometer, value: `${patient.vitals.temperature}°`, color: 'text-amber-500', alert: false },
            { icon: Wind, value: patient.vitals.respiratoryRate, color: 'text-green-500', alert: false },
          ].map(({ icon: Icon, value: v, color, alert }, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-1.5 text-xs"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <Icon className={`w-3 h-3 ${color} ${alert ? 'animate-pulse' : ''}`} />
              <span className={`font-mono font-bold ${alert ? 'text-[var(--accent-coral)]' : 'text-[var(--text-main)]'}`}>
                {v}
              </span>
            </motion.div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)] pt-3 border-t border-[var(--border-light)] font-semibold">
        <span>{patient.attendingDoctor}</span>
        <span className="font-mono text-[var(--primary-teal)]">{patient.roomNumber}</span>
      </div>
    </motion.div>
  );
}
