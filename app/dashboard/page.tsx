'use client';

import { PageWrapper } from '@/components/ui/PageWrapper';
import { StatCard } from '@/components/ui/StatCard';
import { PatientCard } from '@/components/ui/PatientCard';
import { AlertBanner } from '@/components/ui/AlertBanner';
import { VitalSignsMonitor } from '@/components/ui/VitalSignsMonitor';
import { GlassCard } from '@/components/ui/GlassCard';
import { patients } from '@/data/patients';
import { emergencies } from '@/data/emergencies';
import { dashboardStats } from '@/data/analytics';
import { motion } from 'framer-motion';
import {
  Users, AlertTriangle, Activity, Bed, Clock, CheckCircle2, UserPlus, Stethoscope,
  Wifi, WifiOff, Zap, ArrowRight, HeartPulse, Radio,
} from 'lucide-react';

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

export default function DashboardPage() {
  const criticalPatients = patients.filter(p => p.urgency === 'critical');
  const activeEmergencies = emergencies.filter(e => e.status === 'active');

  return (
    <PageWrapper
      title="Emergency Dashboard"
      subtitle="Real-time overview — MacuLa Medical Center"
    >
      {/* Alert Banner */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible">
        <AlertBanner
          title="3 Active Emergencies"
          message="Cardiac arrest (ER-01), Anaphylactic shock (ER-02), Septic shock (ICU-04) require immediate attention."
          variant="critical"
        />
      </motion.div>

      {/* Stats Grid - Row 1 */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
      >
        <motion.div variants={fadeUp}>
          <StatCard
            label="Total Patients"
            value={dashboardStats.totalPatients}
            icon={<Users className="w-5 h-5 text-[var(--primary-teal)]" />}
            trend={{ value: 12, label: 'today' }}
          />
        </motion.div>
        <motion.div variants={fadeUp}>
          <StatCard
            label="Critical Patients"
            value={dashboardStats.criticalPatients}
            icon={<AlertTriangle className="w-5 h-5 text-red-500" />}
            variant="critical"
          />
        </motion.div>
        <motion.div variants={fadeUp}>
          <StatCard
            label="Active Emergencies"
            value={dashboardStats.activeEmergencies}
            icon={<Activity className="w-5 h-5 text-red-500" />}
            variant="critical"
            trend={{ value: -8, label: 'vs avg' }}
          />
        </motion.div>
        <motion.div variants={fadeUp}>
          <StatCard
            label="Bed Occupancy"
            value={`${dashboardStats.bedOccupancy}%`}
            icon={<Bed className="w-5 h-5 text-amber-500" />}
            variant="warning"
          />
        </motion.div>
      </motion.div>

      {/* Stats Grid - Row 2 */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        <motion.div variants={fadeUp}>
          <StatCard
            label="Avg Response Time"
            value={`${dashboardStats.avgResponseTime}m`}
            icon={<Clock className="w-5 h-5 text-[var(--primary-teal)]" />}
            trend={{ value: -15, label: 'improvement' }}
            variant="success"
          />
        </motion.div>
        <motion.div variants={fadeUp}>
          <StatCard
            label="Resolved Today"
            value={dashboardStats.resolvedToday}
            icon={<CheckCircle2 className="w-5 h-5 text-green-500" />}
            variant="success"
          />
        </motion.div>
        <motion.div variants={fadeUp}>
          <StatCard
            label="Pending Discharges"
            value={dashboardStats.pendingDischarges}
            icon={<UserPlus className="w-5 h-5 text-[var(--primary-teal)]" />}
          />
        </motion.div>
        <motion.div variants={fadeUp}>
          <StatCard
            label="Staff On Duty"
            value={dashboardStats.staffOnDuty}
            icon={<Stethoscope className="w-5 h-5 text-[var(--primary-teal)]" />}
          />
        </motion.div>
      </motion.div>

      {/* Connection Status Banner — Module 5 */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="flex items-center gap-3 px-5 py-3.5 rounded-2xl mb-6 group hover:shadow-md transition-all border"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-light)' }}
      >
        <div className="relative">
          <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
            <Wifi className="w-4 h-4 text-green-500" />
          </div>
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full animate-ping" />
        </div>
        <div className="flex-1">
          <span className="text-xs font-bold" style={{ color: 'var(--text-main)' }}>Server Status:</span>
          <span className="text-xs ml-2" style={{ color: 'var(--text-muted)' }}>Local server active — All data synced</span>
        </div>
        <span className="text-[10px] px-3 py-1.5 rounded-full bg-green-500/10 text-green-600 font-bold border border-green-500/20 badge-shimmer">
          Module 5 Active
        </span>
      </motion.div>

      {/* ECG Monitor */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="mb-8"
      >
        <VitalSignsMonitor heartRate={criticalPatients[0]?.vitals.heartRate || 72} label="ER-01 — Amira Benali — ECG Monitor" />
      </motion.div>

      {/* Critical Patients & Active Emergencies */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 xl:grid-cols-2 gap-6"
      >
        <motion.div variants={fadeUp}>
          <GlassCard>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center">
                  <HeartPulse className="w-4.5 h-4.5 text-red-500" />
                </div>
                <h2 className="text-base font-bold t-primary">Critical Patients</h2>
              </div>
              <span className="text-[10px] text-red-500 font-bold bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20 animate-glow-pulse">
                {criticalPatients.length} critical
              </span>
            </div>
            <div className="space-y-3">
              {criticalPatients.slice(0, 4).map((patient, i) => (
                <PatientCard key={patient.id} patient={patient} index={i} compact />
              ))}
            </div>
          </GlassCard>
        </motion.div>

        <motion.div variants={fadeUp}>
          <GlassCard>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[var(--accent-coral)]/10 flex items-center justify-center">
                  <Zap className="w-4.5 h-4.5 text-[var(--accent-coral)]" />
                </div>
                <h2 className="text-base font-bold t-primary">Active Emergencies</h2>
              </div>
              <span className="text-[10px] text-red-500 font-bold bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20 animate-glow-pulse">
                {activeEmergencies.length} active
              </span>
            </div>
            <div className="space-y-3">
              {activeEmergencies.map((emg, i) => (
                <motion.div
                  key={emg.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.3 }}
                  className="p-4 rounded-xl border hover:shadow-md transition-all group cursor-pointer"
                  style={{ borderColor: 'var(--border-light)', backgroundColor: 'var(--bg-card)' }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-sm font-bold t-primary group-hover:text-[var(--primary-teal)] transition-colors">{emg.type}</h3>
                      <p className="text-xs t-muted mt-0.5">{emg.patientName} • {emg.location}</p>
                    </div>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-red-500/10 text-red-500 font-bold uppercase border border-red-500/20">
                      {emg.status}
                    </span>
                  </div>
                  <p className="text-xs t-muted mb-3">
                    {emg.timeline[emg.timeline.length - 1]?.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1.5">
                      {emg.assignedTeam.slice(0, 3).map(m => (
                        <span key={m} className="text-[10px] px-2 py-0.5 rounded-full font-semibold border" style={{ color: 'var(--text-muted)', backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-light)' }}>{m}</span>
                      ))}
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </PageWrapper>
  );
}
