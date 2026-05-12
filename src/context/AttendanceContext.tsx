import React, { createContext, useContext, useState, useEffect } from 'react';
import { Student, ClassGroup, AttendanceRecord, AttendanceStatus } from '../types';
import api from '../lib/api';

interface AttendanceContextType {
  students: Student[];
  classes: ClassGroup[];
  records: AttendanceRecord[];
  markAttendance: (classId: string, studentId: string, date: string, status: AttendanceStatus) => Promise<void>;
  addClass: (name: string, schedule: string, teacher: string) => Promise<void>;
  addStudent: (name: string, rollNumber: string, email: string) => Promise<void>;
  deleteStudent: (id: string) => Promise<void>;
  updateClassStudents: (classId: string, studentIds: string[]) => Promise<void>;
  getClassAttendance: (classId: string, date: string) => AttendanceRecord[];
  getStudentAttendance: (studentId: string) => AttendanceRecord[];
  refreshData: () => Promise<void>;
  seedData: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const AttendanceContext = createContext<AttendanceContextType | undefined>(undefined);

export const AttendanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<ClassGroup[]>([]);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      console.log('Fetching data from backend...');
      setIsLoading(true);
      setError(null);
      const [studentsRes, classesRes, recordsRes] = await Promise.all([
        api.get('/students'),
        api.get('/classes'),
        api.get('/attendance')
      ]);
      console.log('Data fetched successfully:', { 
        students: studentsRes.data.length, 
        classes: classesRes.data.length 
      });
      setStudents(studentsRes.data);
      setClasses(classesRes.data);
      setRecords(recordsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to connect to the server. Please ensure the backend is running.');
    } finally {
      setIsLoading(false);
      console.log('Loading state set to false');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const markAttendance = async (classId: string, studentId: string, date: string, status: AttendanceStatus) => {
    try {
      const response = await api.post('/attendance', { classId, studentId, date, status });
      const newRecord = response.data;
      
      setRecords(prev => {
        const existingIndex = prev.findIndex(
          r => r.classId === classId && r.studentId === studentId && r.date === date
        );

        let newRecords = [...prev];

        if (existingIndex >= 0) {
          newRecords[existingIndex] = newRecord;
        } else {
          newRecords.push(newRecord);
        }

        return newRecords;
      });
    } catch (error) {
      console.error('Error marking attendance:', error);
      throw error;
    }
  };

  const addClass = async (name: string, schedule: string, teacher: string) => {
    try {
      const response = await api.post('/classes', { name, schedule, teacher });
      setClasses(prev => [...prev, response.data]);
    } catch (error) {
      console.error('Error creating class:', error);
      throw error;
    }
  };

  const addStudent = async (name: string, rollNumber: string, email: string) => {
    try {
      const response = await api.post('/students', { name, rollNumber, email });
      setStudents(prev => [...prev, response.data]);
    } catch (error) {
      console.error('Error creating student:', error);
      throw error;
    }
  };

  const deleteStudent = async (id: string) => {
    try {
      await api.delete(`/students/${id}`);
      setStudents(prev => prev.filter(s => s.id !== id));
      // Also cleanup local state for records and classes
      setRecords(prev => prev.filter(r => r.studentId !== id));
      setClasses(prev => prev.map(c => ({
        ...c,
        students: c.students.filter(sid => sid !== id)
      })));
    } catch (error) {
      console.error('Error deleting student:', error);
      throw error;
    }
  };

  const updateClassStudents = async (classId: string, studentIds: string[]) => {
    try {
      const response = await api.put(`/classes/${classId}/students`, { studentIds });
      const updatedClass = response.data;
      setClasses(prev => prev.map(c => c.id === classId ? updatedClass : c));
    } catch (error) {
      console.error('Error updating class students:', error);
      throw error;
    }
  };

  const getClassAttendance = (classId: string, date: string) => {
    return records.filter(r => r.classId === classId && r.date === date);
  };

  const getStudentAttendance = (studentId: string) => {
    return records.filter(r => r.studentId === studentId);
  };

  const seedData = async () => {
    try {
      await api.post('/seed');
      await fetchData();
    } catch (error) {
      console.error('Error seeding data through API, using fallback hardcoded data:', error);
      
      // Fallback hardcoded data
      const fallbackStudents: Student[] = Array.from({ length: 20 }, (_, i) => ({
        id: `s-${i + 1}`,
        name: `Student ${i + 1}`,
        rollNumber: `2024-${100 + i}`,
        email: `student${i + 1}@school.edu`,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`,
      }));

      const fallbackClasses: ClassGroup[] = [
        {
          id: 'c-1',
          name: 'Advanced Mathematics',
          schedule: 'Mon, Wed, Fri 10:00 AM',
          teacher: 'Dr. Smith',
          students: fallbackStudents.map(s => s.id),
        },
        {
          id: 'c-2',
          name: 'Physics 101',
          schedule: 'Tue, Thu 2:00 PM',
          teacher: 'Prof. Johnson',
          students: fallbackStudents.slice(0, 15).map(s => s.id),
        },
      ];

      setStudents(fallbackStudents);
      setClasses(fallbackClasses);
      setRecords([]); // Reset records for fresh start
      setError(null); // Clear any connection errors since we now have data
      
      // We don't rethrow here because we want the UI to succeed with fallback data
    }
  };

  return (
    <AttendanceContext.Provider value={{
      students,
      classes,
      records,
      markAttendance,
      addClass,
      addStudent,
      deleteStudent,
      updateClassStudents,
      getClassAttendance,
      getStudentAttendance,
      refreshData: fetchData,
      seedData,
      isLoading,
      error
    }}>
      {children}
    </AttendanceContext.Provider>
  );
};

export const useAttendance = () => {
  const context = useContext(AttendanceContext);
  if (context === undefined) {
    throw new Error('useAttendance must be used within an AttendanceProvider');
  }
  return context;
};
