
import React, { useState } from 'react';
import { 
  Save, 
  Search, 
  ChevronDown, 
  Check, 
  AlertCircle, 
  RefreshCw, 
  CheckCircle2, 
  Send, 
  X, 
  AlertTriangle, 
  UserCircle, 
  ArrowLeft, 
  ClipboardCheck,
  LayoutGrid,
  Clock,
  ShieldCheck,
  User as UserIcon,
  FileText,
  ChevronRight,
  Eye,
  EyeOff,
  GraduationCap,
  BookOpen,
  CloudUpload,
  FileEdit,
  MessageSquare,
  Lock,
  CalendarDays,
  FileBarChart
} from 'lucide-react';
import { User, UserRole } from '../types';

interface GradebookProps {
  user: User;
  lang: 'EN' | 'BN';
}

interface StudentGradingState {
  marks: Record<string, number | ''>;
  subjectFeedback: Record<string, string>;
  feedback: string;
  isSaved: boolean;
}

interface GradeEntry {
  id: string;
  name: string;
  roll: string;
  marks: number | ''; 
  grade: string;
  isPublished?: boolean;
}

const MOCK_TEACHER_STUDENTS: GradeEntry[] = [
  { id: 'S101', name: 'Tanvir Hossain', roll: '01', marks: 85, grade: 'A+', isPublished: true },
  { id: 'S102', name: 'Mushfiqur Rahman', roll: '05', marks: 78, grade: 'A', isPublished: false },
  { id: 'S103', name: 'Nusrat Jahan', roll: '12', marks: 92, grade: 'A+', isPublished: false },
  { id: 'S104', name: 'Rakib Ahmed', roll: '04', marks: 32, grade: 'F', isPublished: false },
  { id: 'S105', name: 'Sumaya Akter', roll: '02', marks: 55, grade: 'B', isPublished: false },
  { id: 'S106', name: 'Arif Islam', roll: '06', marks: '', grade: '-', isPublished: false },
  { id: 'S107', name: 'Sultana Razia', roll: '08', marks: '', grade: '-', isPublished: false },
];

const MOCK_CLASSES = [
  { id: 'C9S', name: 'Class 9', section: 'Science', students: 45, teacher: 'Anisur Zaman' },
  { id: 'C9C', name: 'Class 9', section: 'Commerce', students: 38, teacher: 'Rafiqul Islam' },
  { id: 'C10S', name: 'Class 10', section: 'Science', students: 42, teacher: 'Sultana Ahmed' },
  { id: 'C10A', name: 'Class 10', section: 'Arts', students: 30, teacher: 'Mizanur Rahman' },
];

const SUBJECTS = ['Bangla', 'English', 'Mathematics', 'General Science', 'Physics', 'Chemistry', 'Biology', 'History'];
const ASSESSMENTS = ['First Term Exam', 'Mid Term Exam', 'Final Exam', 'Monthly Quiz'];

