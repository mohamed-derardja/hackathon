'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useTheme } from '@/components/ThemeProvider';
import { MaculaLogo } from '@/components/ui/MaculaLogo';
import {
  Activity, Brain, MessageSquare, Shield, Wifi, WifiOff,
  ChevronRight, Heart, Zap, Users, User, ArrowRight, Star,
  CheckCircle2, Clock, AlertTriangle, Sun, Moon, Sparkles,
  HeartPulse, ShieldCheck, Radio
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Smart Triage',
    module: 1,
    description: 'AI analyzes symptoms, vitals, and context to automatically prioritize patients using ESI/CTAS standards. Dynamic priority updates as conditions evolve.',
    color: '#00d4ff',
    accent: 'var(--primary-teal)',
  },
  {
    icon: MessageSquare,
    title: 'Real-Time Communication',
    module: 2,
    description: 'Secure instant messaging between doctors, nurses, and ambulance teams. Auto-alerts on patient degradation with timestamped activity logs.',
    color: '#00ff88',
    accent: '#10b981',
  },
  {
    icon: Brain,
    title: 'AI Diagnostic Aid',
    module: 3,
    description: 'AI-assisted ECG and X-ray interpretation detects anomalies like myocardial infarction, arrhythmias, and pneumothorax with confidence scoring.',
    color: '#a855f7',
    accent: 'var(--accent-coral)',
  },
  {
    icon: Shield,
    title: 'Instant Medical History',
    module: 4,
    description: 'Centralized patient records—allergies, treatments, prescriptions—accessible in seconds. Auto-alerts for drug interactions and known allergies.',
    color: '#f59e0b',
    accent: '#f59e0b',
  },
  {
    icon: Wifi,
    title: 'Offline Mode & Local Server',
    module: 5,
    description: 'Full functionality via local server during network outages. Automatic cloud sync when connectivity resumes. Hybrid architecture for resilience.',
    color: '#ff2d55',
    accent: '#ef4444',
  },
];

const stats = [
  { label: 'Response Time Reduction', value: '67%', icon: Clock, barWidth: '67%' },
  { label: 'Diagnostic Accuracy', value: '94%', icon: CheckCircle2, barWidth: '94%' },
  { label: 'Active Hospital Partners', value: '12+', icon: Heart, barWidth: '48%' },
  { label: 'Lives Impacted', value: '50K+', icon: Users, barWidth: '82%' },
];

const heroStats = [
  { value: '< 3min', label: 'Triage Time' },
  { value: '94%', label: 'AI Accuracy' },
  { value: '24/7', label: 'Uptime' },
  { value: '5', label: 'Modules' },
];

