
import React from 'react';
import { 
  Sparkles, 
  Clock, 
  Trophy, 
  TrendingUp, 
  ChevronRight,
  GraduationCap,
  Award,
  Calendar,
  CreditCard,
  Bell,
  BookOpen,
  Zap,
  PlayCircle,
  FileText,
  ArrowRight,
  Users,
  School
} from 'lucide-react';
import { User, Result } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

const MOCK_RESULTS: Result[] = [
  { subject: 'Bangla', marks: 88, grade: 'A+', comment: 'Excellent improvement', date: '2024-01-15' },
  { subject: 'English', marks: 82, grade: 'A', comment: 'Focus on grammar', date: '2024-01-15' },
  { subject: 'Math', marks: 95, grade: 'A+', comment: 'Brilliant performance', date: '2024-01-15' },
];

const PERFORMANCE_DATA = [
  { month: 'Jan', score: 85 }, { month: 'Feb', score: 82 }, { month: 'Mar', score: 88 },
  { month: 'Apr', score: 92 }, { month: 'May', score: 90 }, { month: 'Jun', score: 95 },
];

const FEATURED_LEARNING = [
  { subject: 'Physics', topic: 'Concept of Motion', progress: 65, color: 'bg-indigo-500', icon: PlayCircle },
  { subject: 'Higher Math', topic: 'Quadratic Equations', progress: 40, color: 'bg-teal-500', icon: FileText },
  { subject: 'Biology', topic: 'Cell Division', progress: 85, color: 'bg-rose-500', icon: BookOpen },
];

