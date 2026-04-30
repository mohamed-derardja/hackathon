import { TeamMember, ChatMessage } from '@/types';

export const teamMembers: TeamMember[] = [
  { id: 'T001', name: 'Dr. Karim Bouzid', role: 'Emergency Physician', department: 'Emergency', isOnline: true, avatar: 'KB' },
  { id: 'T002', name: 'Dr. Samira Boudiaf', role: 'Trauma Surgeon', department: 'Surgery', isOnline: true, avatar: 'SB' },
  { id: 'T003', name: 'Dr. Rachid Taleb', role: 'Intensivist', department: 'ICU', isOnline: true, avatar: 'RT' },
  { id: 'T004', name: 'Dr. Leila Hamidi', role: 'Neurologist', department: 'Neurology', isOnline: false, avatar: 'LH' },
  { id: 'T005', name: 'Nurse Fatima Zerhouni', role: 'Head Nurse', department: 'Emergency', isOnline: true, avatar: 'FZ' },
  { id: 'T006', name: 'Nurse Yacine Belkaid', role: 'ICU Nurse', department: 'ICU', isOnline: true, avatar: 'YB' },
  { id: 'T007', name: 'Nurse Amina Kaci', role: 'ER Nurse', department: 'Emergency', isOnline: true, avatar: 'AK' },
  { id: 'T008', name: 'Dr. Nabil Messaoudi', role: 'Cardiologist', department: 'Cardiology', isOnline: false, avatar: 'NM' },
];

export const chatMessages: ChatMessage[] = [
  { id: 'M001', senderId: 'T001', senderName: 'Dr. Karim Bouzid', text: 'ROSC achieved on Benali patient. Need cardiology consult ASAP.', timestamp: '08:38', isUrgent: true },
  { id: 'M002', senderId: 'T005', senderName: 'Nurse Fatima', text: 'Crash cart restocked in ER-01. Defib charged and ready.', timestamp: '08:40' },
  { id: 'M003', senderId: 'T003', senderName: 'Dr. Rachid Taleb', text: 'ICU bed 5 available for post-arrest care. Ventilator prepped.', timestamp: '08:42' },
  { id: 'M004', senderId: 'T002', senderName: 'Dr. Samira Boudiaf', text: 'Ziani in ER-02 responding to epinephrine. Vitals stabilizing.', timestamp: '13:16' },
  { id: 'M005', senderId: 'T007', senderName: 'Nurse Amina', text: 'Blood bank notified for Hadj (P004). 4 units O-neg on standby.', timestamp: '11:00', isUrgent: true },
  { id: 'M006', senderId: 'T006', senderName: 'Nurse Yacine', text: 'Ferhat lactate down to 3.2 from 6.8. Vasopressors being weaned.', timestamp: '09:15' },
  { id: 'M007', senderId: 'T001', senderName: 'Dr. Karim Bouzid', text: 'Requesting portable chest X-ray for Mokrani in ER-09.', timestamp: '12:50' },
  { id: 'M008', senderId: 'T004', senderName: 'Dr. Leila Hamidi', text: 'CT angiogram results for Cherif show MCA occlusion. Activating stroke protocol.', timestamp: '06:45', isUrgent: true },
];
