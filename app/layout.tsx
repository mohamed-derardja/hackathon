import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'MacuLa — Intelligent Emergency Medical Platform',
  description: 'AI-powered emergency medical management platform for smart triage, real-time team communication, diagnostic assistance, and instant patient history access.',
  keywords: ['emergency medicine', 'AI triage', 'medical platform', 'hospital management'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-themed font-sans">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
