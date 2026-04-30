import { NavItem } from '@/types';

export const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
  { label: 'Patients', path: '/patients', icon: 'Users', badge: 15 },
  { label: 'Triage', path: '/triage', icon: 'ClipboardList' },
  { label: 'Emergencies', path: '/emergencies', icon: 'AlertTriangle', badge: 3 },
  { label: 'Team Chat', path: '/chat', icon: 'MessageSquare', badge: 4 },
  { label: 'AI Diagnostics', path: '/diagnostics', icon: 'Brain' },
  { label: 'Analytics', path: '/analytics', icon: 'BarChart3' },
];
