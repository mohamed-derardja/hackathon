'use client';

import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { ThemeProvider } from '@/components/ThemeProvider';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="flex min-h-screen bg-[var(--bg-main)] animate-mesh relative">
        {/* Subtle dot grid for the dashboard (cleaner than EKG) */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" style={{
          backgroundImage: 'radial-gradient(var(--primary-teal) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }} />

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-[var(--primary-teal)]/20 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`
          fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out
          lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <Sidebar onNavigate={() => setSidebarOpen(false)} />
        </div>

        {/* Main content */}
        <div className="flex-1 lg:ml-64 min-w-0 relative z-10 flex flex-col">
          <Header onMenuToggle={() => setSidebarOpen(prev => !prev)} />
          <main className="p-4 md:p-6 flex-1">{children}</main>
        </div>
      </div>
    </ThemeProvider>
  );
}
