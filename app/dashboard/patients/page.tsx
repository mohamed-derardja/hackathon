'use client';

import { PageWrapper } from '@/components/ui/PageWrapper';
import { PatientCard } from '@/components/ui/PatientCard';
import { patients } from '@/data/patients';
import { useState, useRef, useEffect } from 'react';
import { Search, Filter, X, Users, ArrowUpDown, SlidersHorizontal } from 'lucide-react';
import { UrgencyLevel } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';

type SortOption = 'name' | 'urgency' | 'room' | 'recent';

const urgencyOrder: Record<UrgencyLevel, number> = {
  critical: 0,
  severe: 1,
  moderate: 2,
  stable: 3,
};

const urgencyFilters: (UrgencyLevel | 'all')[] = ['all', 'critical', 'severe', 'moderate', 'stable'];

const filterColors: Record<string, { bg: string; text: string; border: string; activeBg: string }> = {
  all: { 
    bg: 'bg-[#F9FBFD]', 
    text: 'text-[var(--text-muted)]', 
    border: 'border-[var(--border-light)]',
    activeBg: 'bg-[var(--text-main)] text-white'
  },
  critical: { 
    bg: 'bg-[#0ae16b]/10', 
    text: 'text-[#0ae16b]', 
    border: 'border-[#0ae16b]/20',
    activeBg: 'bg-[#0ae16b] text-white'
  },
  severe: { 
    bg: 'bg-amber-500/10', 
    text: 'text-amber-600', 
    border: 'border-amber-500/20',
    activeBg: 'bg-amber-500 text-white'
  },
  moderate: { 
    bg: 'bg-[var(--primary-teal)]/10', 
    text: 'text-[var(--primary-teal)]', 
    border: 'border-[var(--primary-teal)]/20',
    activeBg: 'bg-[var(--primary-teal)] text-white'
  },
  stable: { 
    bg: 'bg-green-500/10', 
    text: 'text-green-600', 
    border: 'border-green-500/20',
    activeBg: 'bg-green-500 text-white'
  },
};

