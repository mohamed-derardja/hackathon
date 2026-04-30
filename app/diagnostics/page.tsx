'use client';

import { PageWrapper } from '@/components/ui/PageWrapper';
import { DiagnosticResultCard } from '@/components/ui/DiagnosticResult';
import { diagnosticResults } from '@/data/diagnostics';
import { Brain, Zap, Shield } from 'lucide-react';
import { StatCard } from '@/components/ui/StatCard';

export default function DiagnosticsPage() {
  const avgConfidence = Math.round(
    diagnosticResults.reduce((sum, r) => sum + r.confidence, 0) / diagnosticResults.length
  );

  return (
    <PageWrapper
      title="AI Diagnostics"
      subtitle="Machine learning-powered diagnostic analysis"
    >
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard
          label="Analyses Today"
          value={diagnosticResults.length}
          icon={<Brain className="w-5 h-5 text-purple-400" />}
        />
        <StatCard
          label="Average Confidence"
          value={`${avgConfidence}%`}
          icon={<Zap className="w-5 h-5 text-success" />}
          variant="success"
        />
        <StatCard
          label="Critical Findings"
          value={diagnosticResults.filter(r => r.findings.some(f => f.severity === 'critical')).length}
          icon={<Shield className="w-5 h-5 text-emergency" />}
          variant="critical"
        />
      </div>

      {/* Diagnostic Results */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {diagnosticResults.map((result, i) => (
          <DiagnosticResultCard key={result.id} result={result} index={i} />
        ))}
      </div>
    </PageWrapper>
  );
}
