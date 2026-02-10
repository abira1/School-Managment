
import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Users, 
  GraduationCap, 
  UserPlus, 
  MoreVertical, 
  X, 
  Check, 
  ChevronRight,
  School,
  Briefcase,
  LayoutGrid,
  Settings2,
  Filter,
  UserCheck
} from 'lucide-react';
import { User, UserRole } from '../types';

interface ClassManagementProps {
  user: User;
  lang: 'EN' | 'BN';
}

interface ClassEntry {
  id: string;
  name: string;
  section: string;
  shift: string;
  studentsCount: number;
  teacherId?: string;
  teacherName?: string;
}

const MOCK_TEACHERS = [
  { id: 'T401', name: 'Anisur Zaman', subject: 'Physics' },
  { id: 'T402', name: 'Rafiqul Islam', subject: 'Mathematics' },
  { id: 'T403', name: 'Sultana Ahmed', subject: 'Biology' },
  { id: 'T404', name: 'Mizanur Rahman', subject: 'Chemistry' },
];

const INITIAL_CLASSES: ClassEntry[] = [
  { id: 'C9S', name: 'Class 9', section: 'Science', shift: 'Morning', studentsCount: 45, teacherId: 'T401', teacherName: 'Anisur Zaman' },
  { id: 'C9C', name: 'Class 9', section: 'Commerce', shift: 'Morning', studentsCount: 38, teacherId: 'T402', teacherName: 'Rafiqul Islam' },
  { id: 'C10S', name: 'Class 10', section: 'Science', shift: 'Day', studentsCount: 42, teacherId: 'T403', teacherName: 'Sultana Ahmed' },
];

