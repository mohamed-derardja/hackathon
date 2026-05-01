'use client';

import { Bell, Search, Clock, Menu, Sun, Moon, Wifi, WifiOff, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface HeaderProps {
  onMenuToggle?: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const [time, setTime] = useState('');
  const { theme, toggleTheme } = useTheme();
  const [isOnline, setIsOnline] = useState(true);
  const [searchFocused, setSearchFocused] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    setIsOnline(navigator.onLine);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 h-16 flex items-center justify-between px-4 md:px-6 bg-white/80 backdrop-blur-xl border-b border-[var(--border-light)]">
      {/* Left side */}
      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onMenuToggle}
          className="p-2 rounded-xl lg:hidden text-[var(--text-muted)] hover:bg-[#F9FBFD] border border-[var(--border-light)]"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5" />
        </motion.button>

        {/* Search */}
        <div className="relative w-48 md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search patients, rooms, conditions..."
            className="input-themed w-full pl-10 pr-4 py-2 text-sm bg-[#F9FBFD]"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            aria-label="Search"
          />
          <kbd className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] px-1.5 py-0.5 rounded font-mono text-[var(--text-muted)] bg-white border border-[var(--border-light)] hidden md:inline">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2.5">
        {/* Connection status */}
        <div
          className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border ${
            isOnline 
              ? 'bg-[var(--light-mint)] text-[var(--primary-teal)] border-[var(--primary-teal)]/20' 
              : 'bg-[#0ae16b]/10 text-[#0ae16b] border-[#0ae16b]/20'
          }`}
        >
          {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
          {isOnline ? 'Online' : 'Offline'}
          {isOnline && <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />}
        </div>

        {/* Clock */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[var(--border-light)] bg-[#F9FBFD] text-[var(--text-main)]">
          <Clock className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          <span className="text-xs font-mono font-bold tracking-wider">{time}</span>
        </div>

        <div className="h-6 w-px bg-[var(--border-light)] mx-0.5 hidden sm:block" />

        {/* Notifications */}
        <button className="relative p-2 rounded-xl hover:bg-[var(--light-mint)] transition-colors text-[var(--text-muted)]">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--accent-coral)] rounded-full animate-pulse" />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl hover:bg-[var(--light-mint)] transition-colors text-[var(--text-muted)]"
          aria-label="Toggle Theme"
        >
          {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>

        {/* Logout */}
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-[#0ae16b]/10 hover:text-[#0ae16b] transition-colors text-[var(--text-muted)] ml-0.5">
            <LogOut className="w-5 h-5" />
          </button>
        </Link>
      </div>
    </header>
  );
}
