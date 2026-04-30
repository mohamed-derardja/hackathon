import { PatientFlowData, TriageDistribution, ResponseTimeData, WeeklyTrendData } from '@/types';

export const patientFlowData: PatientFlowData[] = [
  { hour: '00:00', admissions: 2, discharges: 1, emergency: 1 },
  { hour: '02:00', admissions: 1, discharges: 0, emergency: 0 },
  { hour: '04:00', admissions: 3, discharges: 1, emergency: 2 },
  { hour: '06:00', admissions: 5, discharges: 2, emergency: 3 },
  { hour: '08:00', admissions: 8, discharges: 3, emergency: 4 },
  { hour: '10:00', admissions: 12, discharges: 5, emergency: 6 },
  { hour: '12:00', admissions: 10, discharges: 7, emergency: 3 },
  { hour: '14:00', admissions: 7, discharges: 6, emergency: 2 },
  { hour: '16:00', admissions: 6, discharges: 4, emergency: 2 },
  { hour: '18:00', admissions: 9, discharges: 3, emergency: 5 },
  { hour: '20:00', admissions: 5, discharges: 2, emergency: 3 },
  { hour: '22:00', admissions: 3, discharges: 1, emergency: 1 },
];

export const triageDistribution: TriageDistribution[] = [
  { name: 'Critical', value: 6, color: '#ff2d55' },
  { name: 'Severe', value: 4, color: '#ffb800' },
  { name: 'Moderate', value: 3, color: '#00d4ff' },
  { name: 'Stable', value: 2, color: '#00ff88' },
];

export const responseTimeData: ResponseTimeData[] = [
  { category: 'Critical', avgMinutes: 2.3, target: 3 },
  { category: 'Severe', avgMinutes: 8.1, target: 10 },
  { category: 'Moderate', avgMinutes: 22.5, target: 30 },
  { category: 'Stable', avgMinutes: 45.2, target: 60 },
];

export const weeklyTrendData: WeeklyTrendData[] = [
  { week: 'Week 1', patients: 142, emergencies: 28, resolved: 26 },
  { week: 'Week 2', patients: 158, emergencies: 35, resolved: 33 },
  { week: 'Week 3', patients: 134, emergencies: 22, resolved: 22 },
  { week: 'Week 4', patients: 167, emergencies: 41, resolved: 38 },
];

export const dashboardStats = {
  totalPatients: 15,
  criticalPatients: 6,
  activeEmergencies: 3,
  bedOccupancy: 87,
  avgResponseTime: 4.2,
  resolvedToday: 12,
  pendingDischarges: 3,
  staffOnDuty: 24,
};
