'use client';

import { PageWrapper } from '@/components/ui/PageWrapper';
import { UrgencyBadge } from '@/components/ui/UrgencyBadge';
import { patients } from '@/data/patients';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, FileText, AlertTriangle, Heart,
  Thermometer, Shield, Clock, ChevronRight, User,
  Droplets, Wind,
} from 'lucide-react';
import { Patient } from '@/types';

export default function MedicalRecordsPage() {
  const [search, setSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageWrapper
      title="Medical Records"
      subtitle="Module 4 — Instant access to patient history, allergies, and treatments"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient List */}
        <div className="lg:col-span-1">
          <div className="card p-4 mb-4 border shadow-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search by name or ID..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm input-themed bg-[#F9FBFD] border-[var(--border-light)] text-[var(--text-main)] placeholder-[var(--text-muted)] focus:ring-[var(--primary-teal)] focus:border-[var(--primary-teal)] transition-all"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2 max-h-[calc(100vh-300px)] overflow-y-auto pr-1">
            {filtered.map((patient, i) => (
              <motion.button
                key={patient.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => setSelectedPatient(patient)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selectedPatient?.id === patient.id
                    ? 'bg-white border-[var(--primary-teal)] shadow-[0_4px_20px_rgba(22,101,100,0.15)]'
                    : 'bg-[#F9FBFD] border-[var(--border-light)] hover:bg-white hover:shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    patient.gender === 'F'
                      ? 'bg-[#F47C62]/10 text-[#F47C62]'
                      : 'bg-[var(--primary-teal)]/10 text-[var(--primary-teal)]'
                  }`}>
                    {patient.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-[var(--text-main)] truncate">{patient.name}</p>
                    <p className="text-xs text-[var(--text-muted)] font-semibold">{patient.id} • Room {patient.roomNumber}</p>
                  </div>
                  <ChevronRight className={`w-4 h-4 flex-shrink-0 ${selectedPatient?.id === patient.id ? 'text-[var(--primary-teal)]' : 'text-[var(--text-muted)]'}`} />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Patient Detail */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {selectedPatient ? (
              <motion.div
                key={selectedPatient.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Patient Header */}
                <div className="card border p-6 bg-white shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-lg font-bold ${
                        selectedPatient.gender === 'F'
                          ? 'bg-[#F47C62]/10 text-[#F47C62]'
                          : 'bg-[var(--primary-teal)]/10 text-[var(--primary-teal)]'
                      }`}>
                        {selectedPatient.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-[var(--text-main)]">{selectedPatient.name}</h2>
                        <p className="text-sm font-semibold text-[var(--text-muted)]">{selectedPatient.age} years • {selectedPatient.gender === 'M' ? 'Male' : 'Female'} • {selectedPatient.id}</p>
                        <p className="text-xs font-semibold text-[var(--text-muted)] mt-1">Attending: {selectedPatient.attendingDoctor}</p>
                      </div>
                    </div>
                    <UrgencyBadge level={selectedPatient.urgency} />
                  </div>

                  {/* Current Condition */}
                  <div className="px-4 py-3 rounded-xl bg-[#F9FBFD] border border-[var(--border-light)]">
                    <p className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-widest mb-1">Current Condition</p>
                    <p className="text-sm font-bold text-[var(--text-main)]">{selectedPatient.condition}</p>
                  </div>
                </div>

                {/* Vitals */}
                <div className="card border p-6 bg-white shadow-sm">
                  <h3 className="text-sm font-bold text-[var(--text-main)] mb-4 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-[#F47C62]" /> Current Vital Signs
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {[
                      { icon: Heart, label: 'Heart Rate', value: `${selectedPatient.vitals.heartRate}`, unit: 'BPM', critical: selectedPatient.vitals.heartRate > 120 },
                      { icon: Droplets, label: 'Blood Pressure', value: selectedPatient.vitals.bloodPressure, unit: 'mmHg', critical: false },
                      { icon: Wind, label: 'SpO₂', value: `${selectedPatient.vitals.oxygenSaturation}`, unit: '%', critical: selectedPatient.vitals.oxygenSaturation < 90 },
                      { icon: Thermometer, label: 'Temperature', value: `${selectedPatient.vitals.temperature}`, unit: '°C', critical: selectedPatient.vitals.temperature > 38.5 },
                      { icon: Wind, label: 'Resp. Rate', value: `${selectedPatient.vitals.respiratoryRate}`, unit: '/min', critical: selectedPatient.vitals.respiratoryRate > 25 },
                    ].map((vital, i) => (
                      <div key={i} className={`p-3 rounded-xl border ${vital.critical ? 'border-red-500/30 bg-red-500/5' : 'border-[var(--border-light)] bg-[#F9FBFD]'}`}>
                        <vital.icon className={`w-4 h-4 mb-2 ${vital.critical ? 'text-red-500' : 'text-[var(--primary-teal)]'}`} />
                        <p className="text-xs text-[var(--text-muted)] font-bold">{vital.label}</p>
                        <p className={`text-lg font-bold font-mono ${vital.critical ? 'text-red-500' : 'text-[var(--text-main)]'}`}>
                          {vital.value}<span className="text-[10px] text-[var(--text-muted)] ml-1">{vital.unit}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Allergies & Medical History */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Allergies — with alert */}
                  <div className={`card p-6 border shadow-sm ${selectedPatient.allergies.length > 0 ? 'bg-[#F47C62]/5 border-[#F47C62]/30' : 'bg-white border-[var(--border-light)]'}`}>
                    <h3 className="text-sm font-bold text-[var(--text-main)] mb-3 flex items-center gap-2">
                      <AlertTriangle className={`w-4 h-4 ${selectedPatient.allergies.length > 0 ? 'text-[#F47C62]' : 'text-[var(--text-muted)]'}`} />
                      Known Allergies
                      {selectedPatient.allergies.length > 0 && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F47C62]/10 text-[#F47C62] font-bold">
                          ⚠ ALERT
                        </span>
                      )}
                    </h3>
                    {selectedPatient.allergies.length > 0 ? (
                      <div className="space-y-2">
                        {selectedPatient.allergies.map(allergy => (
                          <div key={allergy} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#F47C62]/20">
                            <Shield className="w-3.5 h-3.5 text-[#F47C62]" />
                            <span className="text-sm font-bold text-[#F47C62]">{allergy}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm font-semibold text-[var(--text-muted)]">No known allergies recorded.</p>
                    )}
                  </div>

                  {/* Medical History */}
                  <div className="card p-6 border shadow-sm bg-white">
                    <h3 className="text-sm font-bold text-[var(--text-main)] mb-3 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[var(--primary-teal)]" /> Medical History
                    </h3>
                    {selectedPatient.medicalHistory.length > 0 ? (
                      <div className="space-y-2">
                        {selectedPatient.medicalHistory.map(item => (
                          <div key={item} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F9FBFD] border border-[var(--border-light)]">
                            <Clock className="w-3.5 h-3.5 text-[var(--primary-teal)]" />
                            <span className="text-sm font-semibold text-[var(--text-main)]">{item}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm font-semibold text-[var(--text-muted)]">No prior medical history recorded.</p>
                    )}
                  </div>
                </div>

                {/* Admission Info */}
                <div className="card p-6 border shadow-sm bg-white">
                  <h3 className="text-sm font-bold text-[var(--text-main)] mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[var(--primary-teal)]" /> Admission Details
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-3 bg-[#F9FBFD] rounded-xl border border-[var(--border-light)]">
                      <p className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-widest">Room</p>
                      <p className="text-sm font-bold text-[var(--text-main)] font-mono">{selectedPatient.roomNumber}</p>
                    </div>
                    <div className="p-3 bg-[#F9FBFD] rounded-xl border border-[var(--border-light)]">
                      <p className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-widest">Admitted</p>
                      <p className="text-sm font-bold text-[var(--text-main)]">{new Date(selectedPatient.admittedAt).toLocaleDateString()}</p>
                    </div>
                    <div className="p-3 bg-[#F9FBFD] rounded-xl border border-[var(--border-light)]">
                      <p className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-widest">Attending</p>
                      <p className="text-sm font-bold text-[var(--text-main)]">{selectedPatient.attendingDoctor}</p>
                    </div>
                    <div className="p-3 bg-[#F9FBFD] rounded-xl border border-[var(--border-light)]">
                      <p className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-widest">Urgency</p>
                      <p className="text-sm font-bold capitalize text-[var(--text-main)]">{selectedPatient.urgency}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-96 card border border-[var(--border-light)] rounded-2xl bg-[#F9FBFD] shadow-inner"
              >
                <div className="w-20 h-20 rounded-full bg-white shadow-sm flex items-center justify-center mb-6">
                  <User className="w-8 h-8 text-[var(--primary-teal)]" />
                </div>
                <p className="text-lg font-bold text-[var(--text-main)]">Select a Patient</p>
                <p className="text-sm font-semibold text-[var(--text-muted)] mt-2">Choose a patient from the list to view their complete medical record</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageWrapper>
  );
}