export default function LandingPage() {
  const [activeFeature, setActiveFeature] = useState(0);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % features.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen transition-colors duration-500 overflow-x-hidden" style={{ backgroundColor: 'var(--bg-main)' }}>
      {/* ===== Navigation ===== */}
      <nav className="medicore-navbar">
        <div className="flex items-center gap-2">
          <MaculaLogo size={40} />
          <span className="text-xl font-bold tracking-tight text-[#00529C]">MacuLa</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm nav-links font-semibold">
          <a href="#features" className="nav-link-animated hover:text-[var(--primary-teal)] transition-colors">Features</a>
          <a href="#modules" className="nav-link-animated hover:text-[var(--primary-teal)] transition-colors">Modules</a>
          <a href="#stats" className="nav-link-animated hover:text-[var(--primary-teal)] transition-colors">Impact</a>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all border hover:scale-105"
            style={{ 
              backgroundColor: isDark ? 'var(--bg-card)' : 'transparent',
              borderColor: 'var(--border-light)',
              color: 'var(--primary-teal)'
            }}
            aria-label="Toggle Theme"
          >
            {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <Link href="/login" className="hidden sm:block text-sm font-semibold hover:text-[var(--primary-teal)] transition-colors" style={{ color: 'var(--text-muted)' }}>
            Sign In
          </Link>
          <Link href="/login" className="btn btn-primary">
            Get Started <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* ===== Hero Section ===== */}
      <section className="relative pt-20 pb-32 px-6 min-h-[90vh] flex items-center overflow-hidden dot-grid">
        {/* Animated Gradient Orbs */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full bg-[var(--light-mint)] blur-[120px] opacity-40 animate-orb" />
          <div className="absolute bottom-[5%] right-[10%] w-[500px] h-[500px] rounded-full opacity-20 animate-orb-reverse" style={{ background: 'var(--accent-coral)' }} />
          <div className="absolute top-[50%] left-[50%] w-[300px] h-[300px] rounded-full bg-[var(--primary-teal)] blur-[150px] opacity-10 animate-orb-slow" />
        </div>

        {/* Soft white radial glow */}
        <div className="absolute inset-0 z-0 pointer-events-none" style={{
          background: 'radial-gradient(circle at 50% 40%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 60%)'
        }} />

        {/* Animated EKG Line Background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-15">
          <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1000 200">
            <path 
              className="ekg-line"
              d="M0,100 L200,100 L230,100 L240,70 L250,130 L260,100 L400,100 L430,100 L440,70 L450,150 L460,40 L470,100 L600,100 L630,100 L640,80 L650,120 L660,100 L1000,100" 
              fill="none" 
              stroke="var(--primary-teal)" 
              strokeWidth="1.5" 
              vectorEffect="non-scaling-stroke" 
            />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto w-full z-10 mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left side: Typography & CTA */}
            <div className="text-center lg:text-left z-10">
              {/* Premium Badge with Shimmer */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-8 font-semibold text-xs border bg-white shadow-sm badge-shimmer"
                style={{ borderColor: 'var(--border-light)', color: 'var(--primary-teal)' }}
              >
                <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-coral)' }} />
                MacuLa Enterprise v2.4 — Now with AI Camera
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#10b981' }} />
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
                style={{ color: 'var(--text-main)' }}
              >
                Next-generation<br />
                <span className="animate-text-shift">emergency care</span><br />
                platform.
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed font-medium"
                style={{ color: 'var(--text-muted)' }}
              >
                A unified infrastructure combining real-time triage, intelligent diagnostics, and seamless team communication for modern hospitals.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
              >
                <Link href="/login" className="btn btn-primary px-8 py-4 text-base group">
                  Enter Platform <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="#features" className="btn btn-secondary px-8 py-4 text-base">
                  View Architecture
                </a>
              </motion.div>

              {/* Inline Hero Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-center lg:justify-start gap-6 lg:gap-8"
              >
                {heroStats.map((s, i) => (
                  <div key={i} className="text-center">
                    <p className="text-2xl lg:text-3xl font-bold" style={{ color: 'var(--primary-teal)', fontFamily: 'Inter, sans-serif' }}>{s.value}</p>
                    <p className="text-[11px] font-bold uppercase tracking-wider mt-1" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right side: Floating App Mockup */}
            <div className="relative h-[500px] lg:h-[600px] z-0 hidden lg:block">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 top-[15%] w-[550px] animate-float-slow"
              >
                {/* Main App Window */}
                <div className="hero-glass rounded-2xl p-2 relative z-20 glass-shine-container">
                  <div className="h-12 border-b flex items-center px-4 gap-3 bg-[var(--bg-main)] rounded-t-[14px]" style={{ borderColor: 'var(--border-light)' }}>
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                      <div className="w-3 h-3 rounded-full bg-[#166564]" />
                    </div>
                    <div className="flex-1 flex justify-center">
                      <div className="px-4 py-1 rounded-full bg-[var(--border-light)] text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>macula.health/dashboard</div>
                    </div>
                  </div>
                  
                  <div className="p-6 bg-white min-h-[300px] rounded-b-[14px]">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-lg" style={{ color: 'var(--primary-teal)' }}>Active Triage Queue</h3>
                      <span className="text-[10px] font-bold px-3 py-1 rounded-full text-[var(--primary-teal)] bg-[var(--light-mint)] badge-shimmer">● Live Sync</span>
                    </div>
                    
                    <div className="space-y-3">
                      {[
                        { name: 'Amira Benali', status: 'Critical', color: 'text-[#F47C62]', bg: 'bg-[#F47C62]/10', time: '2m ago' },
                        { name: 'Youssef Khelil', status: 'Severe', color: 'text-[#166564]', bg: 'bg-[#D4ECE8]', time: '8m ago' },
                        { name: 'Fatima Zerrouk', status: 'Moderate', color: 'text-[#6B7B83]', bg: 'bg-[#E8F0F0]', time: '14m ago' },
                      ].map((p, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.8 + i * 0.15, duration: 0.4 }}
                          className="flex items-center justify-between p-3.5 rounded-xl border hover:shadow-sm transition-shadow"
                          style={{ borderColor: 'var(--border-light)' }}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center ${p.bg}`}>
                              <User className={`w-4 h-4 ${p.color}`} />
                            </div>
                            <div>
                              <p className="text-[14px] font-bold" style={{ color: 'var(--text-main)' }}>{p.name}</p>
                              <p className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>{p.time}</p>
                            </div>
                          </div>
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${p.color} ${p.bg}`}>{p.status}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Overlapping AI Diagnostic Card */}
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -bottom-12 -left-16 w-[280px] hero-glass rounded-2xl p-5 z-30"
                >
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl icon-float">
                        <Brain className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>AI Diagnostic</span>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg text-white bg-[var(--primary-teal)] badge-shimmer">94%</span>
                  </div>
                  <div className="h-16 w-full bg-[#0A1A1F] border rounded-xl mb-3 relative overflow-hidden flex items-center" style={{ borderColor: 'rgba(22,101,100,0.2)' }}>
                     <svg className="w-full h-10" preserveAspectRatio="none" viewBox="0 0 100 100">
                      <path d="M0,50 L20,50 L25,20 L30,80 L35,50 L40,50 L50,50 L55,30 L60,70 L65,50 L100,50" fill="none" stroke="#166564" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                     </svg>
                  </div>
                  <p className="text-[11px] font-semibold leading-relaxed" style={{ color: 'var(--text-muted)' }}>Anomaly detected: Arrhythmia profile matches historical markers.</p>
                </motion.div>

                {/* Floating notification */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-[5%] -left-8 hero-glass rounded-xl px-4 py-3 z-30 flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-[#10b981]/15 flex items-center justify-center">
                    <HeartPulse className="w-4 h-4 text-[#10b981]" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold" style={{ color: 'var(--text-main)' }}>Vitals Stabilized</p>
                    <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Patient ER-42 • just now</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Stats Section ===== */}
      <section id="stats" className="py-20 px-6 bg-white relative z-10 border-y section-accent pt-24" style={{ borderColor: 'var(--border-light)' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center flex flex-col items-center"
            >
              <div className="icon-float w-14 h-14 mb-5">
                <stat.icon className="w-6 h-6" />
              </div>
              <p className="text-4xl font-bold mb-1" style={{ color: 'var(--primary-teal)', fontFamily: 'Inter, sans-serif' }}>{stat.value}</p>
              <p className="text-[12px] font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>{stat.label}</p>
              <div className="stat-bar w-full max-w-[100px]">
                <div className="stat-bar-fill" style={{ width: stat.barWidth }} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== Modules/Features Section ===== */}
      <section id="features" className="py-32 px-6 relative z-10 bg-[var(--bg-main)] dot-grid">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-bold border badge-shimmer" style={{ borderColor: 'var(--border-light)', color: 'var(--primary-teal)', backgroundColor: 'var(--light-mint)' }}>
              <Radio className="w-3 h-3" /> Platform Architecture
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-5" style={{ color: 'var(--primary-teal)', fontFamily: 'Inter, sans-serif' }}>Five Integrated Modules</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
              Each module addresses a critical challenge in emergency medicine, working together as a unified intelligent platform.
            </p>
          </motion.div>

          <div id="modules" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  onMouseEnter={() => setActiveFeature(i)}
                  className={`card card-premium cursor-pointer relative ${activeFeature === i ? 'ring-2 ring-[var(--accent-coral)]/50' : ''}`}
                >
                  <span className="feature-number">{feature.module}</span>
                  <div className="icon-float w-14 h-14 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-lg font-bold" style={{ color: 'var(--text-main)', fontFamily: 'Inter, sans-serif' }}>{feature.title}</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--light-mint)', color: 'var(--primary-teal)' }}>M{feature.module}</span>
                  </div>
                  <p className="text-[14px] leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>{feature.description}</p>
                  <div className="flex items-center gap-2 text-sm font-bold transition-all" style={{ color: 'var(--accent-coral)' }}>
                    Learn more <ArrowRight className={`w-4 h-4 transition-transform ${activeFeature === i ? 'translate-x-1' : ''}`} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Footer CTA ===== */}
      <section className="relative pt-24 pb-48 px-6 bg-[var(--bg-main)]">
        <div className="max-w-4xl mx-auto text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl p-12 md:p-16 text-center overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, var(--primary-teal) 0%, #0D4544 100%)',
              boxShadow: '0 30px 80px rgba(22, 101, 100, 0.3)'
            }}
          >
            {/* Subtle grid overlay */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 0.5px, transparent 0.5px)',
              backgroundSize: '20px 20px'
            }} />
            
            <h2 className="text-4xl font-bold mb-6 tracking-tight text-white relative z-10" style={{ fontFamily: 'Inter, sans-serif' }}>
              Ready to Transform Emergency Care?
            </h2>
            <p className="text-lg mb-10 max-w-lg mx-auto text-white/80 relative z-10">
              Join hospitals already using MacuLa to save lives faster and smarter.
            </p>
            <Link href="/login" className="inline-flex items-center gap-2 px-10 py-5 text-base font-bold rounded-full bg-white text-[var(--primary-teal)] hover:shadow-xl hover:-translate-y-1 transition-all relative z-10">
              Get Started Now <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>

        {/* The Wave */}
        <div className="custom-shape-divider-bottom">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,111.47,192.39,94.47Z" className="shape-fill"></path>
          </svg>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="py-12 px-6" style={{ backgroundColor: 'var(--light-mint)' }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 font-semibold" style={{ color: 'var(--primary-teal)' }}>
          <div className="flex items-center gap-2">
            <MaculaLogo size={32} />
            <span className="text-lg font-bold text-[#00529C]">MacuLa © 2026</span>
          </div>
          <p className="opacity-80">Intelligent Emergency Medical Platform</p>
        </div>
      </footer>
    </div>
  );
}
