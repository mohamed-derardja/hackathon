'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';
import { DecryptedPasswordInput } from '@/components/ui/DecryptedPasswordInput';
import { MaculaLogo } from '@/components/ui/MaculaLogo';
import {
  Activity, Stethoscope, User, ShieldCheck,
  ArrowRight, Mail, Sun, Moon, Lock
} from 'lucide-react';
import Link from 'next/link';

type Role = 'doctor' | 'patient' | 'staff';

const roles: { id: Role; label: string; icon: typeof Stethoscope; description: string; color: string; bg: string }[] = [
  {
    id: 'doctor',
    label: 'Doctor',
    icon: Stethoscope,
    description: 'Clinical access & diagnostics',
    color: 'text-[#0ae16b]', // Coral
    bg: 'bg-[#0ae16b]/10',
  },
  {
    id: 'patient',
    label: 'Patient',
    icon: User,
    description: 'Personal records & appointments',
    color: 'text-[#096cb9]', // Teal
    bg: 'bg-[#D4ECE8]', // Mint
  },
  {
    id: 'staff',
    label: 'Staff',
    icon: ShieldCheck,
    description: 'Hospital administration',
    color: 'text-[#6B7B83]',
    bg: 'bg-[#E8F0F0]',
  },
];

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<Role>('doctor');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  // Parallax Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });
  const rotateX = useTransform(springY, [-300, 300], [5, -5]);
  const rotateY = useTransform(springX, [-300, 300], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    setIsLoading(false);
    router.push('/dashboard');
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      className="min-h-screen flex flex-col relative overflow-hidden transition-colors duration-500 bg-[var(--bg-main)] dot-grid"
      style={{ perspective: '1200px' }}
    >
      
      {/* Interactive Background Geometry */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Animated Mesh Gradient Background */}
        <div className="absolute inset-0 z-0 pointer-events-none animate-mesh opacity-80" />

        {/* Heartbeat Pulse Effect */}
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
          <div className="w-[1px] h-[1px] rounded-full bg-[var(--primary-teal)] opacity-0 animate-pulse-ring-slow" style={{ animationDuration: '4s' }} />
          <div className="w-[1px] h-[1px] rounded-full bg-[var(--primary-teal)] opacity-0 animate-pulse-ring-slow delay-700" style={{ animationDuration: '4s' }} />
        </div>

        {/* Digital Vital Nodes (Floating Particles) */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-[var(--primary-teal)] opacity-[0.2]"
              animate={{
                y: [0, -120, 0],
                x: [0, 80, 0],
                opacity: [0.1, 0.3, 0.1],
                scale: [1, 2, 1],
              }}
              transition={{
                duration: 8 + Math.random() * 8,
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
        
        {/* Organic Floating Bubbles */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`bubble-${i}`}
              className="absolute rounded-full"
              style={{
                width: Math.random() * 150 + 50,
                height: Math.random() * 150 + 50,
                background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.2), rgba(25, 202, 217, 0.05))',
                backdropFilter: 'blur(4px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -40, 0],
                x: [0, 30, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Converging Orbs when password focused */}
        <motion.div 
          animate={{ 
            y: isPasswordFocused ? 50 : [0, -30, 0], 
            x: isPasswordFocused ? -50 : 0,
            scale: isPasswordFocused ? 0.9 : 1,
            opacity: isPasswordFocused ? 0.6 : [0.3, 0.5, 0.3],
          }} 
          transition={{ duration: isPasswordFocused ? 0.8 : 8, ease: "easeInOut", repeat: isPasswordFocused ? 0 : Infinity }}
          className="absolute top-[15%] right-[15%] w-64 h-64 rounded-full bg-[var(--light-mint)] blur-[100px]"
        />
        <motion.div 
          animate={{ 
            y: isPasswordFocused ? -50 : [0, 40, 0], 
            x: isPasswordFocused ? 50 : 0,
            scale: isPasswordFocused ? 0.9 : 1,
            opacity: isPasswordFocused ? 0.5 : [0.2, 0.4, 0.2],
          }} 
          transition={{ duration: isPasswordFocused ? 0.8 : 10, ease: "easeInOut", repeat: isPasswordFocused ? 0 : Infinity }}
          className="absolute bottom-[10%] left-[10%] w-80 h-80 rounded-full bg-[var(--primary-teal)] blur-[120px]"
        />
      </div>

      {/* Top Nav (simplified for auth) */}
      <nav className="w-full p-6 relative z-10 flex justify-between items-center max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 group">
          <MaculaLogo size={45} className="group-hover:scale-105 transition-transform" />
          <span className="text-xl font-bold tracking-tight text-[#00529C]">MacuLa</span>
        </Link>
        <button
          onClick={toggleTheme}
          className="w-10 h-10 rounded-full flex items-center justify-center transition-colors border bg-white"
          style={{ borderColor: 'var(--border-light)', color: 'var(--primary-teal)' }}
          aria-label="Toggle Theme"
        >
          {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>
      </nav>

      {/* Main Centered Content */}
      <div className="flex-1 flex items-center justify-center p-4 relative z-10 pb-20">
        {/* 3D Tilt Wrapper for the card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            scale: isPasswordFocused ? 1.02 : 1
          }}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="w-full max-w-[450px] relative z-20"
        >
          <div className="card border relative overflow-hidden transition-all duration-500 glass-shine-container hero-glass" style={{
            borderColor: isPasswordFocused ? 'var(--primary-teal)' : 'var(--border-light)',
            boxShadow: isPasswordFocused ? '0 25px 50px rgba(9, 108, 185, 0.15)' : 'var(--shadow-soft)',
            transform: 'translateZ(20px)'
          }}>
            
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2 text-[var(--text-main)]" style={{ fontFamily: 'Inter, sans-serif' }}>
                <SplitText text="Welcome Back" delay={0.2} />
              </h1>
              <p className="text-sm text-[var(--text-muted)]">Please sign in to access your dashboard.</p>
            </div>

            {/* Role Selector */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {roles.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRole(role.id)}
                    className={`relative p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                      isSelected ? `border-[var(--primary-teal)] ${role.bg} shadow-sm` : 'border-[var(--border-light)] hover:bg-[#F9FBFD]'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isSelected ? role.color : 'text-[var(--text-muted)]'}`} />
                    <span className={`text-xs font-semibold ${isSelected ? role.color : 'text-[var(--text-muted)]'}`}>
                      {role.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1">
                <label className="text-sm font-semibold ml-1 text-[var(--text-main)]">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-themed w-full pl-11 transition-all focus:ring-2 focus:ring-[var(--primary-teal)] focus:border-transparent"
                    placeholder="dr.smith@hospital.com"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between ml-1">
                  <label className="text-sm font-semibold text-[var(--text-main)]">Password</label>
                  <Link href="/forgot-password" className="text-xs font-bold text-[var(--primary-teal)] hover:underline">Forgot?</Link>
                </div>
                <DecryptedPasswordInput
                  value={password}
                  onChange={setPassword}
                  onFocus={() => setIsPasswordFocused(true)}
                  onBlur={() => setIsPasswordFocused(false)}
                  showPassword={showPassword}
                  setShowPassword={setShowPassword}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-xl text-base mt-4 flex items-center justify-center font-bold text-white transition-all duration-300 btn btn-primary hover:shadow-[0_8px_25px_rgba(10,225,107,0.4)]"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Sign In Securely <ArrowRight className="w-4 h-4 ml-2" /></>
                )}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm text-[var(--text-muted)]">
                Don't have an account?{' '}
                <Link href="/register" className="font-bold text-[var(--accent-coral)] hover:underline">
                  Request access
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
