'use client';

import { PageWrapper } from '@/components/ui/PageWrapper';
import { PatientCard } from '@/components/ui/PatientCard';
import { patients } from '@/data/patients';
import { useState } from 'react';
import { Search, Filter, Users } from 'lucide-react';
import { UrgencyLevel } from '@/types';
import { motion } from 'framer-motion';

export default function PatientsPage() {
  const [search, setSearch] = useState('');
  const [filterUrgency, setFilterUrgency] = useState<UrgencyLevel | 'all'>('all');

  const filtered = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.condition.toLowerCase().includes(search.toLowerCase()) ||
      p.roomNumber.toLowerCase().includes(search.toLowerCase());
    const matchesUrgency = filterUrgency === 'all' || p.urgency === filterUrgency;
    return matchesSearch && matchesUrgency;
  });

  const urgencyFilters: (UrgencyLevel | 'all')[] = ['all', 'critical', 'severe', 'moderate', 'stable'];
  const filterStyles: Record<string, { active: string; count: number }> = {
    all: { active: 'bg-[var(--light-mint)] text-[var(--primary-teal)] border-[var(--primary-teal)]/30', count: patients.length },
    critical: { active: 'bg-[#F47C62]/15 text-[#F47C62] border-[#F47C62]/30', count: patients.filter(p => p.urgency === 'critical').length },
    severe: { active: 'bg-amber-500/15 text-amber-600 border-amber-500/30', count: patients.filter(p => p.urgency === 'severe').length },
    moderate: { active: 'bg-[var(--primary-teal)]/15 text-[var(--primary-teal)] border-[var(--primary-teal)]/30', count: patients.filter(p => p.urgency === 'moderate').length },
    stable: { active: 'bg-green-500/15 text-green-600 border-green-500/30', count: patients.filter(p => p.urgency === 'stable').length },
  };

  return (
    <PageWrapper
      title="Patients"
      subtitle={`${patients.length} patients currently admitted`}
      actions={
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full badge-shimmer" style={{ backgroundColor: 'var(--light-mint)', color: 'var(--primary-teal)' }}>
          <Users className="w-3.5 h-3.5" />
          <span className="text-xs font-bold">{filtered.length} showing</span>
        </div>
      }
    >
      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search by name, condition, room..."
            className="input-themed w-full pl-11 pr-4 py-3 text-sm shadow-sm"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--light-mint)' }}>
            <Filter className="w-3.5 h-3.5 text-[var(--primary-teal)]" />
          </div>
          {urgencyFilters.map(f => (
            <button
              key={f}
              onClick={() => setFilterUrgency(f)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize transition-all border ${
                filterUrgency === f
                  ? filterStyles[f].active
                  : 'bg-white text-[var(--text-muted)] border-[var(--border-light)] hover:bg-[#F9FBFD] hover:border-[var(--primary-teal)]/20'
              }`}
            >
              {f}
              <span className="ml-1.5 text-[10px] opacity-60">({filterStyles[f].count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Patient Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((patient, i) => (
          <PatientCard key={patient.id} patient={patient} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="w-16 h-16 rounded-2xl icon-float mx-auto mb-4">
            <Search className="w-6 h-6" />
          </div>
          <p className="text-lg font-bold" style={{ color: 'var(--text-main)' }}>No patients found</p>
          <p className="text-sm font-medium mt-1" style={{ color: 'var(--text-muted)' }}>Try adjusting your search or filter criteria.</p>
        </motion.div>
      )}
    </PageWrapper>
  );
}
