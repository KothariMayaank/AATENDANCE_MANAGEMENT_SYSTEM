import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAttendance } from '../context/AttendanceContext';
import { format, addDays, subDays, isSameDay } from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Search, Check, X, Clock, AlertCircle, UserPlus, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { AttendanceStatus } from '../types';

export default function ClassDetails() {
  const { classId } = useParams<{ classId: string }>();
  const navigate = useNavigate();
  const { classes, students, records, markAttendance, updateClassStudents } = useAttendance();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [manageSearch, setManageSearch] = useState('');

  const currentClass = classes.find(c => c.id === classId);

  if (!currentClass) {
    return <div className="p-8 text-center">Class not found</div>;
  }

  const classStudents = useMemo(() => {
    return students.filter(s => currentClass.students.includes(s.id));
  }, [students, currentClass]);

  const filteredStudents = useMemo(() => {
    return classStudents.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rollNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [classStudents, searchQuery]);

  const getStatus = (studentId: string) => {
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const record = records.find(r => 
      r.classId === classId && 
      r.studentId === studentId && 
      r.date === dateStr
    );
    return record?.status;
  };

  const handleMark = (studentId: string, status: AttendanceStatus) => {
    setIsSubmitted(false); // Reset submitted state on change
    markAttendance(classId!, studentId, format(selectedDate, 'yyyy-MM-dd'), status);
  };

  const toggleStudentEnrollment = async (studentId: string) => {
    const isEnrolled = currentClass.students.includes(studentId);
    let newStudentIds: string[];
    
    if (isEnrolled) {
      newStudentIds = currentClass.students.filter(id => id !== studentId);
    } else {
      newStudentIds = [...currentClass.students, studentId];
    }
    
    await updateClassStudents(classId!, newStudentIds);
  };

  const handleSubmitAttendance = () => {
    setIsSubmitted(true);
    // Scroll to top or show toast
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stats = useMemo(() => {
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const dayRecords = records.filter(r => r.classId === classId && r.date === dateStr);
    
    return {
      present: dayRecords.filter(r => r.status === 'present').length,
      absent: dayRecords.filter(r => r.status === 'absent').length,
      late: dayRecords.filter(r => r.status === 'late').length,
      excused: dayRecords.filter(r => r.status === 'excused').length,
      unmarked: classStudents.length - dayRecords.length,
      total: classStudents.length
    };
  }, [records, classId, selectedDate, classStudents]);

  return (
    <div className="space-y-6">
      {/* Success Banner */}
      {isSubmitted && (
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-emerald-900 font-bold">Attendance Submitted!</h3>
            <p className="text-emerald-700 text-sm">Attendance for {format(selectedDate, 'MMMM dd')} has been successfully recorded.</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <button 
            onClick={() => navigate('/classes')}
            className="text-sm text-gray-500 hover:text-gray-900 mb-1 flex items-center"
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Classes
          </button>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{currentClass.name}</h1>
            <button 
              onClick={() => setIsManageModalOpen(true)}
              className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
              title="Manage Students"
            >
              <UserPlus className="w-4 h-4" />
              Manage Students
            </button>
          </div>
          <p className="text-gray-500 text-sm">{currentClass.schedule} • {currentClass.teacher}</p>
        </div>

        <div className="flex items-center bg-white rounded-lg border border-gray-200 shadow-sm p-1">
          <button 
            onClick={() => {
              setSelectedDate(prev => subDays(prev, 1));
              setIsSubmitted(false);
            }}
            className="p-2 hover:bg-gray-100 rounded-md text-gray-600"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center px-4 font-medium text-gray-900 min-w-[140px] justify-center">
            <CalendarIcon className="w-4 h-4 mr-2 text-gray-500" />
            {format(selectedDate, 'MMM dd, yyyy')}
          </div>
          <button 
            onClick={() => {
              setSelectedDate(prev => addDays(prev, 1));
              setIsSubmitted(false);
            }}
            className="p-2 hover:bg-gray-100 rounded-md text-gray-600"
            disabled={isSameDay(selectedDate, new Date())}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Stats and Mark All */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="bg-white border border-gray-200 px-4 py-2 rounded-lg flex items-center gap-4 text-sm font-medium">
             <div className="flex items-center gap-1.5">
               <div className="w-2 h-2 rounded-full bg-green-500" />
               <span className="text-gray-600">{stats.present}</span>
             </div>
             <div className="flex items-center gap-1.5">
               <div className="w-2 h-2 rounded-full bg-red-500" />
               <span className="text-gray-600">{stats.absent}</span>
             </div>
             <div className="flex items-center gap-1.5">
               <div className="w-2 h-2 rounded-full bg-yellow-500" />
               <span className="text-gray-600">{stats.late}</span>
             </div>
             <div className="flex items-center gap-1.5 text-gray-400">
               <span>/ {stats.total} Total</span>
             </div>
          </div>
        </div>

        <button
          onClick={() => {
            classStudents.forEach(student => {
              handleMark(student.id, 'present');
            });
          }}
          className="flex items-center justify-center gap-2 px-6 py-2 bg-white border border-indigo-200 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors text-sm font-bold w-full sm:w-auto"
        >
          <Check className="w-4 h-4" />
          Mark All Present
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input 
          type="text" 
          placeholder="Search students in this class..." 
          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Student List */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Student</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Roll No</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student) => {
                const status = getStatus(student.id);
                return (
                  <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0 rounded-full bg-gray-200 overflow-hidden">
                          <img className="h-10 w-10 object-cover" src={student.avatar} alt="" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{student.name}</div>
                          <div className="text-xs text-gray-500">{student.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                      {student.rollNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className={cn(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
                        !status && "bg-gray-100 text-gray-800",
                        status === 'present' && "bg-green-100 text-green-800",
                        status === 'absent' && "bg-red-100 text-red-800",
                        status === 'late' && "bg-yellow-100 text-yellow-800",
                        status === 'excused' && "bg-blue-100 text-blue-800",
                      )}>
                        {status || 'Unmarked'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-2">
                        <StatusButton 
                          active={status === 'present'} 
                          onClick={() => handleMark(student.id, 'present')}
                          color="green"
                          icon={Check}
                          label="Present"
                        />
                        <StatusButton 
                          active={status === 'absent'} 
                          onClick={() => handleMark(student.id, 'absent')}
                          color="red"
                          icon={X}
                          label="Absent"
                        />
                        <StatusButton 
                          active={status === 'late'} 
                          onClick={() => handleMark(student.id, 'late')}
                          color="yellow"
                          icon={Clock}
                          label="Late"
                        />
                        <StatusButton 
                          active={status === 'excused'} 
                          onClick={() => handleMark(student.id, 'excused')}
                          color="blue"
                          icon={AlertCircle}
                          label="Excused"
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filteredStudents.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
               <Users className="w-8 h-8" />
            </div>
            <p className="text-gray-500 font-medium">No students enrolled yet.</p>
            <button 
              onClick={() => setIsManageModalOpen(true)}
              className="mt-2 text-indigo-600 text-sm font-bold hover:underline"
            >
              Enroll students now
            </button>
          </div>
        )}
      </div>

      {/* Submit Button Section */}
      <div className="flex items-center justify-center pt-6 pb-12">
        <button
          onClick={handleSubmitAttendance}
          disabled={stats.total === 0}
          className="flex items-center gap-3 px-12 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed text-lg font-bold"
        >
          <CheckCircle2 className="w-6 h-6" />
          Submit Final Attendance
        </button>
      </div>

      {/* Manage Students Modal */}
      {isManageModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Manage Students</h3>
                <p className="text-sm text-gray-500">Enroll or remove students from {currentClass.name}</p>
              </div>
              <button onClick={() => setIsManageModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white rounded-lg transition-all">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 border-b border-gray-100">
               <div className="relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                 <input 
                   type="text" 
                   placeholder="Search all students..." 
                   className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                   value={manageSearch}
                   onChange={(e) => setManageSearch(e.target.value)}
                 />
               </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2">
               <div className="grid grid-cols-1 gap-1">
                 {students
                   .filter(s => s.name.toLowerCase().includes(manageSearch.toLowerCase()))
                   .map(student => {
                     const isEnrolled = currentClass.students.includes(student.id);
                     return (
                       <button
                         key={student.id}
                         onClick={() => toggleStudentEnrollment(student.id)}
                         className={cn(
                           "flex items-center justify-between p-3 rounded-xl transition-all text-left",
                           isEnrolled ? "bg-indigo-50 text-indigo-700" : "hover:bg-gray-50 text-gray-600"
                         )}
                       >
                         <div className="flex items-center gap-3">
                            <img src={student.avatar} className="w-10 h-10 rounded-full border border-gray-200" alt="" />
                            <div>
                               <p className="font-bold text-sm">{student.name}</p>
                               <p className="text-xs opacity-70">{student.rollNumber}</p>
                            </div>
                         </div>
                         <div className={cn(
                           "w-6 h-6 rounded-full flex items-center justify-center border transition-all",
                           isEnrolled ? "bg-indigo-600 border-indigo-600 text-white" : "border-gray-300"
                         )}>
                           {isEnrolled && <Check className="w-4 h-4" />}
                         </div>
                       </button>
                     );
                   })}
               </div>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex justify-end">
               <button 
                 onClick={() => setIsManageModalOpen(false)}
                 className="px-8 py-2 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors"
               >
                 Done
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusButton({ active, onClick, color, icon: Icon, label }: { active: boolean; onClick: () => void; color: 'green' | 'red' | 'yellow' | 'blue'; icon: any; label: string }) {
  const colorStyles = {
    green: "hover:bg-green-50 hover:text-green-600 hover:border-green-200",
    red: "hover:bg-red-50 hover:text-red-600 hover:border-red-200",
    yellow: "hover:bg-yellow-50 hover:text-yellow-600 hover:border-yellow-200",
    blue: "hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200",
  };

  const activeStyles = {
    green: "bg-green-50 text-green-600 border-green-200 ring-1 ring-green-200",
    red: "bg-red-50 text-red-600 border-red-200 ring-1 ring-red-200",
    yellow: "bg-yellow-50 text-yellow-600 border-yellow-200 ring-1 ring-yellow-200",
    blue: "bg-blue-50 text-blue-600 border-blue-200 ring-1 ring-blue-200",
  };

  return (
    <button
      onClick={onClick}
      title={label}
      className={cn(
        "p-2 rounded-lg border border-transparent transition-all duration-200 text-gray-400",
        colorStyles[color],
        active && activeStyles[color]
      )}
    >
      <Icon className="w-4 h-4" />
    </button>
  );
}

// Add missing Users icon import for empty state
function Users(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}
