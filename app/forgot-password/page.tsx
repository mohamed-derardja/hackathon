'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/ThemeProvider';
import { MaculaLogo } from '@/components/ui/MaculaLogo';
import { Sun, Moon, ArrowLeft, ShieldCheck, LifeBuoy, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

/**
 * Centered Forgot Password Page - Optimized for high-fidelity clinical aesthetic
 * Updated: 2026-05-01 (Forced Center)
 */
export default function ForgotPasswordPage() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSubmitted(true);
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

  return (
    <div className="min-h-screen w-full flex flex-col relative overflow-hidden transition-colors duration-500 bg-[var(--bg-main)] dot-grid">
      {/* Interactive Background Geometry */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none animate-mesh opacity-60" />
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
          <div className="w-[1px] h-[1px] rounded-full bg-[var(--primary-teal)] opacity-0 animate-pulse-ring-slow" style={{ animationDuration: '4s' }} />
        </div>

        {/* Digital Vital Nodes */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={`node-${i}`}
              className="absolute w-1.5 h-1.5 rounded-full bg-[var(--primary-teal)] opacity-[0.1]"
              animate={{
                y: [0, -100, 0],
                x: [0, 50, 0],
                opacity: [0.05, 0.15, 0.05],
              }}
              transition={{
                duration: 10 + Math.random() * 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Top Nav */}
      <nav className="w-full p-6 relative z-10 flex justify-between items-center max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 group">
          <MaculaLogo size={45} className="group-hover:scale-105 transition-transform" />
          <span className="text-xl font-bold tracking-tight text-[#00529C]">MacuLa</span>
        </Link>
        <button
          onClick={toggleTheme}
          className="w-10 h-10 rounded-full flex items-center justify-center transition-colors border bg-white shadow-sm hover:scale-105"
          style={{ borderColor: 'var(--border-light)', color: 'var(--primary-teal)' }}
        >
          {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>
      </nav>

      {/* Main Centered Content */}
      <div className="flex-1 w-full flex flex-col items-center justify-center p-4 relative z-10 pb-20">
        <div className="w-full max-w-[480px] flex flex-col items-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Link 
              href="/login" 
              className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--primary-teal)] hover:underline bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full border border-white/20 shadow-sm transition-all hover:scale-105"
            >
              <ArrowLeft className="w-4 h-4" /> Back to sign in
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full relative z-20"
          >
            <div className="card border relative overflow-hidden transition-all duration-500 glass-shine-container hero-glass flex flex-col p-0 shadow-2xl" style={{
              borderColor: isFocused ? 'var(--primary-teal)' : 'var(--border-light)',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
            }}>
              {/* Header */}
              <div className="p-8 border-b border-gray-100 bg-gray-50/30 backdrop-blur-md">
                <div className="flex items-center gap-2 mb-2">
                  <LifeBuoy className="w-4 h-4 text-[var(--primary-teal)]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--primary-teal)]">Support Center</span>
                </div>
                <h2 className="text-2xl font-bold text-[var(--text-main)]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  <SplitText text={isSubmitted ? "Link Sent" : "Account Recovery"} delay={0.3} />
                </h2>
                <p className="text-sm text-[var(--text-muted)] mt-1">
                  {isSubmitted ? "Please check your inbox for instructions." : "Enter your email to receive a secure recovery link."}
                </p>
              </div>

              <div className="p-8">
                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.form 
                      key="recovery-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit} 
                      className="space-y-5"
                    >
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-[var(--text-main)] ml-1 uppercase tracking-wider opacity-70">Email Address</label>
                        <div className="relative group">
                          <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${isFocused ? 'text-[var(--primary-teal)]' : 'text-[var(--text-muted)]'}`} />
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl transition-all focus:ring-2 focus:ring-[var(--primary-teal)]/20 focus:border-[var(--primary-teal)] outline-none text-sm"
                            placeholder="name@hospital.com"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isLoading || !email}
                        className="w-full py-3.5 rounded-xl text-sm flex items-center justify-center font-bold text-white transition-all duration-300 btn btn-primary hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed group"
                      >
                        {isLoading ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            Send Recovery Link 
                            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                          </>
                        )}
                      </button>

                      <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-50/50 border border-blue-100/50">
                        <ShieldCheck className="w-4 h-4 text-blue-500 shrink-0" />
                        <p className="text-[11px] text-blue-700/80 leading-relaxed font-medium">
                          Recovery links are encrypted and expire in 15 minutes.
                        </p>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="success-state"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center text-center py-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-6 relative">
                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                      </div>
                      <h3 className="text-xl font-bold text-[var(--text-main)] mb-2">Check your email</h3>
                      <p className="text-sm text-[var(--text-muted)] max-w-[300px] mb-8 leading-relaxed">
                        We've sent a secure recovery link to:<br/>
                        <span className="font-bold text-[var(--text-main)]">{email}</span>
                      </p>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="text-sm font-bold text-[var(--primary-teal)] hover:underline flex items-center gap-2"
                      >
                        <ArrowLeft className="w-4 h-4" /> Try another email
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="p-6 bg-gray-50/50 border-t border-gray-100 text-center">
                <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest opacity-60">
                  Secure Authentication Protocol
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
