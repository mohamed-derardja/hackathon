'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';
import { DecryptedPasswordInput } from '@/components/ui/DecryptedPasswordInput';
import { MaculaLogo } from '@/components/ui/MaculaLogo';
import {
  Activity, Stethoscope, User, ShieldCheck,
  ArrowRight, Mail, Building, Sun, Moon
} from 'lucide-react';
import Link from 'next/link';

type Role = 'doctor' | 'patient' | 'staff';

const roles: { id: Role; label: string; icon: typeof Stethoscope; description: string; color: string; bg: string }[] = [
  {
    id: 'doctor',
    label: 'Doctor',
    icon: Stethoscope,
    description: 'Clinical access & diagnostics',
    color: 'text-[#F47C62]',
    bg: 'bg-[#F47C62]/10',
  },
  {
    id: 'patient',
    label: 'Patient',
    icon: User,
    description: 'Personal records & appointments',
    color: 'text-[#166564]',
    bg: 'bg-[#D4ECE8]',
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

export default function RegisterPage() {
  const [selectedRole, setSelectedRole] = useState<Role>('doctor');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [hospitalId, setHospitalId] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    setIsLoading(false);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen animate-mesh flex flex-col relative overflow-hidden transition-colors duration-500 bg-[var(--bg-main)]" style={{ perspective: '1000px' }}>
      
      {/* Interactive 3D Background Geometry */}
      <div className="absolute inset-0 z-0 pointer-events-none transition-colors duration-700" style={{
        backgroundColor: showPassword ? '#050A0F' : 'transparent' // Turns dark when exposed
      }}>
        
        {/* Converging Orbs when password focused */}
        <motion.div 
          animate={{ 
            y: isPasswordFocused ? 100 : [0, 20, 0], 
            x: isPasswordFocused ? -100 : 0,
            scale: isPasswordFocused ? 0.8 : 1,
            opacity: showPassword ? 0 : [0.3, 0.6, 0.3], // Hide orbs in X-Ray mode
          }} 
          transition={{ duration: isPasswordFocused ? 0.8 : 7, ease: "easeInOut" }}
          className="absolute top-[20%] left-[20%] w-64 h-64 rounded-full bg-[#F47C62] blur-[100px]"
        />
        <motion.div 
          animate={{ 
            y: isPasswordFocused ? -100 : [0, -40, 0], 
            x: isPasswordFocused ? 100 : 0,
            scale: isPasswordFocused ? 0.8 : 1,
            opacity: showPassword ? 0 : [0.2, 0.5, 0.2],
          }} 
          transition={{ duration: isPasswordFocused ? 0.8 : 9, ease: "easeInOut" }}
          className="absolute bottom-[10%] right-[10%] w-80 h-80 rounded-full bg-[var(--light-mint)] blur-[120px]"
        />
        
        {/* THE BIO-SCANNER EFFECT (Activates on showPassword) */}
        <AnimatePresence>
          {showPassword && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
              className="absolute inset-0 z-0"
            >
              {/* Massive DECRYPTED Text with Glitch effect */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden mix-blend-overlay">
                <motion.span 
                  initial={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
                  animate={{ scale: 1, opacity: 0.08, filter: 'blur(0px)' }}
                  className="text-[18vw] font-black text-cyan-400 whitespace-nowrap tracking-[0.2em] uppercase font-mono"
                >
                  DECRYPTED
                </motion.span>
              </div>

              {/* Bio-Metric / Security Grid */}
              <div className="absolute inset-0 opacity-30" style={{
                backgroundImage: 'radial-gradient(circle at center, transparent 0%, #050A0F 100%), linear-gradient(rgba(0, 212, 255, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.15) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 30px 30px, 30px 30px'
              }} />

              {/* Advanced Sweeping Scanner Line */}
              <motion.div
                initial={{ top: '-10%', opacity: 0 }}
                animate={{ top: '110%', opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_30px_10px_rgba(34,211,238,0.4)] z-50 flex items-center justify-center"
              >
                <div className="w-1/2 h-full bg-white blur-[2px]" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating User/Registration Icons */}
        {[User, Building, User, Building].map((Icon, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: isPasswordFocused ? (i % 2 === 0 ? -100 : 100) : [0, Math.random() * 60 - 30, 0], 
              rotateX: showPassword ? 360 : (isPasswordFocused ? 45 : 0),
              rotateY: isPasswordFocused ? (password.length * 15) : 0,
              scale: isPasswordFocused ? 1.5 : (1 + Math.random() * 1.5),
              opacity: showPassword ? 0.8 : (isPasswordFocused ? 0.2 : 0.1),
              color: showPassword ? '#22d3ee' : 'var(--accent-coral)' // Turn bright cyan in X-Ray
            }}
            transition={{ 
              duration: isPasswordFocused ? 0.5 : (14 + Math.random() * 8), 
              ease: "easeInOut"
            }}
            className="absolute"
            style={{
              top: `${15 + Math.random() * 70}%`,
              left: `${15 + Math.random() * 70}%`,
            }}
          >
            <Icon className="w-16 h-16" />
          </motion.div>
        ))}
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
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            rotateX: isPasswordFocused && !showPassword ? 5 : 0,
            rotateY: isPasswordFocused && !showPassword ? -5 : 0,
            scale: isPasswordFocused ? 1.02 : 1
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="w-full max-w-[500px] relative z-20"
        >
          <div className="card border relative overflow-hidden transition-all duration-500" style={{
            backgroundColor: showPassword ? 'rgba(3, 16, 21, 0.85)' : 'var(--bg-card)',
            borderColor: showPassword ? 'rgba(34, 211, 238, 0.5)' : 'var(--border-light)',
            boxShadow: showPassword 
              ? '0 0 50px rgba(34, 211, 238, 0.15), inset 0 0 20px rgba(34, 211, 238, 0.1)' 
              : (isPasswordFocused ? '0 30px 60px rgba(244, 124, 98, 0.15)' : 'var(--shadow-soft)'),
            backdropFilter: showPassword ? 'blur(20px)' : 'none'
          }}>
            
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className={`text-3xl font-bold mb-2 transition-colors duration-500 ${showPassword ? 'text-cyan-400' : 'text-[var(--text-main)]'}`} style={{ fontFamily: 'Inter, sans-serif' }}>Create Account</h1>
              <p className={`text-sm transition-colors duration-500 ${showPassword ? 'text-cyan-400/60' : 'text-[var(--text-muted)]'}`}>Join the MacuLa network.</p>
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
                    <span className={`text-[11px] font-semibold ${isSelected ? role.color : 'text-[var(--text-muted)]'}`}>
                      {role.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Form */}
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-1">
                <label className={`text-sm font-semibold ml-1 transition-colors ${showPassword ? 'text-cyan-400' : 'text-[var(--text-main)]'}`}>Full Name</label>
                <div className="relative">
                  <User className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${showPassword ? 'text-cyan-500' : 'text-[var(--text-muted)]'}`} />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`input-themed w-full pl-11 transition-all ${showPassword ? 'bg-cyan-950/30 border-cyan-500/30 text-cyan-300 placeholder-cyan-800 focus:ring-cyan-500 focus:border-cyan-500' : ''}`}
                    placeholder={selectedRole === 'doctor' ? "Dr. Sarah Smith" : "Sarah Smith"}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className={`text-sm font-semibold ml-1 transition-colors ${showPassword ? 'text-cyan-400' : 'text-[var(--text-main)]'}`}>Email Address</label>
                <div className="relative">
                  <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${showPassword ? 'text-cyan-500' : 'text-[var(--text-muted)]'}`} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`input-themed w-full pl-11 transition-all ${showPassword ? 'bg-cyan-950/30 border-cyan-500/30 text-cyan-300 placeholder-cyan-800 focus:ring-cyan-500 focus:border-cyan-500' : ''}`}
                    placeholder="sarah@example.com"
                  />
                </div>
              </div>

              {selectedRole !== 'patient' && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-1">
                  <label className={`text-sm font-semibold ml-1 transition-colors ${showPassword ? 'text-cyan-400' : 'text-[var(--text-main)]'}`}>Hospital ID</label>
                  <div className="relative">
                    <Building className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${showPassword ? 'text-cyan-500' : 'text-[var(--text-muted)]'}`} />
                    <input
                      type="text"
                      required
                      value={hospitalId}
                      onChange={(e) => setHospitalId(e.target.value)}
                      className={`input-themed w-full pl-11 transition-all ${showPassword ? 'bg-cyan-950/30 border-cyan-500/30 text-cyan-300 placeholder-cyan-800 focus:ring-cyan-500 focus:border-cyan-500' : ''}`}
                      placeholder="HOSP-XXX-XXXX"
                    />
                  </div>
                </motion.div>
              )}

              <div className="space-y-1">
                <label className={`text-sm font-semibold ml-1 transition-colors ${showPassword ? 'text-cyan-400' : 'text-[var(--text-main)]'}`}>Password</label>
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
                className={`w-full py-4 rounded-xl text-base mt-6 flex items-center justify-center font-bold text-white transition-all duration-300 ${showPassword ? 'bg-cyan-600 hover:bg-cyan-500 shadow-[0_0_20px_rgba(8,145,178,0.4)] border border-cyan-400/30' : 'btn btn-primary'}`}
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Create Account <ArrowRight className="w-4 h-4 ml-2" /></>
                )}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm text-[var(--text-muted)]">
                Already have an account?{' '}
                <Link href="/login" className="font-bold text-[var(--primary-teal)] hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
