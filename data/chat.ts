import { ChatMessage } from '@/types';

export const chatMessages: ChatMessage[] = [
  { id: 'M001', senderId: 'T001', senderName: 'Dr. Karim Bouzid', text: 'ROSC achieved on Benali. Need cardiology consult ASAP.', timestamp: '08:38', isUrgent: true },
  { id: 'M002', senderId: 'T005', senderName: 'Nurse Amel Saidi', text: 'Cardiology team notified, ETA 5 minutes.', timestamp: '08:39' },
  { id: 'M003', senderId: 'T003', senderName: 'Dr. Rachid Taleb', text: 'ICU bed 5 is prepped for post-arrest care. Ready when you are.', timestamp: '08:41' },
  { id: 'M004', senderId: 'T002', senderName: 'Dr. Samira Boudiaf', text: 'Ziani in ER-02 responding to epinephrine. Vitals stabilizing.', timestamp: '13:16' },
  { id: 'M005', senderId: 'T007', senderName: 'Nurse Karima Ouali', text: 'Blood bank confirms 4 units O-neg ready for Hadj in ER-05.', timestamp: '11:02' },
  { id: 'M006', senderId: 'T001', senderName: 'Dr. Karim Bouzid', text: 'Mebarki ABG improving. FiO2 down to 60%. Keep monitoring.', timestamp: '09:15' },
  { id: 'M007', senderId: 'T006', senderName: 'Nurse Farid Benali', text: 'Ferhat lactate 4.2 → 2.8. Vasopressors being weaned.', timestamp: '10:30' },
  { id: 'M008', senderId: 'T003', senderName: 'Dr. Rachid Taleb', text: 'Good progress. Continue current protocol. Next labs at 12:00.', timestamp: '10:32' },
  { id: 'M009', senderId: 'T002', senderName: 'Dr. Samira Boudiaf', text: 'Mokrani chest tube output decreasing. Repeat CXR in 2 hours.', timestamp: '14:00' },
  { id: 'M010', senderId: 'T005', senderName: 'Nurse Amel Saidi', text: 'Shift change at 15:00. All critical patients briefed to night team.', timestamp: '14:45' },
];
