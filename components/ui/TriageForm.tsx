'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/ThemeProvider';
import {
  ChevronRight, ChevronLeft, User, Heart,
  ClipboardList, CheckCircle2, AlertTriangle,
  Thermometer, Wind, Droplets, Shield,
} from 'lucide-react';

const steps = [
  { id: 1, label: 'Patient Info', icon: User, color: 'var(--primary-teal)' },
  { id: 2, label: 'Vital Signs', icon: Heart, color: '#0ae16b' },
  { id: 3, label: 'Assessment', icon: ClipboardList, color: '#06b6d4' },
  { id: 4, label: 'Confirm', icon: CheckCircle2, color: '#10b981' },
];

export function TriageForm() {
  const [step, setStep] = useState(1);
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [formData, setFormData] = useState({
    name: '', age: '', gender: 'M', complaint: '',
    heartRate: '', bloodPressure: '', oxygenSat: '', temperature: '', respRate: '',
    urgency: 'moderate' as string, notes: '', allergies: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (field: string, value: string) =>
    setFormData(prev => ({ ...prev, [field]: value }));
  const next = () => step < 4 && setStep(s => s + 1);
  const prev = () => step > 1 && setStep(s => s - 1);

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm input-themed bg-[#F9FBFD] border border-[var(--border-light)] text-[var(--text-main)] focus:ring-[var(--primary-teal)] focus:border-[var(--primary-teal)] placeholder-[var(--text-muted)]`;
  const labelClass = 'block text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-bold mb-2';

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="card p-10 text-center max-w-lg mx-auto bg-white border shadow-xl">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          className="w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center bg-green-500/10"
          style={{ boxShadow: '0 8px 30px rgba(16,185,129,0.1)' }}>
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </motion.div>
        <h3 className="text-2xl font-bold text-[var(--text-main)] mb-2">Triage Complete</h3>
        <p className="text-sm text-[var(--text-muted)] mb-6 font-medium">
          Patient <span className="font-bold text-[var(--primary-teal)]">{formData.name || 'Unknown'}</span> classified as{' '}
          <span className="font-bold capitalize" style={{
            color: formData.urgency === 'critical' ? '#0ae16b' : formData.urgency === 'severe' ? '#f59e0b' :
              formData.urgency === 'moderate' ? 'var(--primary-teal)' : '#10b981'
          }}>{formData.urgency}</span>
        </p>
        <button onClick={() => { setSubmitted(false); setStep(1);
          setFormData({ name:'',age:'',gender:'M',complaint:'',heartRate:'',bloodPressure:'',oxygenSat:'',temperature:'',respRate:'',urgency:'moderate',notes:'',allergies:'' });
        }} className="px-8 py-3 rounded-xl text-sm font-bold text-white shadow-md hover:shadow-lg transition-shadow"
          style={{ background: 'var(--primary-teal)' }}>
          New Triage Assessment
        </button>
      </motion.div>
    );
  }

  const progress = ((step - 1) / 3) * 100;

  return (
    <div className="card bg-white p-6 md:p-8">
      {/* Step indicators with progress bar */}
      <div className="relative mb-10">
        {/* Background track */}
        <div className="absolute top-6 left-8 right-8 h-1 rounded-full bg-[var(--border-light)]" />
        {/* Animated progress */}
        <motion.div className="absolute top-6 left-8 h-1 rounded-full bg-[var(--primary-teal)]"
          animate={{ width: `calc(${progress}% - ${progress < 100 ? '0px' : '0px'})` }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          style={{ maxWidth: 'calc(100% - 64px)' }} />

        <div className="relative flex justify-between">
          {steps.map((s) => {
            const Icon = s.icon;
            const isActive = step === s.id;
            const isDone = step > s.id;
            return (
              <motion.button key={s.id} onClick={() => isDone && setStep(s.id)}
                className="flex flex-col items-center gap-2 z-10"
                whileHover={isDone ? { scale: 1.05 } : {}}
                whileTap={isDone ? { scale: 0.95 } : {}}>
                <motion.div
                  animate={{ scale: isActive ? 1.15 : 1, y: isActive ? -2 : 0 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors"
                  style={{
                    background: isActive ? s.color : isDone ? '#10b981' : 'white',
                    boxShadow: isActive ? `0 6px 20px ${s.color}40` : isDone ? '0 4px 12px rgba(16,185,129,0.2)' : '0 2px 8px rgba(0,0,0,0.05)',
                    color: isActive || isDone ? '#ffffff' : 'var(--text-muted)',
                    border: `2px solid ${isActive || isDone ? 'transparent' : 'var(--border-light)'}`,
                    cursor: isDone ? 'pointer' : 'default',
                  }}>
                  {isDone ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </motion.div>
                <span className={`text-[11px] font-bold hidden sm:block ${isActive ? 'text-[var(--text-main)]' : isDone ? 'text-green-500' : 'text-[var(--text-muted)]'}`}>
                  {s.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div key={step}
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3, ease: 'easeInOut' }}>

          {step === 1 && (
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                <User className="w-5 h-5 text-[var(--primary-teal)]" /> Patient Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className={labelClass}>Full Name *</label>
                  <input className={inputClass} placeholder="e.g. Amira Benali" value={formData.name} onChange={e => update('name', e.target.value)} /></div>
                <div><label className={labelClass}>Age *</label>
                  <input className={inputClass} type="number" placeholder="45" value={formData.age} onChange={e => update('age', e.target.value)} /></div>
                <div><label className={labelClass}>Gender</label>
                  <select className={inputClass} value={formData.gender} onChange={e => update('gender', e.target.value)}>
                    <option value="M">Male</option><option value="F">Female</option>
                  </select></div>
                <div><label className={labelClass}>Known Allergies</label>
                  <input className={inputClass} placeholder="Penicillin, Aspirin..." value={formData.allergies} onChange={e => update('allergies', e.target.value)} /></div>
                <div className="md:col-span-2"><label className={labelClass}>Chief Complaint *</label>
                  <textarea className={`${inputClass} resize-none h-24`} placeholder="Describe the primary complaint..." value={formData.complaint} onChange={e => update('complaint', e.target.value)} /></div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#0ae16b]" /> Vital Signs
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { icon: Heart, label: 'Heart Rate', field: 'heartRate', unit: 'BPM', placeholder: '72', color: '#0ae16b' },
                  { icon: Droplets, label: 'Blood Pressure', field: 'bloodPressure', unit: 'mmHg', placeholder: '120/80', color: 'var(--primary-teal)' },
                  { icon: Wind, label: 'O₂ Saturation', field: 'oxygenSat', unit: '%', placeholder: '98', color: '#06b6d4' },
                  { icon: Thermometer, label: 'Temperature', field: 'temperature', unit: '°C', placeholder: '37.0', color: '#f59e0b' },
                  { icon: Wind, label: 'Respiratory Rate', field: 'respRate', unit: '/min', placeholder: '16', color: '#10b981' },
                ].map((vital) => (
                  <div key={vital.field} className="card p-4 bg-[#F9FBFD] border border-[var(--border-light)] shadow-none">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${vital.color}15` }}>
                        <vital.icon className="w-4 h-4" style={{ color: vital.color }} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[var(--text-main)]">{vital.label}</p>
                        <p className="text-[10px] text-[var(--text-muted)] font-semibold">{vital.unit}</p>
                      </div>
                    </div>
                    <input className={inputClass}
                      style={{ background: 'white' }}
                      type={vital.field === 'bloodPressure' ? 'text' : 'number'}
                      step={vital.field === 'temperature' ? '0.1' : undefined}
                      placeholder={vital.placeholder}
                      value={(formData as Record<string,string>)[vital.field]}
                      onChange={e => update(vital.field, e.target.value)} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-[var(--primary-teal)]" /> Clinical Assessment
              </h3>
              <div>
                <label className={labelClass}>Urgency Level (ESI Scale)</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {([
                    { level: 'critical', label: 'Critical', desc: 'Life-threatening', color: '#0ae16b', icon: AlertTriangle },
                    { level: 'severe', label: 'Severe', desc: 'High risk', color: '#f59e0b', icon: Shield },
                    { level: 'moderate', label: 'Moderate', desc: 'Urgent', color: 'var(--primary-teal)', icon: ClipboardList },
                    { level: 'stable', label: 'Stable', desc: 'Non-urgent', color: '#10b981', icon: CheckCircle2 },
                  ] as const).map(item => {
                    const active = formData.urgency === item.level;
                    return (
                      <motion.button key={item.level} onClick={() => update('urgency', item.level)}
                        whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}
                        className="p-4 rounded-xl text-left transition-all border"
                        style={{
                          background: active ? `${item.color}10` : 'white',
                          border: `2px solid ${active ? item.color : 'var(--border-light)'}`,
                          boxShadow: active ? `0 4px 20px ${item.color}20` : '0 2px 5px rgba(0,0,0,0.02)',
                        }}>
                        <item.icon className="w-6 h-6 mb-2" style={{ color: active ? item.color : 'var(--text-muted)' }} />
                        <p className="text-sm font-bold" style={{ color: active ? item.color : 'var(--text-main)' }}>{item.label}</p>
                        <p className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
              <div><label className={labelClass}>Clinical Notes</label>
                <textarea className={`${inputClass} resize-none h-28`} placeholder="Observations, exam findings, initial assessment..." value={formData.notes} onChange={e => update('notes', e.target.value)} /></div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" /> Review & Confirm
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Patient', value: `${formData.name || '—'}, ${formData.age || '—'}y, ${formData.gender === 'M' ? 'Male' : 'Female'}` },
                  { label: 'Chief Complaint', value: formData.complaint || '—' },
                  { label: 'Vitals', value: `HR ${formData.heartRate||'—'} · BP ${formData.bloodPressure||'—'} · SpO₂ ${formData.oxygenSat||'—'}% · T ${formData.temperature||'—'}°C · RR ${formData.respRate||'—'}` },
                  { label: 'Urgency', value: formData.urgency, isUrgency: true },
                ].map((item, i) => (
                  <div key={i} className="card p-4 bg-[#F9FBFD] shadow-none border border-[var(--border-light)]">
                    <p className="text-[11px] text-[var(--text-muted)] font-bold uppercase tracking-wider mb-1">{item.label}</p>
                    {'isUrgency' in item ? (
                      <p className="text-sm font-bold capitalize" style={{
                        color: formData.urgency === 'critical' ? '#0ae16b' : formData.urgency === 'severe' ? '#f59e0b' : formData.urgency === 'moderate' ? 'var(--primary-teal)' : '#10b981'
                      }}>{String(item.value)}</p>
                    ) : (
                      <p className="text-sm text-[var(--text-main)] font-mono font-medium">{String(item.value)}</p>
                    )}
                  </div>
                ))}
              </div>
              {formData.allergies && (
                <div className="card p-4 border border-[#0ae16b]/30 bg-[#0ae16b]/5 shadow-none">
                  <p className="text-[11px] text-[#0ae16b] font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Allergies
                  </p>
                  <p className="text-sm text-[#0ae16b] font-bold">{formData.allergies}</p>
                </div>
              )}
              {formData.notes && (
                <div className="card p-4 bg-[#F9FBFD] shadow-none border border-[var(--border-light)]"><p className="text-[11px] text-[var(--text-muted)] font-bold uppercase mb-1">Notes</p><p className="text-sm text-[var(--text-main)] font-medium">{formData.notes}</p></div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-10 pt-5 border-t border-[var(--border-light)]">
        <motion.button onClick={prev} disabled={step === 1}
          whileHover={step > 1 ? { x: -3 } : {}} whileTap={step > 1 ? { scale: 0.97 } : {}}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-[var(--text-muted)] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#F9FBFD] border border-transparent hover:border-[var(--border-light)] transition-all">
          <ChevronLeft className="w-4 h-4" /> Back
        </motion.button>
        {step < 4 ? (
          <motion.button onClick={next} whileHover={{ x: 3, scale: 1.02 }} whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white shadow-md"
            style={{ background: steps[step-1].color }}>
            Next Step <ChevronRight className="w-4 h-4" />
          </motion.button>
        ) : (
          <motion.button onClick={() => setSubmitted(true)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white shadow-md bg-green-500">
            <CheckCircle2 className="w-4 h-4" /> Submit Triage
          </motion.button>
        )}
      </div>
    </div>
  );
}
