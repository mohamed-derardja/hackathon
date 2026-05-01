'use client';

import { PageWrapper } from '@/components/ui/PageWrapper';
import { EmergencyCard } from '@/components/ui/EmergencyCard';
import { emergencies } from '@/data/emergencies';
import { AlertTriangle } from 'lucide-react';

export default function EmergenciesPage() {
  const active = emergencies.filter(e => e.status === 'active');
  const resolved = emergencies.filter(e => e.status === 'resolved');

  return (
    <PageWrapper
      title="Emergency Management"
      subtitle={`${active.length} active emergencies requiring attention`}
      actions={
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0ae16b]/10 border border-[#0ae16b]/20 animate-pulse shadow-sm">
          <AlertTriangle className="w-4 h-4 text-[#0ae16b]" />
          <span className="text-xs font-bold text-[#0ae16b]">{active.length} ACTIVE</span>
        </div>
      }
    >
      {/* Active Emergencies */}
      <div className="mb-8">
        <h2 className="text-[11px] text-[var(--text-muted)] font-bold uppercase tracking-widest mb-4">Active Emergencies</h2>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {active.map((emg, i) => (
            <EmergencyCard key={emg.id} emergency={emg} index={i} />
          ))}
        </div>
      </div>

      {/* Resolved */}
      {resolved.length > 0 && (
        <div>
          <h2 className="text-[11px] text-[var(--text-muted)] font-bold uppercase tracking-widest mb-4">Resolved</h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {resolved.map((emg, i) => (
              <EmergencyCard key={emg.id} emergency={emg} index={i} />
            ))}
          </div>
        </div>
      )}
    </PageWrapper>
  );
}
