
import React, { useState } from 'react';
import { 
  Book, 
  PlayCircle, 
  FileText, 
  Sparkles, 
  ChevronRight, 
  GraduationCap, 
  ArrowLeft, 
  Clock, 
  CheckCircle, 
  Lock, 
  Download, 
  ExternalLink,
  Search,
  BookOpen,
  // Add missing icons below
  Layers,
  MessageSquare
} from 'lucide-react';

interface LearningHubProps {
  user: any;
  lang: 'EN' | 'BN';
}

const SUBJECTS = [
  { id: 'physics', name: 'Physics', topics: '12 Chapters', color: 'bg-indigo-500', icon: Book, progress: 65 },
  { id: 'math', name: 'Higher Math', topics: '8 Chapters', color: 'bg-teal-500', icon: GraduationCap, progress: 40 },
  { id: 'bangla', name: 'Bangla', topics: '15 Chapters', color: 'bg-rose-500', icon: BookOpen, progress: 85 },
  { id: 'chemistry', name: 'Chemistry', topics: '10 Chapters', color: 'bg-amber-500', icon: Sparkles, progress: 20 },
];

const MOCK_CHAPTERS = [
  { id: 1, title: 'Concept of Motion', status: 'completed', duration: '45 mins', lessons: 4 },
  { id: 2, title: 'Laws of Motion & Force', status: 'in-progress', duration: '1.2 hrs', lessons: 6 },
  { id: 3, title: 'Work, Power & Energy', status: 'locked', duration: '50 mins', lessons: 3 },
  { id: 4, title: 'State of Matter & Pressure', status: 'locked', duration: '1 hr', lessons: 5 },
  { id: 5, title: 'Effect of Heat on Matter', status: 'locked', duration: '45 mins', lessons: 4 },
];