const ClassManagement: React.FC<ClassManagementProps> = ({ user, lang }) => {
  const [classes, setClasses] = useState<ClassEntry[]>(INITIAL_CLASSES);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [newClass, setNewClass] = useState({
    name: 'Class 9',
    section: '',
    shift: 'Morning',
    teacherId: ''
  });

  const [newStudent, setNewStudent] = useState({
    name: '',
    roll: '',
    classId: '',
    section: '',
    teacherId: ''
  });

  const t = {
    EN: {
      title: 'Class & Batch Management',
      sub: 'Create new academic sections and assign class lead teachers.',
      create: 'Create New Class',
      addStudent: 'Add Student',
      search: 'Search by class or section...',
      className: 'Class Name',
      section: 'Section / Stream',
      shift: 'Shift',
      teacher: 'Assign Lead Teacher',
      cancel: 'Cancel',
      confirm: 'Confirm Creation',
      confirmAdd: 'Register Student',
      students: 'Students',
      assigned: 'Assigned Teacher',
      unassigned: 'Unassigned',
      actions: 'Actions',
      morning: 'Morning',
      day: 'Day',
      night: 'Night',
      studentName: 'Full Name',
      rollNum: 'Roll Number',
      targetClass: 'Select Target Class'
    },
    BN: {
      title: 'ক্লাস ও ব্যাচ ম্যানেজমেন্ট',
      sub: 'নতুন একাডেমিক সেকশন তৈরি করুন এবং ক্লাস লিড টিচার নিযুক্ত করুন।',
      create: 'নতুন ক্লাস তৈরি করুন',
      addStudent: 'শিক্ষার্থী যোগ করুন',
      search: 'ক্লাস বা সেকশন দিয়ে খুঁজুন...',
      className: 'ক্লাসের নাম',
      section: 'সেকশন / বিভাগ',
      shift: 'শিফট',
      teacher: 'লিড টিচার নিযুক্ত করুন',
      cancel: 'বাতিল',
      confirm: 'তৈরি নিশ্চিত করুন',
      confirmAdd: 'নিবন্ধন সম্পন্ন করুন',
      students: 'শিক্ষার্থী',
      assigned: 'নিযুক্ত শিক্ষক',
      unassigned: 'অনিযুক্ত',
      actions: 'অ্যাকশন',
      morning: 'মর্নিং',
      day: 'ডে',
      night: 'নাইট',
      studentName: 'পুরো নাম',
      rollNum: 'রোল নম্বর',
      targetClass: 'টার্গেট ক্লাস নির্বাচন করুন'
    }
  }[lang];

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    const teacher = MOCK_TEACHERS.find(t => t.id === newClass.teacherId);
    const created: ClassEntry = {
      id: `C${Math.floor(Math.random() * 1000)}`,
      name: newClass.name,
      section: newClass.section,
      shift: newClass.shift,
      studentsCount: 0,
      teacherId: newClass.teacherId,
      teacherName: teacher?.name
    };
    setClasses([...classes, created]);
    setShowCreateModal(false);
    setNewClass({ name: 'Class 9', section: '', shift: 'Morning', teacherId: '' });
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would update the students list and increment class count
    setClasses(prev => prev.map(c => 
      c.id === newStudent.classId ? { ...c, studentsCount: c.studentsCount + 1 } : c
    ));
    setShowAddStudentModal(false);
    setNewStudent({ name: '', roll: '', classId: '', section: '', teacherId: '' });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-16">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 leading-tight">{t.title}</h2>
          <p className="text-slate-500 font-medium mt-1">{t.sub}</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowAddStudentModal(true)}
            className="bg-teal-500 text-white px-8 py-4 rounded-[1.5rem] font-black text-sm shadow-xl shadow-teal-500/20 hover:bg-teal-600 transition-all flex items-center gap-2"
          >
            <UserPlus size={20} /> {t.addStudent}
          </button>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="bg-slate-900 text-white px-8 py-4 rounded-[1.5rem] font-black text-sm shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition-all flex items-center gap-2"
          >
            <Plus size={20} /> {t.create}
          </button>
        </div>
      </div>

      {/* Grid of Classes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.filter(c => 
          c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
          c.section.toLowerCase().includes(searchTerm.toLowerCase())
        ).map((cls) => (
          <div key={cls.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 group hover:border-slate-300 hover:shadow-xl transition-all relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                   <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center group-hover:bg-slate-900 group-hover:text-teal-400 transition-all shadow-sm">
                      <School size={24} />
                   </div>
                   <button className="text-slate-300 hover:text-slate-900 transition-colors">
                      <MoreVertical size={20} />
                   </button>
                </div>
                
                <h4 className="text-2xl font-black text-slate-900">{cls.name}</h4>
                <div className="flex items-center gap-3 mt-1">
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{cls.section}</span>
                   <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{cls.shift} {t.shift}</span>
                </div>

                <div className="mt-8 space-y-4">
                   <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-400 shadow-sm">
                            <Users size={14} />
                         </div>
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.students}</span>
                      </div>
                      <span className="text-sm font-black text-slate-900">{cls.studentsCount}</span>
                   </div>

                   <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-400 shadow-sm">
                            <Briefcase size={14} />
                         </div>
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.assigned}</span>
                      </div>
                      <span className={`text-sm font-bold ${cls.teacherName ? 'text-slate-900' : 'text-slate-300 italic'}`}>
                        {cls.teacherName || t.unassigned}
                      </span>
                   </div>
                </div>

                <div className="mt-8 flex gap-3">
                   <button className="flex-1 py-3 bg-slate-50 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-100 hover:bg-slate-100 transition-all">
                      Edit Batch
                   </button>
                   <button className="px-3 py-3 bg-slate-50 text-slate-400 rounded-xl border border-slate-100 hover:text-slate-900 transition-all">
                      <Settings2 size={16} />
                   </button>
                </div>
             </div>
             <div className="absolute -bottom-6 -right-6 text-slate-50/50 group-hover:text-slate-100 transition-colors pointer-events-none">
                <LayoutGrid size={120} />
             </div>
          </div>
        ))}

        {/* Create CTA Card */}
        <button 
          onClick={() => setShowCreateModal(true)}
          className="bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 p-8 flex flex-col items-center justify-center group hover:border-teal-500 hover:bg-teal-50/10 transition-all min-h-[300px]"
        >
           <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 mb-4 group-hover:scale-110 group-hover:bg-teal-50 group-hover:text-teal-500 transition-all">
              <Plus size={32} />
           </div>
           <p className="text-sm font-black text-slate-400 uppercase tracking-widest group-hover:text-teal-600">{t.create}</p>
        </button>
      </div>

      {/* Create Class Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="bg-white rounded-[3rem] w-full max-w-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                 <h3 className="text-xl font-black text-slate-900">{t.create}</h3>
                 <button onClick={() => setShowCreateModal(false)} className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all">
                    <X size={20} />
                 </button>
              </div>
              <form onSubmit={handleCreateClass} className="p-10 space-y-6">
                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t.className}</label>
                       <select 
                         value={newClass.name}
                         onChange={(e) => setNewClass({...newClass, name: e.target.value})}
                         className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all"
                       >
                          {['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'].map(c => <option key={c} value={c}>{c}</option>)}
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t.shift}</label>
                       <select 
                         value={newClass.shift}
                         onChange={(e) => setNewClass({...newClass, shift: e.target.value})}
                         className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all"
                       >
                          <option value="Morning">{t.morning}</option>
                          <option value="Day">{t.day}</option>
                          <option value="Night">{t.night}</option>
                       </select>
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t.section}</label>
                    <input 
                       type="text" 
                       required
                       placeholder="e.g. Science, Arts, or Section A"
                       value={newClass.section}
                       onChange={(e) => setNewClass({...newClass, section: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all"
                    />
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t.teacher}</label>
                    <select 
                      value={newClass.teacherId}
                      onChange={(e) => setNewClass({...newClass, teacherId: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all"
                    >
                       <option value="">Select a Teacher...</option>
                       {MOCK_TEACHERS.map(t => (
                         <option key={t.id} value={t.id}>{t.name} ({t.subject})</option>
                       ))}
                    </select>
                 </div>

                 <div className="pt-6 flex gap-4">
                    <button type="button" onClick={() => setShowCreateModal(false)} className="flex-1 py-4 rounded-2xl font-bold text-slate-500 bg-slate-50 hover:bg-slate-100 transition-all">
                       {t.cancel}
                    </button>
                    <button type="submit" className="flex-1 py-4 rounded-2xl font-black text-white bg-slate-900 shadow-2xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                       <Check size={20} /> {t.confirm}
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {/* Add Student Modal */}
      {showAddStudentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="bg-white rounded-[3rem] w-full max-w-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                 <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                    <UserPlus className="text-teal-500" />
                    {t.addStudent}
                 </h3>
                 <button onClick={() => setShowAddStudentModal(false)} className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all">
                    <X size={20} />
                 </button>
              </div>
              <form onSubmit={handleAddStudent} className="p-10 space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t.studentName}</label>
                    <input 
                       type="text" 
                       required
                       placeholder="Enter full legal name"
                       value={newStudent.name}
                       onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all"
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t.rollNum}</label>
                       <input 
                          type="text" 
                          required
                          placeholder="e.g. 05"
                          value={newStudent.roll}
                          onChange={(e) => setNewStudent({...newStudent, roll: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t.targetClass}</label>
                       <select 
                         required
                         value={newStudent.classId}
                         onChange={(e) => setNewStudent({...newStudent, classId: e.target.value})}
                         className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all"
                       >
                          <option value="">Select...</option>
                          {classes.map(c => <option key={c.id} value={c.id}>{c.name} ({c.section})</option>)}
                       </select>
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t.teacher}</label>
                    <select 
                      value={newStudent.teacherId}
                      onChange={(e) => setNewStudent({...newStudent, teacherId: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all"
                    >
                       <option value="">Select a Lead Teacher...</option>
                       {MOCK_TEACHERS.map(t => (
                         <option key={t.id} value={t.id}>{t.name}</option>
                       ))}
                    </select>
                 </div>

                 <div className="pt-6 flex gap-4">
                    <button type="button" onClick={() => setShowAddStudentModal(false)} className="flex-1 py-4 rounded-2xl font-bold text-slate-500 bg-slate-50 hover:bg-slate-100 transition-all">
                       {t.cancel}
                    </button>
                    <button type="submit" className="flex-1 py-4 rounded-2xl font-black text-white bg-teal-500 shadow-2xl hover:bg-teal-600 transition-all flex items-center justify-center gap-2">
                       <UserCheck size={20} /> {t.confirmAdd}
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default ClassManagement;
