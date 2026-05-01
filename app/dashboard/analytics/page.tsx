'use client';

import { PageWrapper } from '@/components/ui/PageWrapper';
import { GlassCard } from '@/components/ui/GlassCard';
import {
  patientFlowData,
  triageDistribution,
  responseTimeData,
  weeklyTrendData,
} from '@/data/analytics';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
  BarChart, Bar,
  LineChart, Line,
  CartesianGrid, Legend,
} from 'recharts';
import { motion } from 'framer-motion';

const lightTooltipStyle = {
  contentStyle: {
    backgroundColor: '#ffffff',
    border: '1px solid var(--border-light)',
    borderRadius: '12px',
    color: 'var(--text-main)',
    fontSize: '12px',
    padding: '8px 12px',
    boxShadow: 'var(--shadow-soft)',
  },
  labelStyle: { color: 'var(--text-muted)', fontWeight: 'bold' },
};

// Colors for the charts
const CH_TEAL = '#096cb9';
const CH_CORAL = '#0ae16b';
const CH_GREEN = '#10b981';
const CH_MUTED = '#94a3b8';

export default function AnalyticsPage() {
  return (
    <PageWrapper
      title="Analytics"
      subtitle="Performance metrics and operational insights"
    >
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Patient Flow */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
          <GlassCard className="border shadow-sm">
            <h3 className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-widest mb-4">Patient Flow (24h)</h3>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={patientFlowData}>
                <defs>
                  <linearGradient id="admGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={CH_TEAL} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={CH_TEAL} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="emgGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={CH_CORAL} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={CH_CORAL} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                <XAxis dataKey="hour" tick={{ fill: 'var(--text-muted)', fontSize: 11, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <Tooltip {...lightTooltipStyle} />
                <Area type="monotone" dataKey="admissions" stroke={CH_TEAL} fill="url(#admGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="emergency" stroke={CH_CORAL} fill="url(#emgGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="discharges" stroke={CH_GREEN} fill="none" strokeWidth={1.5} strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>

        {/* Triage Distribution */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <GlassCard className="border shadow-sm">
            <h3 className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-widest mb-4">Triage Distribution</h3>
            <div className="flex items-center">
              <ResponsiveContainer width="60%" height={260}>
                <PieChart>
                  <Pie
                    data={triageDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={4}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {triageDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.color === '#ef4444' ? CH_CORAL : entry.color === '#0891b2' ? CH_TEAL : entry.color} />
                    ))}
                  </Pie>
                  <Tooltip {...lightTooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div className="w-[40%] space-y-3">
                {triageDistribution.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color === '#ef4444' ? CH_CORAL : item.color === '#0891b2' ? CH_TEAL : item.color }} />
                    <span className="text-xs font-semibold text-[var(--text-muted)] flex-1">{item.name}</span>
                    <span className="text-xs font-bold text-[var(--text-main)]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Response Times */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <GlassCard className="border shadow-sm">
            <h3 className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-widest mb-4">Response Times vs Targets</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={responseTimeData} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                <XAxis dataKey="category" tick={{ fill: 'var(--text-muted)', fontSize: 11, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11, fontWeight: 'bold' }} axisLine={false} tickLine={false} unit="m" />
                <Tooltip {...lightTooltipStyle} />
                <Bar dataKey="avgMinutes" fill={CH_TEAL} radius={[6, 6, 0, 0]} name="Actual" />
                <Bar dataKey="target" fill="#e2e8f0" radius={[6, 6, 0, 0]} name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>

        {/* Weekly Trends */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <GlassCard className="border shadow-sm">
            <h3 className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-widest mb-4">Weekly Trends</h3>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={weeklyTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                <XAxis dataKey="week" tick={{ fill: 'var(--text-muted)', fontSize: 11, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <Tooltip {...lightTooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 'bold' }} />
                <Line type="monotone" dataKey="patients" stroke={CH_TEAL} strokeWidth={2} dot={{ fill: CH_TEAL, r: 4 }} />
                <Line type="monotone" dataKey="emergencies" stroke={CH_CORAL} strokeWidth={2} dot={{ fill: CH_CORAL, r: 4 }} />
                <Line type="monotone" dataKey="resolved" stroke={CH_GREEN} strokeWidth={2} dot={{ fill: CH_GREEN, r: 4 }} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
