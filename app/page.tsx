'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import Link from 'next/link';
import { useTheme } from '@/components/ThemeProvider';
import { MaculaLogo } from '@/components/ui/MaculaLogo';
import {
  Activity, Brain, MessageSquare, Shield, Wifi, WifiOff,
  ChevronRight, Heart, Zap, Users, User, ArrowRight, Star,
  CheckCircle2, Clock, AlertTriangle, Sun, Moon, Sparkles,
  HeartPulse, ShieldCheck, Radio, Phone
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

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const rotateX = useTransform(springY, [-300, 300], [10, -10]);
  const rotateY = useTransform(springX, [-300, 300], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % features.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const SplitText = ({ text, delay = 0 }: { text: string, delay?: number }) => {
    return (
      <span className="inline-block overflow-hidden">
        {text.split('').map((char, i) => (
          <motion.span
            key={i}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{
              delay: delay + i * 0.02,
              duration: 0.5,
              ease: [0.33, 1, 0.68, 1]
            }}
            className="inline-block whitespace-pre"
          >
            {char}
          </motion.span>
        ))}
      </span>
    );
  };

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
      <section 
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
        className="relative pt-12 pb-32 px-6 min-h-[90vh] flex items-center overflow-hidden dot-grid"
      >
        {/* Animated Mesh Gradient Background */}
        <div className="absolute inset-0 z-0 pointer-events-none animate-mesh opacity-60" />
        
        {/* Heartbeat Pulse Effect */}
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
          <div className="w-[1px] h-[1px] rounded-full bg-[var(--primary-teal)] opacity-0 animate-pulse-ring-slow" />
          <div className="w-[1px] h-[1px] rounded-full bg-[var(--primary-teal)] opacity-0 animate-pulse-ring-slow delay-1000" />
        </div>

        {/* Digital Vital Nodes (Floating Particles) */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-[var(--primary-teal)] opacity-[0.08]"
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                opacity: [0.03, 0.1, 0.03],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 10 + Math.random() * 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 5,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        {/* Animated Gradient Orbs */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full bg-[var(--light-mint)] blur-[120px] opacity-40 animate-orb" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full opacity-30 animate-orb-reverse blur-[150px]" style={{ background: 'linear-gradient(135deg, var(--accent-coral), #10b981)' }} />
          <div className="absolute top-[50%] left-[50%] w-[300px] h-[300px] rounded-full bg-[var(--primary-teal)] blur-[150px] opacity-10 animate-orb-slow" />
        </div>

        {/* Soft white radial glow & Mesh Gradient */}
        <div className="absolute inset-0 z-0 pointer-events-none animate-mesh opacity-60" style={{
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

        <div className="relative max-w-7xl mx-auto w-full z-10">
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
              <h1
                className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
                style={{ color: 'var(--text-main)' }}
              >
                <SplitText text="Next-generation" delay={0.2} /><br />
                <span className="relative inline-block">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#096cb9] to-[#19CAD9] pb-1">
                    <SplitText text="emergency care" delay={0.5} />
                  </span>
                  {/* Refined Decorative Curved Underline */}
                  <motion.svg
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 1.2, duration: 1.2, ease: "easeOut" }}
                    className="absolute -bottom-8 left-0 w-full h-8 pointer-events-none"
                    viewBox="0 0 400 40"
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    <defs>
                      <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#096cb9" />
                        <stop offset="100%" stopColor="#19CAD9" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M5 20C50 5, 150 5, 200 20S350 35, 395 20"
                      stroke="url(#line-grad)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      opacity="0.6"
                    />
                  </motion.svg>
                </span><br />
                <span className="block mt-5">
                  <SplitText text="platform." delay={0.8} />
                </span>
              </h1>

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
            <div className="relative h-[500px] lg:h-[600px] z-0 hidden lg:block" style={{ perspective: 1200 }}>
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="absolute right-0 top-[15%] w-[550px]"
              >
                {/* Main App Window */}
                <div className="hero-glass rounded-2xl p-2 relative z-20 glass-shine-container shadow-2xl">
                  <div className="h-12 border-b flex items-center px-4 gap-3 bg-[var(--bg-main)] rounded-t-[14px]" style={{ borderColor: 'var(--border-light)' }}>
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                      <div className="w-3 h-3 rounded-full bg-[#096cb9]" />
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
                        { name: 'Amira Benali', status: 'Critical', color: 'text-[#0ae16b]', bg: 'bg-[#0ae16b]/10', time: '2m ago' },
                        { name: 'Youssef Khelil', status: 'Severe', color: 'text-[#096cb9]', bg: 'bg-[#D4ECE8]', time: '8m ago' },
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
                  className="absolute -bottom-12 -left-16 w-[280px] hero-glass rounded-2xl p-5 z-30 glass-shine-container shadow-2xl"
                  style={{ transformStyle: 'preserve-3d', transform: 'translateZ(50px)' }}
                >
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl icon-float">
                        <Brain className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>AI Diagnostic</span>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg text-white bg-[#19CAD9] badge-shimmer">94%</span>
                  </div>
                  <div className="h-16 w-full bg-gradient-to-br from-[#05141c] to-[#020b12] border rounded-xl mb-3 relative overflow-hidden flex items-center" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                    <svg className="w-full h-10" preserveAspectRatio="none" viewBox="0 0 100 100">
                      <defs>
                        <linearGradient id="pulse-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#fca5a5" />
                          <stop offset="50%" stopColor="#f87171" />
                          <stop offset="100%" stopColor="#fca5a5" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0,50 L20,50 L25,20 L30,80 L35,50 L40,50 L50,50 L55,30 L60,70 L65,50 L100,50"
                        fill="none"
                        stroke="url(#pulse-grad)"
                        strokeWidth="3"
                        vectorEffect="non-scaling-stroke"
                        style={{ filter: 'drop-shadow(0 0 6px rgba(248, 113, 113, 0.5))' }}
                      />
                    </svg>
                  </div>
                  <p className="text-[11px] font-semibold leading-relaxed" style={{ color: 'var(--text-muted)' }}>Anomaly detected: Arrhythmia profile matches historical markers.</p>
                </motion.div>

                {/* Floating notification */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-[5%] -left-8 hero-glass rounded-xl px-4 py-3 z-30 flex items-center gap-3 shadow-xl glass-shine-container"
                  style={{ transformStyle: 'preserve-3d', transform: 'translateZ(80px)' }}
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
      <section id="stats" className="py-24 px-6 bg-white relative z-10 border-y section-accent pt-24 overflow-hidden" style={{ borderColor: 'var(--border-light)' }}>
        {/* Subtle Mesh Background for Stats */}
        <div className="absolute inset-0 z-0 pointer-events-none animate-mesh opacity-20" />
        
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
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
            <h2 className="text-4xl lg:text-5xl font-bold mb-5" style={{ color: 'var(--primary-teal)', fontFamily: 'Inter, sans-serif' }}>
              <SplitText text="Five Integrated Modules" delay={0.1} />
            </h2>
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
                  className={`card card-premium cursor-pointer relative glass-shine-container ${activeFeature === i ? 'ring-2 ring-[var(--accent-coral)]/50' : ''}`}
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
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-[50px] p-10 md:p-14 text-left overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10"
            style={{
              background: 'linear-gradient(105deg, #19CAD9 0%, #19CAD9 60%, #4ae9f0 100%)',
              boxShadow: '0 25px 60px rgba(25, 202, 217, 0.2)'
            }}
          >
            <div className="flex-1 relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight !text-white leading-tight" style={{ fontFamily: 'Inter, sans-serif', color: 'white' }}>
                <SplitText text="Prêt à transformer vos" delay={0.1} /><br />
                <SplitText text="urgences ?" delay={0.4} />
              </h2>
              <p className="text-lg text-white/90 max-w-md font-medium leading-relaxed">
                Planifiez une démo personnalisée avec l'équipe Obsidian Root. Déploiement pilote possible en moins de 30 jours.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10 shrink-0">
              <Link href="/login" className="group inline-flex items-center gap-2 px-8 py-4 text-sm font-bold rounded-full bg-white text-[#19CAD9] hover:shadow-lg transition-all" style={{ fontFamily: 'Inter, sans-serif' }}>
                Demander une démo <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <div className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold rounded-full border border-white/30 text-white backdrop-blur-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                <Phone className="w-4 h-4" /> contact@obsidianroot.health
              </div>
            </div>
          </motion.div>
        </div>

        {/* The Wave */}
        <div className="custom-shape-divider-bottom">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,111.47,192.39,94.47Z" style={{ fill: '#D1F2F9' }}></path>
          </svg>
        </div>
      </section>

      <footer className="py-20 px-6 border-t relative overflow-hidden" style={{ backgroundColor: '#D1F2F9', borderColor: 'rgba(9, 108, 185, 0.08)' }}>
        {/* Decorative Top Line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#096cb9]/15 to-transparent" />
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          <div className="flex items-center gap-6">
            <div className="p-2 rounded-xl bg-white/50 backdrop-blur-sm border border-[#096cb9]/10 shadow-sm">
              <MaculaLogo size={48} />
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black tracking-tighter text-[#096cb9]" style={{ fontFamily: 'Inter, sans-serif' }}>
                MacuLa
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#096cb9]/60">© 2026 Obsidian Root</span>
            </div>
          </div>
          
          <div className="flex flex-col md:items-end gap-5">
            <div className="flex items-center gap-4 px-6 py-3 rounded-full bg-white/80 border border-[#096cb9]/10 backdrop-blur-md shadow-sm">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="text-[11px] font-black uppercase tracking-[0.15em] text-[#096cb9]">System Status: Live Sync</span>
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#096cb9]/40 hidden sm:block">Intelligent Emergency Medical Platform</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
