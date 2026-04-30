'use client';

import { useState, useEffect, useRef } from 'react';
import { Lock, Eye, EyeOff, Fingerprint, ShieldCheck, Scan, Unlock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  value: string;
  onChange: (val: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  showPassword: boolean;
  setShowPassword: (val: boolean) => void;
}

const chars = '!<>-_\\\\/[]{}—=+*^?#@$%&';

export function DecryptedPasswordInput({ value, onChange, onFocus, onBlur, showPassword, setShowPassword }: Props) {
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [displayValue, setDisplayValue] = useState(value);
  const [decryptProgress, setDecryptProgress] = useState(0);
  const [shieldPhase, setShieldPhase] = useState<'locked' | 'scanning' | 'unlocked'>('locked');
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync displayValue when value changes and NOT decrypting
  useEffect(() => {
    if (!isDecrypting) {
      setDisplayValue(value);
    }
  }, [value, isDecrypting]);

  useEffect(() => {
    if (showPassword) {
      setIsDecrypting(true);
      setShieldPhase('scanning');
      setDecryptProgress(0);
      let iterations = 0;
      const targetValue = value;
      const totalIterations = targetValue.length * 3;

      const interval = setInterval(() => {
        const progress = Math.min(iterations / totalIterations, 1);
        setDecryptProgress(progress);

        setDisplayValue(
          targetValue
            .split('')
            .map((char, index) => {
              if (index < iterations / 3) return char;
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );

        if (iterations >= totalIterations) {
          clearInterval(interval);
          setShieldPhase('unlocked');
          setTimeout(() => setIsDecrypting(false), 400);
        }
        iterations += 1;
      }, 25);

      return () => clearInterval(interval);
    } else {
      setDisplayValue(value);
      setIsDecrypting(false);
      setShieldPhase('locked');
      setDecryptProgress(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showPassword]);

  const handleToggle = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="relative group" ref={containerRef}>
      {/* Animated Lock/Unlock Icon */}
      <motion.div
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10"
        animate={{
          rotate: shieldPhase === 'scanning' ? [0, -10, 10, -5, 5, 0] : 0,
          scale: shieldPhase === 'scanning' ? [1, 1.2, 1] : 1,
        }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        {shieldPhase === 'unlocked' ? (
          <Unlock className="w-4 h-4 text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
        ) : shieldPhase === 'scanning' ? (
          <Scan className="w-4 h-4 text-cyan-400 animate-pulse drop-shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
        ) : (
          <Lock className={`w-4 h-4 transition-colors ${showPassword ? 'text-cyan-500' : 'text-[var(--text-muted)] group-focus-within:text-[var(--primary-teal)]'}`} />
        )}
      </motion.div>

      {/* The actual input */}
      <input
        type={showPassword ? 'text' : 'password'}
        required
        value={showPassword ? displayValue : value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        readOnly={isDecrypting}
        className={`input-themed w-full pl-11 pr-14 transition-all relative z-0 ${
          showPassword
            ? 'bg-cyan-950/30 border-cyan-500/30 text-cyan-300 placeholder-cyan-800 focus:ring-cyan-500 focus:border-cyan-500 font-mono tracking-widest'
            : ''
        }`}
        placeholder={showPassword ? '' : '••••••••'}
      />

      {/* Decryption Progress Bar */}
      <AnimatePresence>
        {isDecrypting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden rounded-b-lg z-20"
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${decryptProgress * 100}%`,
                background: 'linear-gradient(90deg, #22d3ee, #34d399, #22d3ee)',
                boxShadow: '0 0 12px rgba(34, 211, 238, 0.6)',
              }}
              transition={{ duration: 0.1 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Heartbeat ECG + Fingerprint Overlay during decryption */}
      <AnimatePresence>
        {isDecrypting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="absolute inset-0 pointer-events-none flex items-center overflow-hidden rounded-lg border border-cyan-400/60 shadow-[0_0_20px_rgba(34,211,238,0.3)] z-20 bg-cyan-950/20 backdrop-blur-[2px]"
          >
            {/* Fingerprint + Shield icons morphing */}
            <motion.div
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{
                scale: [0.3, 1.3, 1],
                opacity: [0, 1, 0.6, 0],
                rotateY: [0, 180, 360],
              }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
              className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
            >
              <div className="relative">
                <Fingerprint className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                <motion.div
                  animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                  transition={{ duration: 1, repeat: 1, ease: 'easeOut' }}
                  className="absolute inset-0 border-2 border-cyan-400 rounded-full"
                />
              </div>
            </motion.div>

            {/* Success shield at the end */}
            {decryptProgress > 0.85 && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
              >
                <ShieldCheck className="w-6 h-6 text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              </motion.div>
            )}

            {/* ECG Sweep Line */}
            <svg className="absolute w-[200%] h-full text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,1)]" preserveAspectRatio="none" viewBox="0 0 100 100">
              <motion.path
                initial={{ pathLength: 0, x: '-50%' }}
                animate={{ pathLength: 1, x: '0%' }}
                transition={{ duration: 1.2, ease: 'linear' }}
                d="M0,50 L20,50 L25,20 L30,80 L35,50 L100,50"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button with animated states */}
      <button
        type="button"
        onClick={handleToggle}
        disabled={isDecrypting}
        className={`absolute right-3 top-1/2 -translate-y-1/2 z-30 rounded-lg p-1.5 transition-all duration-300 ${
          showPassword
            ? 'text-cyan-400 hover:text-cyan-200 bg-cyan-950/60 shadow-[0_0_12px_rgba(34,211,238,0.4)] hover:shadow-[0_0_18px_rgba(34,211,238,0.6)]'
            : 'text-[var(--text-muted)] hover:text-[var(--primary-teal)] hover:bg-[var(--light-mint)]'
        } ${isDecrypting ? 'opacity-40 cursor-not-allowed' : 'opacity-100'}`}
      >
        <AnimatePresence mode="wait">
          {isDecrypting ? (
            <motion.div
              key="scanning"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Scan className="w-4 h-4 animate-pulse" />
            </motion.div>
          ) : showPassword ? (
            <motion.div
              key="hide"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <EyeOff className="w-4 h-4" />
            </motion.div>
          ) : (
            <motion.div
              key="show"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Eye className="w-4 h-4" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
