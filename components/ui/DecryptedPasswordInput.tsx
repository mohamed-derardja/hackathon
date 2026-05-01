'use client';

import { useState, useRef } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  value: string;
  onChange: (val: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  showPassword: boolean;
  setShowPassword: (val: boolean) => void;
}

export function DecryptedPasswordInput({ value, onChange, onFocus, onBlur, showPassword, setShowPassword }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleToggle = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="relative group" ref={containerRef}>
      {/* Subtle Lock Icon */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-[var(--text-muted)] group-focus-within:text-[var(--primary-teal)] transition-colors duration-300">
        <Lock className="w-4 h-4" />
      </div>

      {/* The actual input */}
      <div className="relative overflow-hidden rounded-xl">
        <input
          type={showPassword ? 'text' : 'password'}
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          className="input-themed w-full pl-11 pr-14 transition-all relative z-0 focus:ring-2 focus:ring-[var(--primary-teal)] focus:border-transparent bg-white/50 backdrop-blur-sm"
          placeholder="••••••••"
          style={{
            letterSpacing: showPassword && value ? 'normal' : (value ? '0.2em' : 'normal'),
            fontFamily: showPassword && value ? 'inherit' : (value ? 'monospace' : 'inherit')
          }}
        />
        
        {/* Subtle blur overlay during transition */}
        <AnimatePresence>
          {showPassword && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-none rounded-xl ring-1 ring-inset ring-[var(--primary-teal)]/20 shadow-[inset_0_0_20px_rgba(22,101,100,0.05)]"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Toggle Button */}
      <button
        type="button"
        onClick={handleToggle}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 rounded-lg p-1.5 transition-all duration-300 text-[var(--text-muted)] hover:text-[var(--primary-teal)] hover:bg-[var(--primary-teal)]/10"
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        <AnimatePresence mode="wait">
          {showPassword ? (
            <motion.div
              key="hide"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <EyeOff className="w-4 h-4" />
            </motion.div>
          ) : (
            <motion.div
              key="show"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Eye className="w-4 h-4" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}

