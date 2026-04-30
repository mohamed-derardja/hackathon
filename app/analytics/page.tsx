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

const darkTooltipStyle = {
  contentStyle: {
    backgroundColor: '#0d1628',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    color: '#fff',
    fontSize: '12px',
    padding: '8px 12px',
  },
  labelStyle: { color: 'rgba(255,255,255,0.5)' },
};

export default function AnalyticsPage() {
  return (
    <PageWrapper
      title="Analytics"
      subtitle="Performance metrics and operational insights"
    >
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Patient Flow */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-4">Patient Flow (24h)</h3>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={patientFlowData}>
                <defs>
                  <linearGradient id="admGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="emgGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff2d55" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ff2d55" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="hour" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...darkTooltipStyle} />
                <Area type="monotone" dataKey="admissions" stroke="#00d4ff" fill="url(#admGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="emergency" stroke="#ff2d55" fill="url(#emgGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="discharges" stroke="#00ff88" fill="none" strokeWidth={1.5} strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>

        {/* Triage Distribution */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-4">Triage Distribution</h3>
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
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip {...darkTooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div className="w-[40%] space-y-3">
                {triageDistribution.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-white/50 flex-1">{item.name}</span>
                    <span className="text-xs font-bold text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Response Times */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-4">Response Times vs Targets</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={responseTimeData} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="category" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} unit="m" />
                <Tooltip {...darkTooltipStyle} />
                <Bar dataKey="avgMinutes" fill="#00d4ff" radius={[6, 6, 0, 0]} name="Actual" />
                <Bar dataKey="target" fill="rgba(255,255,255,0.1)" radius={[6, 6, 0, 0]} name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>

        {/* Weekly Trends */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-4">Weekly Trends</h3>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={weeklyTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="week" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...darkTooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }} />
                <Line type="monotone" dataKey="patients" stroke="#00d4ff" strokeWidth={2} dot={{ fill: '#00d4ff', r: 4 }} />
                <Line type="monotone" dataKey="emergencies" stroke="#ff2d55" strokeWidth={2} dot={{ fill: '#ff2d55', r: 4 }} />
                <Line type="monotone" dataKey="resolved" stroke="#00ff88" strokeWidth={2} dot={{ fill: '#00ff88', r: 4 }} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
