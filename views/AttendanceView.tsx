
import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  Search, 
  Filter, 
  Users, 
  CheckCircle2, 
  XCircle, 
  Save, 
  ArrowLeft,
  School,
  UserCheck,
  MoreVertical,
  Check,
  ChevronRight,
  RefreshCw,
  LayoutGrid,
  CalendarDays
} from 'lucide-react';
import { User, UserRole } from '../types';
import { MOCK_STUDENTS } from './StudentsView';

const MOCK_CLASSES = [
  { id: 'C9S', name: 'Class 9', section: 'Science', students: 45, shift: 'Morning' },
  { id: 'C9C', name: 'Class 9', section: 'Commerce', students: 38, shift: 'Morning' },
  { id: 'C10A', name: 'Class 10', section: 'Science', students: 42, shift: 'Day' },
  { id: 'C10B', name: 'Class 10', section: 'Arts', students: 30, shift: 'Day' },
];

interface AttendanceViewProps {
  user: User;
  lang: 'EN' | 'BN';
}

const AttendanceView: React.FC<AttendanceViewProps> = ({ user, lang }) => {
  const isAdmin = user.role === UserRole.ADMIN;
  const isTeacher = user.role === UserRole.TEACHER;

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [attendanceData, setAttendanceData] = useState<Record<string, 'present' | 'absent'>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const t = {
    EN: {
      title: 'Attendance Registry',
      subtitle: 'Track and manage student presence across academic batches.',
      selectClass: 'Select a Class Batch',
      date: 'Attendance Date',
      class: 'Class Batch',
      search: 'Search students...',
      present: 'Present',
      absent: 'Absent',
      markAllPresent: 'Mark All Present',
      markAllAbsent: 'Mark All Absent',
      save: 'Finalize Attendance',
      saving: 'Syncing...',
      success: 'Attendance recorded successfully!',
      roll: 'Roll',
      student: 'Student',
      status: 'Current Status',
      actions: 'Entry Actions',
      summary: 'Daily Summary',
      back: 'Back to Classes',
      studentsCount: 'Students'
    },
    BN: {
      title: 'উপস্থিতি রেজিস্ট্রি',
      subtitle: 'একাডেমিক ব্যাচগুলোতে শিক্ষার্থীদের উপস্থিতি ট্র্যাক ও পরিচালনা করুন।',
      selectClass: 'একটি ক্লাস ব্যাচ নির্বাচন করুন',
      date: 'উপস্থিতির তারিখ',
      class: 'ক্লাস ব্যাচ',
      search: 'শিক্ষার্থী খুঁজুন...',
      present: 'উপস্থিত',
      absent: 'অনুপস্থিত',
      markAllPresent: 'সবাইকে উপস্থিত করুন',
      markAllAbsent: 'সবাইকে অনুপস্থিত করুন',
      save: 'উপস্থিতি সংরক্ষণ করুন',
      saving: 'সিঙ্ক হচ্ছে...',
      success: 'উপস্থিতি সফলভাবে রেকর্ড করা হয়েছে!',
      roll: 'রোল',
      student: 'শিক্ষার্থী',
      status: 'বর্তমান অবস্থা',
      actions: 'এন্ট্রি অ্যাকশন',
      summary: 'দৈনিক সংক্ষিপ্ত বিবরণ',
      back: 'ক্লাস তালিকায় ফিরুন',
      studentsCount: 'শিক্ষার্থী'
    }
  }[lang];

  const filteredStudents = useMemo(() => {
    return MOCK_STUDENTS.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const stats = useMemo(() => {
    const presentCount = Object.values(attendanceData).filter(v => v === 'present').length;
    const absentCount = Object.values(attendanceData).filter(v => v === 'absent').length;
    const total = filteredStudents.length;
    return {
      present: presentCount,
      absent: absentCount,
      pending: total - (presentCount + absentCount)
    };
  }, [attendanceData, filteredStudents]);

  const handleStatusChange = (studentId: string, status: 'present' | 'absent') => {
    setAttendanceData(prev => ({ ...prev, [studentId]: status }));
  };

  const handleBulkAction = (status: 'present' | 'absent') => {
    const newData = { ...attendanceData };
    filteredStudents.forEach(s => {
      newData[s.id] = status;
    });
    setAttendanceData(newData);
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  // --- STEP 1: CLASS SELECTION GRID ---
  if (!selectedClassId) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h2 className="text-3xl font-black text-slate-900 leading-tight">{t.title}</h2>
          <p className="text-slate-500 font-medium mt-1">{t.selectClass}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_CLASSES.map((cls) => (
            <div 
              key={cls.id} 
              onClick={() => setSelectedClassId(cls.id)}
              className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:border-teal-300 hover:shadow-xl transition-all cursor-pointer group relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-14 h-14 bg-slate-900 text-teal-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <LayoutGrid size={28} />
                </div>
                <h4 className="text-2xl font-black text-slate-900">{cls.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{cls.section}</span>
                  <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                  <span className="text-[10px] font-black text-teal-600 uppercase tracking-widest">{cls.shift}</span>
                </div>
                
                <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users size={14} className="text-slate-300" />
                    <span className="text-sm font-bold text-slate-700">{cls.students} {t.studentsCount}</span>
                  </div>
                  <ChevronRight size={18} className="text-slate-200 group-hover:text-teal-500 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 text-slate-50 opacity-50 pointer-events-none group-hover:text-teal-50 group-hover:opacity-100 transition-all">
                <School size={160} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- STEP 2: DAILY ATTENDANCE ENTRY ---
  const activeClass = MOCK_CLASSES.find(c => c.id === selectedClassId);

  return (
    <div className="space-y-8 animate-in slide-in-from-right-8 duration-500 pb-20">
      {/* Navigation & Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <button 
            onClick={() => setSelectedClassId(null)} 
            className="flex items-center gap-2 text-slate-400 hover:text-slate-900 font-bold text-[10px] uppercase tracking-widest transition-colors mb-4"
          >
            <ArrowLeft size={16} /> {t.back}
          </button>
          <h2 className="text-3xl font-black text-slate-900 leading-tight">{t.title}</h2>
          <div className="flex items-center gap-2 text-slate-500 text-sm font-medium mt-1">
            <span>{activeClass?.name} ({activeClass?.section})</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span className="text-teal-600 font-bold">{selectedDate}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="bg-white px-5 py-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-6">
             <div className="text-center">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.present}</p>
                <p className="text-lg font-black text-teal-600">{stats.present}</p>
             </div>
             <div className="w-px h-8 bg-slate-100"></div>
             <div className="text-center">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.absent}</p>
                <p className="text-lg font-black text-rose-500">{stats.absent}</p>
             </div>
          </div>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-black text-sm shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isSaving ? <RefreshCw className="animate-spin" size={18} /> : <Save size={18} />}
            {isSaving ? t.saving : t.save}
          </button>
        </div>
      </div>

      {/* Control Panel */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t.date}</label>
            <div className="relative">
               <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-500" size={18} />
               <input 
                 type="date" 
                 value={selectedDate}
                 onChange={(e) => setSelectedDate(e.target.value)}
                 className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all"
               />
            </div>
         </div>
         <div className="space-y-2 lg:col-span-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Quick Selection</label>
            <div className="flex gap-3">
               <button 
                  onClick={() => handleBulkAction('present')}
                  className="flex-1 py-3.5 bg-teal-50 text-teal-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-teal-100 hover:bg-teal-100 transition-all flex items-center justify-center gap-2"
               >
                  <CheckCircle2 size={16} /> {t.markAllPresent}
               </button>
               <button 
                  onClick={() => handleBulkAction('absent')}
                  className="flex-1 py-3.5 bg-rose-50 text-rose-500 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-rose-100 hover:bg-rose-100 transition-all flex items-center justify-center gap-2"
               >
                  <XCircle size={16} /> {t.markAllAbsent}
               </button>
            </div>
         </div>
         <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Live Filter</label>
            <div className="relative">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
               <input 
                  type="text" 
                  placeholder={t.search} 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)} 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-12 pr-6 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all" 
               />
            </div>
         </div>
      </div>

      {/* Registry Table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead className="bg-slate-50/50">
                  <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                     <th className="py-5 px-8">{t.roll}</th>
                     <th className="py-5 px-6">{t.student}</th>
                     <th className="py-5 px-6 text-center">{t.status}</th>
                     <th className="py-5 px-8 text-right">{t.actions}</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                  {filteredStudents.map((student) => {
                     const status = attendanceData[student.id];
                     return (
                        <tr key={student.id} className="hover:bg-slate-50/30 transition-all group">
                           <td className="py-5 px-8 font-black text-slate-400">{student.roll}</td>
                           <td className="py-5 px-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 rounded-xl overflow-hidden ring-2 ring-white shadow-sm transition-transform group-hover:scale-110">
                                    <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
                                 </div>
                                 <div>
                                    <p className="font-bold text-slate-900 text-sm group-hover:text-teal-600 transition-colors">{student.name}</p>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase">{student.id}</p>
                                 </div>
                              </div>
                           </td>
                           <td className="py-5 px-6 text-center">
                              {status ? (
                                 <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                                    status === 'present' ? 'bg-teal-50 text-teal-600 border border-teal-100 shadow-sm' : 'bg-rose-50 text-rose-600 border border-rose-100 shadow-sm'
                                 }`}>
                                    {status === 'present' ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                                    {status === 'present' ? t.present : t.absent}
                                 </div>
                              ) : (
                                 <div className="w-2 h-2 rounded-full bg-slate-200 mx-auto" />
                              )}
                           </td>
                           <td className="py-5 px-8 text-right">
                              <div className="flex items-center justify-end gap-2">
                                 <button 
                                    onClick={() => handleStatusChange(student.id, 'present')}
                                    className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                       status === 'present' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20' : 'bg-slate-100 text-slate-400 hover:bg-teal-50 hover:text-teal-600'
                                    }`}
                                 >
                                    {t.present}
                                 </button>
                                 <button 
                                    onClick={() => handleStatusChange(student.id, 'absent')}
                                    className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                       status === 'absent' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'bg-slate-100 text-slate-400 hover:bg-rose-50 hover:text-rose-600'
                                    }`}
                                 >
                                    {t.absent}
                                 </button>
                              </div>
                           </td>
                        </tr>
                     );
                  })}
               </tbody>
            </table>
         </div>
      </div>

      {/* Notifications */}
      {showSuccess && (
         <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[60] animate-in slide-in-from-bottom-8">
            <div className="bg-slate-900 text-white px-8 py-4 rounded-3xl shadow-2xl flex items-center gap-3 border border-white/10">
               <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white">
                  <Check size={18} />
               </div>
               <p className="text-sm font-black uppercase tracking-widest">{t.success}</p>
            </div>
         </div>
      )}
    </div>
  );
};

export default AttendanceView;