const LearningHub: React.FC<LearningHubProps> = ({ user, lang }) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);

  const t = {
    EN: { 
      title: 'Learning Hub', 
      welcome: 'Expand your knowledge today.', 
      AI: 'Ask AI Tutor', 
      subjects: 'Your Subjects', 
      notes: 'Quick Notes',
      back: 'Back to Library',
      chapters: 'Chapters',
      resources: 'Study Resources',
      continue: 'Continue Learning',
      lessons: 'lessons',
      progress: 'Your Progress'
    },
    BN: { 
      title: 'লার্নিং হাব', 
      welcome: 'আজই আপনার জ্ঞান বৃদ্ধি করুন।', 
      AI: 'AI টিউটরকে জিজ্ঞাসা করুন', 
      subjects: 'আপনার বিষয়সমূহ', 
      notes: 'কুইক নোটস',
      back: 'লাইব্রেরিতে ফিরে যান',
      chapters: 'অধ্যায়সমূহ',
      resources: 'অধ্যয়ন রিসোর্স',
      continue: 'শেখা চালিয়ে যান',
      lessons: 'টি লেসন',
      progress: 'আপনার অগ্রগতি'
    }
  }[lang];

  const selectedSubject = SUBJECTS.find(s => s.id === selectedSubjectId);

  if (selectedSubject) {
    return (
      <div className="space-y-8 pb-12 animate-in slide-in-from-right-8 duration-500">
        {/* Detail Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSelectedSubjectId(null)}
              className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-slate-900 transition-all shadow-sm"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-2 h-2 rounded-full ${selectedSubject.color}`}></span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{selectedSubject.topics}</span>
              </div>
              <h2 className="text-3xl font-black text-slate-900">{selectedSubject.name}</h2>
            </div>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.progress}</p>
              <p className="text-lg font-black text-slate-900">{selectedSubject.progress}%</p>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-slate-50 relative flex items-center justify-center">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  className="text-teal-500"
                  style={{ strokeDasharray: `${2 * Math.PI * 20}`, strokeDashoffset: `${2 * Math.PI * 20 * (1 - selectedSubject.progress / 100)}` }}
                />
              </svg>
              <CheckCircle size={14} className="absolute text-teal-500" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Course Content */}
          <div className="lg:col-span-8 space-y-8">
            {/* Active Lesson/Video Player Placeholder */}
            <div className="bg-slate-900 rounded-[2.5rem] aspect-video relative overflow-hidden flex items-center justify-center group cursor-pointer shadow-2xl shadow-slate-900/20">
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
               <PlayCircle size={80} className="text-white opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all relative z-10" />
               <div className="absolute bottom-8 left-8 right-8 z-10">
                  <p className="text-teal-400 text-xs font-black uppercase tracking-widest mb-1">Now Playing</p>
                  <h4 className="text-white text-xl font-bold">Introduction to {selectedSubject.name}: Chapter 2</h4>
               </div>
               {/* Pattern Overlay */}
               <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <svg width="100%" height="100%">
                    <pattern id="vidGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5"/>
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#vidGrid)" />
                  </svg>
               </div>
            </div>

            {/* Chapters List */}
            <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
              <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <div className="p-2 bg-slate-50 text-slate-400 rounded-xl">
                  {/* Fixed missing Layers icon */}
                  <Layers size={20} />
                </div>
                {t.chapters}
              </h3>
              <div className="space-y-4">
                {MOCK_CHAPTERS.map((chap) => (
                  <div 
                    key={chap.id} 
                    className={`p-6 rounded-3xl border transition-all flex items-center justify-between group ${
                      chap.status === 'locked' ? 'bg-slate-50 border-slate-50 opacity-60' : 'bg-white border-slate-100 hover:border-teal-200 hover:shadow-md cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center gap-5">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm shadow-sm ${
                        chap.status === 'completed' ? 'bg-emerald-50 text-emerald-500' :
                        chap.status === 'in-progress' ? 'bg-teal-500 text-white shadow-teal-500/20' :
                        'bg-slate-100 text-slate-400'
                      }`}>
                        {chap.status === 'completed' ? <CheckCircle size={20} /> : chap.id}
                      </div>
                      <div>
                        <h5 className="font-bold text-slate-900 text-sm">{chap.title}</h5>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            <Clock size={12} /> {chap.duration}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            {chap.lessons} {t.lessons}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      {chap.status === 'locked' ? (
                        <Lock size={18} className="text-slate-300" />
                      ) : (
                        <div className="p-2 bg-slate-50 text-slate-400 rounded-xl group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
                           <ChevronRight size={18} />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Resources */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                <FileText size={16} className="text-teal-500" />
                {t.resources}
              </h3>
              <div className="space-y-4">
                {[
                  { name: 'Full Textbook PDF', size: '12.4 MB', type: 'PDF' },
                  { name: 'Chapter 2 Formula Sheet', size: '1.2 MB', type: 'DOC' },
                  { name: 'Last 5 Years Board Questions', size: '4.8 MB', type: 'PDF' },
                  { name: 'Lab Experiment Guide', size: '2.5 MB', type: 'PDF' },
                ].map((file, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-teal-100 hover:bg-white transition-all group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-slate-400 group-hover:text-teal-500 shadow-sm transition-colors">
                        <Download size={16} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-700">{file.name}</p>
                        <p className="text-[9px] font-black text-slate-300 uppercase mt-0.5">{file.size} • {file.type}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-600/20">
               <div className="relative z-10">
                  <h4 className="text-lg font-bold mb-2">Subject Discussion</h4>
                  <p className="text-indigo-100 text-xs mb-6 opacity-80 leading-relaxed">Join the Class 9 Science community to discuss difficult topics with peers and teachers.</p>
                  <button className="bg-white text-indigo-600 px-6 py-2.5 rounded-xl font-black text-xs hover:bg-indigo-50 transition-all flex items-center gap-2">
                     <ExternalLink size={14} />
                     Join Discussion
                  </button>
               </div>
               <div className="absolute -bottom-6 -right-6 text-white/10">
                  {/* Fixed missing MessageSquare icon */}
                  <MessageSquare size={120} />
               </div>
            </div>

            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
               <div className="relative z-10">
                  <Sparkles size={32} className="text-teal-400 mb-4" />
                  <h4 className="font-bold mb-2">Stuck on a concept?</h4>
                  <p className="text-slate-400 text-xs mb-6">Ask the AI Tutor to explain {selectedSubject.name} concepts in simple Bengali or English.</p>
                  <button className="w-full py-3 bg-teal-500 text-white rounded-xl font-black text-xs hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/20">
                     Chat with AI Tutor
                  </button>
               </div>
               <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900">{t.title}</h2>
          <p className="text-slate-500 font-medium mt-1">{t.welcome}</p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-teal-500/20 hover:scale-105 transition-all">
          <Sparkles size={18} />
          {t.AI}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SUBJECTS.map((sub, i) => (
          <div 
            key={i} 
            onClick={() => setSelectedSubjectId(sub.id)}
            className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group"
          >
            <div className={`w-14 h-14 ${sub.color} rounded-2xl mb-6 flex items-center justify-center text-white shadow-lg`}>
              <sub.icon size={24} />
            </div>
            <h4 className="font-bold text-slate-900 text-lg mb-1">{sub.name}</h4>
            <p className="text-sm text-slate-400 font-medium mb-4">{sub.topics}</p>
            
            <div className="mb-6">
               <div className="flex justify-between text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                  <span>Progress</span>
                  <span className="text-slate-900">{sub.progress}%</span>
               </div>
               <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${sub.color.replace('bg-', 'bg-')}`} style={{ width: `${sub.progress}%` }}></div>
               </div>
            </div>

            <div className="flex items-center text-teal-600 font-bold text-xs uppercase tracking-widest gap-1 group-hover:gap-2 transition-all">
              {t.continue} <ChevronRight size={14} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden group">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur rounded-full text-[10px] font-black uppercase tracking-widest text-teal-400 mb-6">
               <PlayCircle size={14} /> Video Lessons
            </div>
            <h3 className="text-2xl font-bold mb-4">Master Your Science<br/>Practical Experiments</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-sm">Watch expert teachers explain the most complex lab experiments in high quality locally-curated videos.</p>
            <button className="bg-white text-slate-900 px-8 py-3.5 rounded-2xl font-bold text-sm hover:bg-teal-50 transition-colors shadow-xl">
               Browse Video Library
            </button>
          </div>
          <div className="absolute top-1/2 -right-12 -translate-y-1/2 text-white/5 group-hover:text-white/10 transition-colors pointer-events-none">
            <GraduationCap size={240} />
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
           <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-slate-900">{t.notes}</h3>
              <button className="text-xs font-bold text-teal-600 px-4 py-2 bg-teal-50 rounded-xl hover:bg-teal-100 transition-colors">View Folder</button>
           </div>
           <div className="space-y-4">
              {[
                { title: 'Algebra Formula Sheet', date: '2 days ago', type: 'PDF' },
                { title: 'Photosynthesis Diagram', date: 'Last week', type: 'IMG' },
                { title: 'Grammar Shortcuts', date: 'Oct 10', type: 'PDF' }
              ].map((note, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-50 hover:bg-slate-50 hover:border-slate-100 transition-all cursor-pointer">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                    <FileText size={20} />
                  </div>
                  <div className="flex-1">
                    <h5 className="text-sm font-bold text-slate-800">{note.title}</h5>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{note.date} • {note.type}</p>
                  </div>
                  <ChevronRight size={16} className="text-slate-300" />
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default LearningHub;