export default function PatientsPage() {
  const [search, setSearch] = useState('');
  const [filterUrgency, setFilterUrgency] = useState<UrgencyLevel | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('urgency');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcut: Cmd/Ctrl + K to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close sort menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setShowSortMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = patients.filter(p => {
    const query = search.toLowerCase().trim();
    const matchesSearch = !query || 
      p.name.toLowerCase().includes(query) ||
      p.condition.toLowerCase().includes(query) ||
      p.roomNumber.toLowerCase().includes(query) ||
      p.id.toLowerCase().includes(query);
    const matchesUrgency = filterUrgency === 'all' || p.urgency === filterUrgency;
    return matchesSearch && matchesUrgency;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'urgency':
        return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
      case 'room':
        return a.roomNumber.localeCompare(b.roomNumber);
      case 'recent':
        return new Date(b.admittedAt).getTime() - new Date(a.admittedAt).getTime();
      default:
        return 0;
    }
  });

  const getUrgencyCount = (level: UrgencyLevel | 'all') => {
    if (level === 'all') return patients.length;
    return patients.filter(p => p.urgency === level).length;
  };

  const clearFilters = () => {
    setSearch('');
    setFilterUrgency('all');
    setSortBy('urgency');
  };

  const hasActiveFilters = search || filterUrgency !== 'all' || sortBy !== 'urgency';

  return (
    <PageWrapper
      title="Patients"
      subtitle={`${patients.length} patients currently admitted`}
    >
      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {(['critical', 'severe', 'moderate', 'stable'] as UrgencyLevel[]).map(level => (
          <div 
            key={level}
            className="flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-[var(--border-light)] shadow-sm"
          >
            <div>
              <p className="text-xs font-bold text-[var(--text-muted)] capitalize mb-0.5">{level}</p>
              <p className="text-lg font-bold text-[var(--text-main)]">
                {patients.filter(p => p.urgency === level).length}
              </p>
            </div>
            <div className={`w-2.5 h-2.5 rounded-full ${
              level === 'critical' ? 'bg-[#0ae16b]' :
              level === 'severe' ? 'bg-amber-500' :
              level === 'moderate' ? 'bg-[var(--primary-teal)]' : 'bg-green-500'
            } ${level === 'critical' ? 'animate-pulse' : ''}`} />
          </div>
        ))}
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col gap-4 mb-6">
        {/* Search & Sort Row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)] group-focus-within:text-[var(--primary-teal)] transition-colors" />
            <input
              ref={searchRef}
              type="text"
              placeholder="Search by name, condition, room..."
              className="w-full pl-10 pr-20 py-2.5 bg-[#F9FBFD] border border-[var(--border-light)] rounded-xl text-sm font-semibold text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:bg-white focus:border-[var(--primary-teal)] focus:ring-2 focus:ring-[var(--primary-teal)]/20 transition-all shadow-sm"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
              {search && (
                <button
                  onClick={() => { setSearch(''); searchRef.current?.focus(); }}
                  className="p-1 rounded-md hover:bg-gray-100 text-[var(--text-muted)] hover:text-red-500 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono font-bold text-[var(--text-muted)] bg-white rounded border border-[var(--border-light)]">
                <span className="text-[8px]">⌘</span>K
              </kbd>
            </div>
          </div>

          <div className="flex gap-2">
            {/* Sort Dropdown */}
            <div className="relative" ref={sortRef}>
              <button
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="flex items-center gap-2 px-3 py-2.5 bg-white border border-[var(--border-light)] shadow-sm rounded-xl text-sm font-bold text-[var(--text-main)] hover:bg-[#F9FBFD] transition-all min-w-[140px]"
              >
                <ArrowUpDown className="w-4 h-4 text-[var(--primary-teal)]" />
                <span className="capitalize">{sortBy}</span>
              </button>
              
              <AnimatePresence>
                {showSortMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-white border border-[var(--border-light)] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] overflow-hidden z-50"
                  >
                    {(['urgency', 'name', 'room', 'recent'] as SortOption[]).map(option => (
                      <button
                        key={option}
                        onClick={() => { setSortBy(option); setShowSortMenu(false); }}
                        className={`w-full px-4 py-3 text-left text-sm font-semibold capitalize transition-colors ${
                          sortBy === option 
                            ? 'bg-[var(--primary-teal)]/10 text-[var(--primary-teal)]' 
                            : 'text-[var(--text-main)] hover:bg-[#F9FBFD]'
                        }`}
                      >
                        {option === 'recent' ? 'Recently Admitted' : `Sort by ${option}`}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Clear Filters */}
            <AnimatePresence>
               {hasActiveFilters && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 px-3 py-2.5 bg-white border border-[var(--border-light)] shadow-sm rounded-xl text-sm font-bold text-[var(--text-muted)] hover:text-red-500 hover:bg-[#F9FBFD] transition-all"
                >
                  <X className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Clear</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-1 px-1">
            {urgencyFilters.map(f => {
              const colors = filterColors[f];
              const isActive = filterUrgency === f;
              const count = getUrgencyCount(f);
              
              return (
                <button
                  key={f}
                  onClick={() => setFilterUrgency(f)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold capitalize whitespace-nowrap transition-all border shadow-sm ${
                    isActive
                      ? `${colors.activeBg} border-transparent`
                      : `${colors.bg} ${colors.text} ${colors.border} hover:bg-white`
                  }`}
                >
                  <span className="relative z-10">{f}</span>
                  <span className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-black/20 text-white' : 'bg-white text-[var(--text-main)] border border-[var(--border-light)]'
                  }`}>
                    {count}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterPatient"
                      className="absolute inset-0 rounded-lg bg-black/10 mix-blend-overlay"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-[var(--text-muted)]">
            Showing <span className="text-[var(--text-main)] font-bold">{sorted.length}</span> of{' '}
            <span className="text-[var(--text-main)] font-bold">{patients.length}</span> patients
          </p>
          {search && (
            <p className="text-xs font-semibold text-[var(--text-muted)]">
              Searching "<span className="text-[var(--text-main)]">{search}</span>"
            </p>
          )}
        </div>
      </div>

      {/* Patient Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence>
          {sorted.map((patient, i) => (
            <motion.div
              key={patient.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, delay: i * 0.03 }}
            >
              <PatientCard patient={patient} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      <AnimatePresence>
        {sorted.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-white border border-[var(--border-light)] shadow-sm flex items-center justify-center mb-4">
              <Users className="w-7 h-7 text-[var(--text-muted)]" />
            </div>
            <h3 className="text-[var(--text-main)] font-bold text-lg mb-1">No patients found</h3>
            <p className="text-[var(--text-muted)] text-sm max-w-xs mb-6 font-semibold">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="px-4 py-2 bg-white hover:bg-[#F9FBFD] border border-[var(--border-light)] rounded-lg text-sm font-bold text-red-500 transition-all shadow-sm"
              >
                Clear all filters
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
