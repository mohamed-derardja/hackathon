'use client';

import { DiagnosticResult as DiagType } from '@/types';
import { ConfidenceMeter } from './ConfidenceMeter';
import { Brain, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { motion } from 'framer-motion';

interface DiagnosticResultCardProps {
  result: DiagType;
  index?: number;
}

const severityIcon = {
  normal: <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />,
  warning: <Info className="w-3.5 h-3.5 text-amber-500" />,
  critical: <AlertTriangle className="w-3.5 h-3.5 text-red-500" />,
};

const severityBg = {
  normal: 'bg-green-500/5 border-green-500/20',
  warning: 'bg-amber-500/5 border-amber-500/20',
  critical: 'bg-red-500/5 border-red-500/20',
};

export function DiagnosticResultCard({ result, index = 0 }: DiagnosticResultCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="card p-6 border shadow-sm transition-shadow hover:shadow-md"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[var(--primary-teal)]/10 border border-[var(--primary-teal)]/20">
            <Brain className="w-5 h-5 text-[var(--primary-teal)]" />
          </div>
          <div>
            <h3 className="font-bold text-[var(--text-main)] text-sm">{result.condition}</h3>
            <p className="text-xs text-[var(--text-muted)] font-semibold">{result.patientName} • {result.aiModel}</p>
          </div>
        </div>
        <ConfidenceMeter value={result.confidence} />
      </div>

      {/* Findings */}
      <div className="space-y-2 mb-4">
        {result.findings.map((finding, i) => (
          <div
            key={i}
            className={`flex items-center justify-between px-3 py-2 rounded-lg border bg-white shadow-sm ${finding.severity === 'critical' ? 'border-red-500/20' : finding.severity === 'warning' ? 'border-amber-500/20' : 'border-[var(--border-light)]'}`}
          >
            <div className="flex items-center gap-2">
              {severityIcon[finding.severity]}
              <span className="text-sm font-semibold text-[var(--text-main)]">{finding.label}</span>
            </div>
            <span className="text-sm font-mono font-bold text-[var(--text-main)]">{finding.value}</span>
          </div>
        ))}
      </div>

      {/* Recommendation */}
      <div className="px-4 py-3 rounded-xl bg-[#F9FBFD] border border-[var(--border-light)]">
        <p className="text-xs t-faint uppercase tracking-wider mb-1">AI Recommendation</p>
        <p className="text-sm t-secondary leading-relaxed">{result.recommendation}</p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 text-xs t-faint">
        <span>Patient ID: {result.patientId}</span>
        <span className="font-mono">{new Date(result.analyzedAt).toLocaleString()}</span>
      </div>
    </motion.div>
  );
}
