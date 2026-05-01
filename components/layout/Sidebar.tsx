'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';
import { motion } from 'framer-motion';
import { MaculaLogo } from '@/components/ui/MaculaLogo';
import {
  LayoutDashboard, Users, AlertTriangle, MessageSquare,
  Brain, BarChart3, ClipboardList, Activity,
  FileText, LogOut, Settings, ChevronRight,
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Patients', path: '/dashboard/patients', icon: Users, badge: 15 },
  { label: 'Medical Records', path: '/dashboard/records', icon: FileText },
  { label: 'Triage', path: '/dashboard/triage', icon: ClipboardList },
  { label: 'Emergencies', path: '/dashboard/emergencies', icon: AlertTriangle, badge: 3 },
  { label: 'Team Chat', path: '/dashboard/chat', icon: MessageSquare, badge: 4 },
  { label: 'AI Diagnostics', path: '/dashboard/diagnostics', icon: Brain },
  { label: 'Analytics', path: '/dashboard/analytics', icon: BarChart3 },
];

interface SidebarProps {
  onNavigate?: () => void;
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="h-screen w-64 flex flex-col overflow-hidden bg-white border-r border-[var(--border-light)] z-20 relative">
      
      {/* Logo Area with gradient accent */}
      <div className="relative px-6 py-5 border-b border-[var(--border-light)]">
        {/* Top gradient line */}
        <div className="absolute top-0 left-6 right-6 h-[3px] rounded-b-full" style={{ background: 'linear-gradient(90deg, var(--primary-teal), var(--accent-coral))' }} />
        
        <Link href="/" className="flex items-center gap-2.5 group">
          <motion.div
            whileHover={{ scale: 1.08, rotate: -3 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <MaculaLogo size={42} className="shrink-0" />
          </motion.div>
          <div>
            <h1 className="text-[17px] font-bold tracking-tight text-[#00529C] leading-tight">MacuLa</h1>
            <p className="text-[7px] uppercase tracking-[0.2em] text-[var(--text-muted)] font-bold">Intelligent Emergency</p>
          </div>
        </Link>
      </div>

      {/* Navigation Area */}
      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto" role="navigation" aria-label="Main navigation">
        <p className="text-[9px] uppercase tracking-[0.15em] text-[var(--text-muted)] font-bold px-3 mb-3">Main Menu</p>
        {navItems.map((item) => {
          const isActive = pathname === item.path || (item.path !== '/dashboard' && pathname.startsWith(item.path));
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              href={item.path}
              onClick={onNavigate}
              aria-current={isActive ? 'page' : undefined}
            >
              <motion.div
                whileHover={{ x: 4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[var(--light-mint)] text-[var(--primary-teal)]'
                    : 'text-[var(--text-muted)] hover:bg-[#F4F9F9] hover:text-[var(--primary-teal)]'
                }`}
                style={isActive ? {
                  boxShadow: '0 2px 12px rgba(22, 101, 100, 0.12), inset 0 1px 0 rgba(255,255,255,0.5)',
                } : undefined}
              >
                {/* Active indicator bar with gradient */}
                {isActive && (
                  <motion.div
                    layoutId="sidebarActiveIndicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full"
                    style={{ background: 'linear-gradient(180deg, var(--primary-teal), var(--accent-coral))' }}
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon className={`w-[18px] h-[18px] shrink-0 transition-colors ${isActive ? 'text-[var(--primary-teal)]' : ''}`} />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={`text-[10px] font-bold min-w-[20px] text-center px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white text-[var(--primary-teal)] shadow-sm'
                        : 'bg-[var(--accent-coral)] text-white shadow-sm'
                    }`}
                  >
                    {item.badge}
                  </motion.span>
                )}
                {isActive && (
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--primary-teal)] opacity-50" />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile Area */}
      <div className="p-3 border-t border-[var(--border-light)]">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-[var(--border-light)] hover:bg-[#F4F9F9] hover:border-[var(--primary-teal)]/20 transition-all cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-full flex items-center justify-center shadow-sm" style={{ background: 'linear-gradient(135deg, var(--primary-teal), #19CAD9)' }}>
            <span className="text-white font-bold text-[10px]">Dr.</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-[var(--text-main)] truncate">Dr. S. Smith</p>
            <p className="text-[10px] text-[var(--text-muted)] truncate font-semibold">Chief of ER</p>
          </div>
          <Settings className="w-4 h-4 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.div>
      </div>
    </aside>
  );
}
