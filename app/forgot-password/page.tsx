'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/components/ThemeProvider';
import { MaculaLogo } from '@/components/ui/MaculaLogo';
import { ArrowRight, Mail, Sun, Moon } from 'lucide-react';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1200));
    setIsLoading(false);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen animate-mesh flex flex-col relative overflow-hidden transition-colors duration-500 bg-[var(--bg-main)]" style={{ perspective: '1000px' }}>
      
      {/* Interactive Background Geometry */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        
        {/* Converging Orbs */}
        <motion.div 
          animate={{ 
            y: isFocused ? 50 : [0, -30, 0], 
            x: isFocused ? -50 : 0,
            scale: isFocused ? 0.9 : 1,
            opacity: isFocused ? 0.6 : [0.3, 0.5, 0.3],
          }} 
          transition={{ duration: isFocused ? 0.8 : 8, ease: "easeInOut", repeat: isFocused ? 0 : Infinity }}
          className="absolute top-[15%] right-[15%] w-64 h-64 rounded-full bg-[var(--light-mint)] blur-[100px]"
        />
        <motion.div 
          animate={{ 
            y: isFocused ? -50 : [0, 40, 0], 
            x: isFocused ? 50 : 0,
            scale: isFocused ? 0.9 : 1,
            opacity: isFocused ? 0.5 : [0.2, 0.4, 0.2],
          }} 
          transition={{ duration: isFocused ? 0.8 : 10, ease: "easeInOut", repeat: isFocused ? 0 : Infinity }}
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
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            scale: isFocused ? 1.02 : 1
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="w-full max-w-[450px] relative z-20"
        >
          <div className="card border relative overflow-hidden transition-all duration-500" style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: isFocused ? 'var(--primary-teal)' : 'var(--border-light)',
            boxShadow: isFocused ? '0 20px 40px rgba(22, 101, 100, 0.1)' : 'var(--shadow-soft)',
          }}>
            
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2 text-[var(--text-main)]" style={{ fontFamily: 'Inter, sans-serif' }}>Reset Password</h1>
              <p className="text-sm text-[var(--text-muted)]">
                {isSubmitted ? "Check your email for instructions." : "Enter your email to receive a reset link."}
              </p>
            </div>

            {/* Form */}
            {!isSubmitted ? (
              <form onSubmit={handleReset} className="space-y-5">
                <div className="space-y-1">
                  <label className="text-sm font-semibold ml-1 text-[var(--text-main)]">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      className="input-themed w-full pl-11 transition-all focus:ring-2 focus:ring-[var(--primary-teal)] focus:border-transparent"
                      placeholder="dr.smith@hospital.com"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !email}
                  className="w-full py-4 rounded-xl text-base mt-4 flex items-center justify-center font-bold text-white transition-all duration-300 btn btn-primary hover:shadow-[0_8px_25px_rgba(10,225,107,0.4)] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Send Reset Link <ArrowRight className="w-4 h-4 ml-2" /></>
                  )}
                </button>
              </form>
            ) : (
              <div className="flex flex-col items-center justify-center space-y-6">
                <div className="w-16 h-16 bg-green-100 dark:bg-[var(--primary-teal)]/20 rounded-full flex items-center justify-center">
                  <Mail className="w-8 h-8 text-[var(--primary-teal)]" />
                </div>
                <p className="text-center text-[var(--text-muted)]">
                  We've sent a password reset link to <span className="font-semibold text-[var(--text-main)]">{email}</span>.
                  Please check your inbox and spam folder.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-sm font-semibold text-[var(--primary-teal)] hover:underline"
                >
                  Try another email address
                </button>
              </div>
            )}

            <div className="mt-8 text-center">
              <p className="text-sm text-[var(--text-muted)]">
                Remember your password?{' '}
                <Link href="/login" className="font-bold text-[var(--accent-coral)] hover:underline">
                  Back to sign in
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
