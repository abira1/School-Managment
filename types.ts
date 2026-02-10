
export enum UserRole {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar?: string;
  class?: string;
  roll?: string;
}

export interface Result {
  subject: string;
  marks: number;
  grade: string;
  comment: string;
  date: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  month: string;
  status: 'Paid' | 'Pending';
  date: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  isUrgent: boolean;
}

export interface StudentProfile extends User {
  attendance: number;
  feesPaid: number;
  totalFees: number;
  results: Result[];
}