const StudentDashboard: React.FC<{ student: User; lang: 'EN' | 'BN' }> = ({ student, lang }) => {
  const t = {
    EN: { 
      welcome: 'Assalamu Alaikum', 
      overview: 'Here is your academic overview for today.', 
      results: 'Recent Exam Results', 
      trend: 'Performance Trend', 
      tasks: 'Upcoming Tasks',
      attendance: 'Attendance',
      gpa: 'Current GPA',
      shortcuts: 'Quick Actions',
      notices: 'Latest Notices',
      notes: 'Recent Materials',
      viewAll: 'View All',
      learningHub: 'Learning Hub',
      featuredLearning: 'Featured Learning Materials',
      continue: 'Continue Learning',
      classInfo: 'Class & Peer Info',
      totalPeers: 'Total Students',
      rollNum: 'Roll Number'
    },
    BN: { 
      welcome: 'আসসালামু আলাইকুম', 
      overview: 'আজকের আপনার একাডেমিক সংক্ষিপ্ত বিবরণ।', 
      results: 'সাম্প্রতিক পরীক্ষার ফলাফল', 
      trend: 'পারফরম্যান্স ট্রেন্ড', 
      tasks: 'আসন্ন কাজসমূহ',
      attendance: 'উপস্থিতি',
      gpa: 'বর্তমান জিপিএ',
      shortcuts: 'দ্রুত অ্যাকশন',
      notices: 'সাম্প্রতিক নোটিশ',
      notes: 'সাম্প্রতিক নোটসমূহ',
      viewAll: 'সবগুলো দেখুন',
      learningHub: 'লার্নিং হাব',
      featuredLearning: 'নির্বাচিত পাঠ্যসামগ্রী',
      continue: 'পড়া চালিয়ে যান',
      classInfo: 'ক্লাস ও সহপাঠী তথ্য',
      totalPeers: 'মোট শিক্ষার্থী',
      rollNum: 'রোল নম্বর'
    }
  }[lang];

  const ShortcutBtn = ({ to, icon: Icon, label, color }: { to: string, icon: any, label: string, color: string }) => (
    <Link to={to} className="flex flex-col items-center gap-3 p-6 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:border-teal-200 hover:shadow-md transition-all group text-center">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${color} group-hover:scale-110 transition-transform shadow-lg`}>
        <Icon size={20} />
      </div>
      <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{label}</span>
    </Link>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header: Welcome & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-slate-900/20 flex items-center h-full">
            <div className="relative z-10 w-full">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h2 className="text-4xl font-black mb-4 leading-tight">{t.welcome}, {student.name.split(' ')[0]}! 👋</h2>
                  <p className="text-slate-400 text-lg leading-relaxed font-medium">{t.overview}</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-3xl backdrop-blur-sm hidden md:block">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-teal-500 rounded-xl text-white">
                      <School size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-teal-400 uppercase tracking-widest">{student.class}</p>
                      <p className="text-xs font-bold text-slate-300">{t.totalPeers}: 45</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex gap-4">
                 <Link to="/tutor" className="bg-teal-500 text-white px-8 py-3 rounded-2xl font-black text-sm hover:bg-teal-400 transition-all flex items-center gap-2">
                    <Sparkles size={18} /> Ask AI Tutor
                 </Link>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          </div>
        </div>
        
        <div className="lg:col-span-4 grid grid-cols-2 gap-6">
           <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between group hover:border-teal-100 transition-all">
              <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mb-4">
                 <Calendar size={20} />
              </div>
              <div>
                 <p className="text-3xl font-black text-slate-900">94%</p>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t.attendance}</p>
              </div>
           </div>
           <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between group hover:border-indigo-100 transition-all">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4">
                 <Award size={20} />
              </div>
              <div>
                 <p className="text-3xl font-black text-slate-900">4.88</p>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t.gpa}</p>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Class Specific Info Banner Mobile */}
          <div className="md:hidden bg-white rounded-[2rem] border border-slate-100 p-6 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-teal-50 text-teal-600 rounded-xl">
                <Users size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.classInfo}</p>
                <p className="text-sm font-bold text-slate-900">{student.class}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.rollNum}</p>
              <p className="text-sm font-black text-teal-600">{student.roll}</p>
            </div>
          </div>

          {/* Featured Learning Section */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-black text-slate-800 text-lg flex items-center gap-3">
                <div className="p-2 bg-indigo-50 text-indigo-500 rounded-xl">
                  <BookOpen size={20} />
                </div>
                {t.featuredLearning}
              </h3>
              <Link to="/learning" className="text-teal-600 font-bold text-xs uppercase tracking-widest hover:underline flex items-center gap-1">
                {t.learningHub} <ChevronRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FEATURED_LEARNING.map((item, i) => (
                <Link to="/learning" key={i} className="group p-5 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-white hover:border-teal-200 hover:shadow-xl transition-all flex flex-col gap-4">
                   <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${item.color} shadow-lg`}>
                         <item.icon size={18} />
                      </div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{item.subject}</span>
                   </div>
                   <div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1">{item.topic}</h4>
                      <div className="flex items-center gap-2">
                         <div className="flex-1 h-1 bg-slate-200 rounded-full overflow-hidden">
                            <div className={`h-full ${item.color}`} style={{ width: `${item.progress}%` }}></div>
                         </div>
                         <span className="text-[9px] font-black text-slate-400">{item.progress}%</span>
                      </div>
                   </div>
                   <div className="mt-2 flex items-center justify-between text-teal-600 font-black text-[9px] uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                      {t.continue}
                      <ArrowRight size={12} />
                   </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-black text-slate-800 text-lg flex items-center gap-3">
                <div className="p-2 bg-yellow-50 text-yellow-500 rounded-xl">
                  <Trophy size={20} />
                </div>
                {t.results}
              </h3>
              <Link to="/results" className="text-teal-600 font-bold text-xs uppercase tracking-widest hover:underline flex items-center gap-1">
                {t.viewAll} <ChevronRight size={14} />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                    <th className="pb-4">Subject</th>
                    <th className="pb-4">Score</th>
                    <th className="pb-4 text-right">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {MOCK_RESULTS.map((res, i) => (
                    <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                      <td className="py-5 font-bold text-slate-700 text-sm">{res.subject}</td>
                      <td className="py-5 font-black text-slate-900 text-sm">{res.marks}%</td>
                      <td className="py-5 text-right">
                        <span className="px-3 py-1 rounded-xl text-[10px] font-black bg-teal-100 text-teal-600 border border-teal-200">{res.grade}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
            <h3 className="font-black text-slate-800 text-lg mb-8 flex items-center gap-3">
              <div className="p-2 bg-teal-50 text-teal-500 rounded-xl">
                <TrendingUp size={20} />
              </div>
              {t.trend}
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PERFORMANCE_DATA}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8', fontWeight: 600}} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px 20px' }}
                    itemStyle={{ fontWeight: 800, color: '#0d9488' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#0d9488" strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Sidebar: Shortcuts, Notices, Notes */}
        <div className="lg:col-span-4 space-y-8">
           {/* Shortcuts */}
           <div className="grid grid-cols-2 gap-4">
              <ShortcutBtn to="/fees" icon={CreditCard} label="Pay Fees" color="bg-rose-500" />
              <ShortcutBtn to="/notices" icon={Bell} label="Notices" color="bg-orange-500" />
              <ShortcutBtn to="/learning" icon={BookOpen} label="Lessons" color="bg-blue-500" />
              <ShortcutBtn to="/tutor" icon={Zap} label="AI Help" color="bg-teal-500" />
           </div>

           {/* Latest Notices */}
           <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                 <h3 className="font-black text-slate-800 flex items-center gap-2">
                    <Bell size={20} className="text-orange-500" />
                    {t.notices}
                 </h3>
                 <Link to="/notices" className="text-[10px] font-black text-slate-400 hover:text-slate-900 uppercase">{t.viewAll}</Link>
              </div>
              <div className="space-y-4">
                 {[
                   { title: 'Winter Vacation Starts', date: 'Oct 18', urgent: true },
                   { title: 'Annual Fest Registration', date: 'Oct 15', urgent: false }
                 ].map((notice, i) => (
                    <div key={i} className={`p-4 rounded-[1.5rem] border ${notice.urgent ? 'border-orange-100 bg-orange-50/30' : 'border-slate-50 bg-slate-50/50'} relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer`}>
                       <p className="text-xs font-bold text-slate-800 truncate mb-1">{notice.title}</p>
                       <p className="text-[9px] font-black text-slate-400 uppercase">{notice.date}</p>
                       {notice.urgent && <div className="absolute top-0 right-0 w-1.5 h-full bg-orange-500"></div>}
                    </div>
                 ))}
              </div>
           </div>

           {/* Recent Notes */}
           <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-slate-900/20">
              <div className="flex items-center justify-between mb-6 relative z-10">
                 <h3 className="font-bold flex items-center gap-2">
                    <BookOpen size={20} className="text-teal-400" />
                    {t.notes}
                 </h3>
                 <Link to="/learning" className="text-[10px] font-black text-teal-400 hover:text-white transition-colors uppercase">
                   {t.viewAll}
                 </Link>
              </div>
              <div className="space-y-3 relative z-10">
                 {[
                   { title: 'Physics: Wave Concept', icon: PlayCircle },
                   { title: 'Math: Algebra Formula', icon: FileText }
                 ].map((note, i) => (
                    <Link to="/learning" key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer border border-white/5">
                       <note.icon size={16} className="text-teal-400" />
                       <span className="text-xs font-medium text-slate-300">{note.title}</span>
                    </Link>
                 ))}
              </div>
              <div className="absolute -bottom-6 -right-6 text-white/5">
                 <BookOpen size={100} />
              </div>
           </div>

           <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
             <h3 className="font-black text-slate-800 mb-6 flex items-center gap-3">
               <div className="p-2 bg-orange-50 text-orange-500 rounded-xl">
                 <Clock size={20} />
               </div>
               {t.tasks}
             </h3>
             <div className="space-y-4">
               {[
                 { title: 'Math Homework: Algebra', date: 'Tomorrow, 9:00 AM', color: 'bg-indigo-500' }, 
                 { title: 'Physics Lab Report', date: 'Oct 30, 2024', color: 'bg-teal-500' }
               ].map((task, i) => (
                 <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-300 transition-all cursor-pointer group">
                   <div className="flex items-center gap-4">
                     <div className={`w-1.5 h-8 rounded-full ${task.color}`}></div>
                     <div>
                       <p className="text-xs font-bold text-slate-700 truncate max-w-[150px]">{task.title}</p>
                       <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{task.date}</p>
                     </div>
                   </div>
                   <ChevronRight size={14} className="text-slate-300 group-hover:text-slate-900 transition-colors" />
                 </div>
               ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
