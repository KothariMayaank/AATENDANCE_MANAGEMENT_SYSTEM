export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  avatar?: string;
  email: string;
}

export interface ClassGroup {
  id: string;
  name: string;
  schedule: string;
  teacher: string;
  students: string[]; // Array of student IDs
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  classId: string;
  date: string; // ISO date string YYYY-MM-DD
  status: AttendanceStatus;
  note?: string;
}

export interface Stats {
  totalStudents: number;
  averageAttendance: number;
  totalClasses: number;
}