const Gradebook: React.FC<GradebookProps> = ({ user, lang }) => {
  const isTeacher = user.role === UserRole.TEACHER;
  const isAdmin = user.role === UserRole.ADMIN;
  
  const [selectedClassId, setSelectedClassId] = useState<string | null>(isAdmin ? null : 'C9S');
  const [selectedAssessment, setSelectedAssessment] = useState<string | null>(isAdmin ? null : ASSESSMENTS[0]);
  const [activeStudentId, setActiveStudentId] = useState<string | null>(null);
  const [gradingData, setGradingData] = useState<Record<string, StudentGradingState>>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [isPublishedGlobally, setIsPublishedGlobally] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);

  const t = {
    EN: {
      title: isAdmin ? 'Academic Audit' : 'Gradebook Control',
      sub: isAdmin ? 'Oversee grade publication across all classes.' : 'Input student results and release them to profiles.',
      assessment: 'Assessment Cycle',
      selectAssessment: 'Select an Exam',
      search: 'Roll or Student Name...',
      roll: 'Roll',
      name: 'Student',
      status: 'Current Status',
      actions: 'Actions',
      gradeNow: 'Grading Profile',
      ready: 'Ready',
      pending: 'Pending',
      saved: 'Saved (Draft)',
      publishedStatus: 'Published',
      allSubjects: 'Subject-wise Mark Entry',
      saveStudent: 'Save Grading Data',
      publishAll: 'Publish Batch Results',
      publishDesc: 'This will make all SAVED results visible to students. This action is final for this term.',
      feedback: 'Professional Comments',
      subjectComment: 'Subject Feedback',
      back: 'Back',
      backToClasses: 'Back to Classes',
      backToExams: 'Back to Exams',
      cancel: 'Cancel',
      selectClass: 'Select a Class Batch',
      published: 'Published',
      notPublished: 'Awaiting Release',
      adminNote: 'Auditor Mode (Read-Only)',
      marks: 'Marks',
      grade: 'Grade',
      performance: 'Performance Audit'
    },
    BN: {
      title: isAdmin ? 'একাডেমিক অডিট' : 'গ্রেডবুক কন্ট্রোল',
      sub: isAdmin ? 'সব ক্লাসের গ্রেড প্রকাশের স্থিতি পর্যবেক্ষণ করুন।' : 'শিক্ষার্থীর ফলাফল ইনপুট করুন এবং প্রোফাইলে প্রকাশ করুন।',
      assessment: 'মূল্যায়ন চক্র',
      selectAssessment: 'একটি পরীক্ষা নির্বাচন করুন',
      search: 'রোল বা শিক্ষার্থীর নাম...',
      roll: 'রোল',
      name: 'শিক্ষার্থী',
      status: 'বর্তমান অবস্থা',
      actions: 'অ্যাকশন',
      gradeNow: 'গ্রেডিং প্রোফাইল',
      ready: 'প্রস্তুত',
      pending: 'বাকি আছে',
      saved: 'সংরক্ষিত (ড্রাফট)',
      publishedStatus: 'প্রকাশিত',
      allSubjects: 'বিষয়ভিত্তিক নম্বর এন্ট্রি',
      saveStudent: 'ডেটা সংরক্ষণ করুন',
      publishAll: 'ব্যাচ প্রকাশ করুন',
      publishDesc: 'এটি সংরক্ষিত সমস্ত ফলাফল শিক্ষার্থীদের কাছে দৃশ্যমান করবে। এটি চূড়ান্ত পদক্ষেপ।',
      feedback: 'মন্তব্যসমূহ',
      subjectComment: 'বিষয়ভিত্তিক মন্তব্য',
      back: 'ফিরে যান',
      backToClasses: 'ক্লাস তালিকায় ফিরুন',
      backToExams: 'পরীক্ষা তালিকায় ফিরুন',
      cancel: 'বাতিল',
      selectClass: 'একটি ক্লাস ব্যাচ নির্বাচন করুন',
      published: 'প্রকাশিত',
      notPublished: 'প্রকাশের অপেক্ষায়',
      adminNote: 'অডিটর মোড (শুধুমাত্র দেখার জন্য)',
      marks: 'নম্বর',
      grade: 'গ্রেড',
      performance: 'পারফরম্যান্স অডিট'
    }
  }[lang];

  const calculateGrade = (marks: number | '') => {
    if (marks === '') return '-';
    if (marks >= 80) return 'A+';
    if (marks >= 70) return 'A';
    if (marks >= 60) return 'A-';
    if (marks >= 50) return 'B';
    if (marks >= 40) return 'C';
    if (marks >= 33) return 'D';
    return 'F';
  };

  const activeStudent = MOCK_TEACHER_STUDENTS.find(s => s.id === activeStudentId);
  const currentGrading = activeStudentId ? (gradingData[activeStudentId] || { marks: {}, subjectFeedback: {}, feedback: '', isSaved: false }) : null;

  // --- STEP 1: ADMIN CLASS PICKER ---
  if (isAdmin && !selectedClassId) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
         <div>
            <h2 className="text-3xl font-black text-slate-900">{t.title}</h2>
            <p className="text-slate-500 text-sm font-medium">{t.selectClass}</p>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_CLASSES.map((cls) => (
              <div 
                key={cls.id} 
                onClick={() => setSelectedClassId(cls.id)}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:border-slate-300 hover:shadow-xl transition-all cursor-pointer group relative overflow-hidden"
              >
                 <div className="relative z-10">
                    <div className="w-12 h-12 bg-slate-900 text-teal-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                       <LayoutGrid size={24} />
                    </div>
                    <h4 className="text-2xl font-black text-slate-900">{cls.name}</h4>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Section: {cls.section}</p>
                    <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                       <p className="text-sm font-bold text-slate-700">{cls.teacher}</p>
                       <p className="text-xs font-black text-slate-400">{cls.students} {t.name}</p>
                    </div>
                 </div>
              </div>
            ))}
         </div>
      </div>
    );
  }

  // --- STEP 2: ADMIN EXAM PICKER ---
  if (isAdmin && selectedClassId && !selectedAssessment) {
    const activeClass = MOCK_CLASSES.find(c => c.id === selectedClassId);
    return (
      <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
         <div>
            <button onClick={() => setSelectedClassId(null)} className="flex items-center gap-2 text-slate-400 hover:text-slate-900 font-bold text-[10px] uppercase tracking-widest transition-colors mb-4">
              <ArrowLeft size={14} /> {t.backToClasses}
            </button>
            <h2 className="text-3xl font-black text-slate-900">{t.selectAssessment}</h2>
            <p className="text-slate-500 text-sm font-medium">Class: {activeClass?.name} ({activeClass?.section})</p>
         </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ASSESSMENTS.map((exam) => (
              <div 
                key={exam}
                onClick={() => setSelectedAssessment(exam)}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:border-teal-300 hover:shadow-xl transition-all cursor-pointer group text-center"
              >
                 <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-[1.5rem] flex items-center justify-center mb-6 mx-auto group-hover:bg-teal-500 group-hover:text-white transition-all shadow-inner">
                    <FileBarChart size={32} />
                 </div>
                 <h4 className="text-lg font-black text-slate-800 leading-tight">{exam}</h4>
                 <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-black text-teal-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    View Results <ChevronRight size={14} />
                 </div>
              </div>
            ))}
         </div>
      </div>
    );
  }

  // --- STEP 3: STUDENT LIST (TEACHER OR ADMIN AFTER SELECTIONS) ---
  if (!activeStudentId && selectedClassId && selectedAssessment) {
    const activeClass = MOCK_CLASSES.find(c => c.id === selectedClassId);

    return (
      <div className="space-y-8 animate-in fade-in duration-500 pb-12">
         <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
               {isAdmin && (
                 <button onClick={() => setSelectedAssessment(null)} className="flex items-center gap-2 text-slate-400 hover:text-slate-900 font-bold text-[10px] uppercase tracking-widest transition-colors mb-4">
                   <ArrowLeft size={14} /> {t.backToExams}
                 </button>
               )}
               <h2 className="text-3xl font-black text-slate-900">{t.title}</h2>
               <div className="flex items-center gap-2 text-slate-500 text-sm font-medium mt-1">
                 <span>{activeClass?.name} ({activeClass?.section})</span>
                 <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                 <span className="text-teal-600 font-bold">{selectedAssessment}</span>
               </div>
            </div>
            
            <div className="flex items-center gap-3">
               {isTeacher && (
                 <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3 mr-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-3">{t.assessment}:</span>
                    <select 
                      value={selectedAssessment}
                      onChange={(e) => setSelectedAssessment(e.target.value)}
                      className="bg-slate-50 border-none rounded-xl px-4 py-2 text-xs font-black text-slate-700 focus:outline-none cursor-pointer"
                    >
                       {ASSESSMENTS.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>
                 </div>
               )}

               {isTeacher && (
                 <button 
                   onClick={() => setShowPublishModal(true)} 
                   disabled={isPublishedGlobally}
                   className={`px-8 py-3.5 rounded-2xl font-black text-sm shadow-xl transition-all flex items-center gap-2 ${isPublishedGlobally ? 'bg-teal-500 text-white' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                 >
                    {isPublishedGlobally ? <CheckCircle2 size={18} /> : <Send size={18} />}
                    {isPublishedGlobally ? t.published : t.publishAll}
                 </button>
               )}

               {isAdmin && (
                 <div className="bg-slate-900 text-teal-400 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl">
                    <ShieldCheck size={16} /> {t.adminNote}
                 </div>
               )}
            </div>
         </div>

         <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-50">
               <div className="relative max-w-md">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder={t.search} 
                    value={searchTerm} 
                    onChange={(e) => setSearchTerm(e.target.value)} 
                    className="w-full bg-slate-50 rounded-2xl py-3.5 pl-12 pr-6 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all" 
                  />
               </div>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-slate-50/50">
                     <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <th className="py-5 px-8">{t.roll}</th>
                        <th className="py-5 px-6">{t.name}</th>
                        <th className="py-5 px-6">{t.status}</th>
                        {isAdmin && <th className="py-5 px-6">{t.performance}</th>}
                        <th className="py-5 px-8 text-right">{t.actions}</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                     {MOCK_TEACHER_STUDENTS.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map((student) => {
                        const localState = gradingData[student.id] || { isSaved: false };
                        const isPublished = student.isPublished || isPublishedGlobally;
                        const isSavedOnly = localState.isSaved && !isPublished;
                        
                        return (
                           <tr key={student.id} className="hover:bg-slate-50/30 transition-all group">
                              <td className="py-6 px-8 font-black text-slate-400">{student.roll}</td>
                              <td className="py-6 px-6">
                                 <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-white transition-all shadow-sm">
                                       <UserIcon size={14} />
                                    </div>
                                    <p 
                                      onClick={() => setActiveStudentId(student.id)}
                                      className="font-bold text-slate-900 text-sm hover:text-teal-600 cursor-pointer transition-colors"
                                    >
                                      {student.name}
                                    </p>
                                 </div>
                              </td>
                              <td className="py-6 px-6">
                                 {isPublished ? (
                                   <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase bg-teal-50 text-teal-600 border border-teal-100">
                                      <CloudUpload size={12} />
                                      {t.publishedStatus}
                                   </div>
                                 ) : isSavedOnly ? (
                                   <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase bg-indigo-50 text-indigo-600 border border-indigo-100">
                                      <FileEdit size={12} />
                                      {t.saved}
                                   </div>
                                 ) : (
                                   <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase bg-amber-50 text-amber-600 border border-amber-100">
                                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                                      {t.pending}
                                   </div>
                                 )}
                              </td>
                              {isAdmin && (
                                <td className="py-6 px-6">
                                   {isPublished ? (
                                     <div className="flex items-center gap-2">
                                        <span className="text-sm font-black text-slate-900">{student.marks}%</span>
                                        <span className="text-[10px] font-black text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md">({student.grade})</span>
                                     </div>
                                   ) : (
                                     <div className="flex items-center gap-2 text-slate-300 font-black text-[10px] uppercase italic">
                                        <Lock size={12} /> {t.pending}
                                     </div>
                                   )}
                                </td>
                              )}
                              <td className="py-6 px-8 text-right">
                                 <button 
                                   onClick={() => setActiveStudentId(student.id)} 
                                   className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg transition-all ${isAdmin ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                                 >
                                    {isAdmin ? 'Audit' : t.gradeNow}
                                 </button>
                              </td>
                           </tr>
                        );
                     })}
                  </tbody>
               </table>
            </div>
         </div>
      </div>
    );
  }

  // --- STEP 4: DETAILED VIEW (READ-ONLY FOR ADMIN) ---
  if (activeStudentId && activeStudent) {
    return (
      <div className="space-y-8 animate-in slide-in-from-right-8 duration-500 pb-12">
         <div className="flex items-center justify-between">
            <button onClick={() => setActiveStudentId(null)} className="flex items-center gap-2 text-slate-400 hover:text-slate-900 font-bold text-[10px] uppercase tracking-widest transition-colors">
               <ArrowLeft size={16} /> {t.back}
            </button>
         </div>

         <div className="bg-slate-900 rounded-[3rem] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
            <div className="flex items-center gap-8 relative z-10">
               <div className="w-24 h-24 bg-white/10 rounded-[2.5rem] flex items-center justify-center text-teal-400 shadow-xl border border-white/10">
                  <UserCircle size={48} />
               </div>
               <div>
                  <h3 className="text-4xl font-black">{activeStudent.name}</h3>
                  <div className="flex flex-wrap gap-4 mt-3">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Roll: {activeStudent.roll}</span>
                     <span className="text-[10px] font-black text-teal-400 uppercase tracking-widest">{selectedAssessment}</span>
                  </div>
               </div>
            </div>
            {isAdmin && <div className="relative z-10 px-6 py-2 bg-white/10 border border-white/20 rounded-full text-[10px] font-black uppercase text-teal-400">{t.adminNote}</div>}
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
               <h4 className="text-lg font-black text-slate-900 mb-8 flex items-center gap-3">
                 <ClipboardCheck size={20} className="text-teal-500" />
                 {t.allSubjects}
               </h4>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {SUBJECTS.map((sub) => (
                     <div key={sub} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 transition-all flex flex-col gap-4">
                        <div className="flex justify-between">
                           <label className="text-sm font-black text-slate-700">{sub}</label>
                           <span className="text-[10px] font-black uppercase text-teal-600">Grade: {calculateGrade(currentGrading?.marks[sub] || '')}</span>
                        </div>
                        <div className="text-xl font-black text-slate-900">
                          {isAdmin ? (
                            activeStudent.isPublished ? (currentGrading?.marks[sub] || '-') : t.pending
                          ) : (
                            <input 
                               type="number" 
                               placeholder={t.marks}
                               value={currentGrading?.marks[sub] || ''} 
                               className="w-full bg-white border border-slate-200 rounded-xl p-3 focus:outline-none" 
                            />
                          )}
                        </div>
                     </div>
                  ))}
               </div>
            </div>
            <div className="lg:col-span-4 bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
               <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">{t.feedback}</h4>
               <div className="bg-slate-50 rounded-3xl p-6 text-sm italic text-slate-600 leading-relaxed font-medium">
                  {currentGrading?.feedback || 'No comments provided for this assessment cycle yet.'}
               </div>
            </div>
         </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {showPublishModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="bg-white rounded-[3rem] w-full max-w-lg shadow-2xl p-12 text-center animate-in zoom-in-95 duration-200">
              <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center mb-8 mx-auto"><AlertTriangle size={40} /></div>
              <h3 className="text-3xl font-black text-slate-900 mb-4">{t.publishAll}</h3>
              <p className="text-slate-500 font-medium mb-10 leading-relaxed px-4">{t.publishDesc}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                 <button onClick={() => setShowPublishModal(false)} className="flex-1 py-4 rounded-2xl font-bold text-slate-500 bg-slate-50">{t.cancel}</button>
                 <button 
                   onClick={() => {
                      setIsPublishing(true);
                      setTimeout(() => {
                         setIsPublishedGlobally(true);
                         setIsPublishing(false);
                         setShowPublishModal(false);
                      }, 1000);
                   }} 
                   className="flex-1 py-4 rounded-2xl font-black text-white bg-slate-900 shadow-2xl flex items-center justify-center gap-2"
                 >
                    {isPublishing ? <RefreshCw className="animate-spin" size={18} /> : <Send size={18} />}
                    {isPublishing ? 'Releasing...' : 'Publish Now'}
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Gradebook;
