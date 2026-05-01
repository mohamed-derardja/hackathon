'use client';

import { useState } from 'react';
import { PageWrapper } from '@/components/ui/PageWrapper';
import { DiagnosticResultCard } from '@/components/ui/DiagnosticResult';
import { diagnosticResults } from '@/data/diagnostics';
import { Brain, Zap, Shield, Camera } from 'lucide-react';
import { StatCard } from '@/components/ui/StatCard';
import { AICameraModal } from '@/components/ui/AICameraModal';
import { DiagnosticResult as DiagType } from '@/types';
import { motion } from 'framer-motion';

export default function DiagnosticsPage() {
  const [results, setResults] = useState<DiagType[]>(diagnosticResults);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  const avgConfidence = Math.round(
    results.reduce((sum, r) => sum + r.confidence, 0) / results.length
  );

  const handleAnalysisComplete = (newResult: DiagType) => {
    setResults(prev => [newResult, ...prev]);
  };

  return (
    <PageWrapper
      title="AI Diagnostics"
      subtitle="Machine learning-powered diagnostic analysis"
      actions={
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsCameraOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white shadow-md hover:shadow-lg transition-shadow"
          style={{ background: 'var(--primary-teal)' }}
        >
          <Camera className="w-4 h-4" />
          AI Camera Diagnostic
        </motion.button>
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard
          label="Analyses Today"
          value={results.length}
          icon={<Brain className="w-5 h-5 text-[var(--primary-teal)]" />}
        />
        <StatCard
          label="Average Confidence"
          value={`${avgConfidence}%`}
          icon={<Zap className="w-5 h-5 text-green-500" />}
          variant="success"
        />
        <StatCard
          label="Critical Findings"
          value={results.filter(r => r.findings.some(f => f.severity === 'critical')).length}
          icon={<Shield className="w-5 h-5 text-[#0ae16b]" />}
          variant="critical"
        />
      </div>

      {/* Diagnostic Results */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {results.map((result, i) => (
          <DiagnosticResultCard key={result.id} result={result} index={i} />
        ))}
      </div>

      <AICameraModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onAnalysisComplete={handleAnalysisComplete}
      />
    </PageWrapper>
  );
}
