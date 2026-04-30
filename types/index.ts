export type UrgencyLevel = 'critical' | 'severe' | 'moderate' | 'stable';

export interface VitalSigns {
  heartRate: number;
  bloodPressure: string;
  oxygenSaturation: number;
  temperature: number;
  respiratoryRate: number;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F';
  roomNumber: string;
  condition: string;
  urgency: UrgencyLevel;
  vitals: VitalSigns;
  allergies: string[];
  medicalHistory: string[];
  admittedAt: string;
  attendingDoctor: string;
}

export interface EmergencyEvent {
  time: string;
  description: string;
  status: 'pending' | 'in-progress' | 'resolved';
}

export interface Emergency {
  id: string;
  type: string;
  location: string;
  severity: UrgencyLevel;
  patientId: string;
  patientName: string;
  assignedTeam: string[];
  startedAt: string;
  timeline: EmergencyEvent[];
  status: 'active' | 'resolved';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  isOnline: boolean;
  avatar: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isUrgent?: boolean;
}

export interface DiagnosticFinding {
  label: string;
  value: string;
  severity: 'normal' | 'warning' | 'critical';
}

export interface DiagnosticResult {
  id: string;
  patientId: string;
  patientName: string;
  condition: string;
  confidence: number;
  findings: DiagnosticFinding[];
  recommendation: string;
  analyzedAt: string;
  aiModel: string;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
  badge?: number;
}

export interface PatientFlowData {
  hour: string;
  admissions: number;
  discharges: number;
  emergency: number;
}

export interface TriageDistribution {
  name: string;
  value: number;
  color: string;
}

export interface ResponseTimeData {
  category: string;
  avgMinutes: number;
  target: number;
}

export interface WeeklyTrendData {
  week: string;
  patients: number;
  emergencies: number;
  resolved: number;
}
