
import React, { useState } from 'react';
import { 
  Trophy, 
  Award, 
  BarChart2, 
  Calendar, 
  Zap, 
  Medal, 
  Download, 
  MessageSquare,
  TrendingUp,
  ChevronRight,
  Target,
  FileText,
  History,
  TrendingDown,
  Star,
  ArrowUpRight,
  Crown,
  User as UserIcon,
  Check
} from 'lucide-react';
import { User } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ResultsViewProps {
  user: User;
  lang: 'EN' | 'BN';
}

const MOCK_TERMS = ['First Term 2024', 'Mid Term 2024', 'Final Exam 2023'];

const MOCK_HISTORICAL_GPA = [
  { term: 'Class 7 (Mid)', gpa: 4.25 },
  { term: 'Class 7 (Final)', gpa: 4.50 },
  { term: 'Class 8 (Mid)', gpa: 4.40 },
  { term: 'Class 8 (Final)', gpa: 4.75 },
  { term: 'Class 9 (Mid)', gpa: 4.85 },
];

const CLASS_PERFORMANCE_STATS: Record<string, { classAvg: number, highestMark: number }> = {
  'Physics': { classAvg: 72, highestMark: 94 },
  'Higher Math': { classAvg: 68, highestMark: 98 },
  'General Science': { classAvg: 75, highestMark: 92 },
  'Chemistry': { classAvg: 70, highestMark: 89 },
  'Biology': { classAvg: 78, highestMark: 96 },
};

const MOCK_RESULTS_DATA = [
  { subject: 'Physics', marks: 78, grade: 'A', total: 100 },
  { subject: 'Higher Math', marks: 98, grade: 'A+', total: 100 },
  { subject: 'General Science', marks: 88, grade: 'A+', total: 100 },
  { subject: 'Chemistry', marks: 65, grade: 'A-', total: 100 },
  { subject: 'Biology', marks: 82, grade: 'A+', total: 100 },
];

const MOCK_LEADERBOARD = [
  { rank: 1, name: 'Tanvir Hossain', score: '492/500', gpa: '5.00', isCurrentUser: false },
  { rank: 2, name: 'Mushfiqur Rahman', score: '488/500', gpa: '4.85', isCurrentUser: true },
  { rank: 3, name: 'Nusrat Jahan', score: '485/500', gpa: '4.82', isCurrentUser: false },
  { rank: 4, name: 'Arif Islam', score: '470/500', gpa: '4.70', isCurrentUser: false },
  { rank: 5, name: 'Sumaya Akter', score: '465/500', gpa: '4.65', isCurrentUser: false },
  { rank: 6, name: 'Rakib Ahmed', score: '450/500', gpa: '4.50', isCurrentUser: false },
  { rank: 7, name: 'Sultana Razia', score: '445/500', gpa: '4.45', isCurrentUser: false },
  { rank: 8, name: 'Fahim Shakil', score: '430/500', gpa: '4.30', isCurrentUser: false },
  { rank: 9, name: 'Zarin Tasnim', score: '420/500', gpa: '4.20', isCurrentUser: false },
  { rank: 10, name: 'Imran Khan', score: '415/500', gpa: '4.15', isCurrentUser: false },
];

const ResultsView: React.FC<ResultsViewProps> = ({ user, lang }) => {
  const [selectedTerm, setSelectedTerm] = useState(MOCK_TERMS[0]);
  const [activeTab, setActiveTab] = useState<'current' | 'history'>('current');

  const t = {
    EN: {
      title: 'Exam Results',
      subtitle: 'Official academic performance reports.',
      currentTab: 'Current Term',
      historyTab: 'Performance Trends',
      termSelect: 'Select Academic Term',
      gpa: 'Overall GPA',
      totalMarks: 'Total Marks',
      attendance: 'Attendance',
      topper: 'Class Highest',
      classAvg: 'Class Average',
      download: 'Download Marksheet',
      feedback: 'Teacher\'s Feedback',
      compare: 'Class Comparison',
      congrats: 'Congratulations! You are the class topper!',
      subject: 'Subject',
      score: 'Your Score',
      grade: 'Grade',
      historyTitle: 'GPA Progress Chart',
      historySubtitle: 'Your academic growth journey across terms.',
      milestones: 'Academic Milestones',
      improvement: 'Improvement',
      overallAvg: 'Lifetime GPA',
      bestTerm: 'Best Performance',
      leaderboard: 'Class Leaderboard',
      leaderboardSub: 'Top 10 Performers'
    },
    BN: {
      title: 'পরীক্ষার ফলাফল',
      subtitle: 'অফিসিয়াল একাডেমিক পারফরম্যান্স রিপোর্ট।',
      currentTab: 'বর্তমান টার্ম',
      historyTab: 'পারফরম্যান্স ট্রেন্ড',
      termSelect: 'একাডেমিক টার্ম নির্বাচন করুন',
      gpa: 'সামগ্রিক জিপিএ',
      totalMarks: 'মোট নম্বর',
      attendance: 'উপস্থিতি',
      topper: 'ক্লাসে সর্বোচ্চ',
      classAvg: 'ক্লাস গড়',
      download: 'মার্কশীট ডাউনলোড করুন',
      feedback: 'শিক্ষকের মন্তব্য',
      compare: 'ক্লাস তুলনা',
      congrats: 'অভিনন্দন! আপনি ক্লাসের টপার!',
      subject: 'বিষয়',
      score: 'আপনার নম্বর',
      grade: 'গ্রেড',
      historyTitle: 'জিপিএ অগ্রগতি চার্ট',
      historySubtitle: 'টার্ম জুড়ে আপনার একাডেমিক বৃদ্ধির যাত্রা।',
      milestones: 'একাডেমিক মাইলফলক',
      improvement: 'উন্নতি',
      overallAvg: 'আজীবন জিপিএ',
      bestTerm: 'সেরা পারফরম্যান্স',
      leaderboard: 'ক্লাস লিডারবোর্ড',
      leaderboardSub: 'শীর্ষ ১০ জন শিক্ষার্থী'
    }
  }[lang];

  const calculateTotalMarks = () => {
    return MOCK_RESULTS_DATA.reduce((acc, curr) => acc + curr.marks, 0);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-16">
      {/* Header & Main Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 leading-tight">{t.title}</h2>
          <p className="text-slate-500 font-medium mt-1">{t.subtitle}</p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-[1.5rem] shadow-sm">
          <button
            onClick={() => setActiveTab('current')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'current' ? 'bg-teal-500 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            {t.currentTab}
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'history' ? 'bg-teal-500 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            {t.historyTab}
          </button>
        </div>
      </div>

      {activeTab === 'current' ? (
        <>
          {/* Term Switcher for Current Results */}
          <div className="flex items-center gap-3 p-1.5 bg-white border border-slate-200 rounded-[1.5rem] shadow-sm overflow-x-auto w-fit">
            {MOCK_TERMS.map(term => (
              <button
                key={term}
                onClick={() => setSelectedTerm(term)}
                className={`px-5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedTerm === term ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                {term}
              </button>
            ))}
          </div>

          {/* Stats Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-5 group hover:border-teal-200 transition-all">
              <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                <Trophy size={24} />
              </div>
              <div>
                <p className="text-3xl font-black text-slate-900">4.85</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t.gpa}</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-5 group hover:border-indigo-200 transition-all">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                <Target size={24} />
              </div>
              <div>
                <p className="text-3xl font-black text-slate-900">{calculateTotalMarks()}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t.totalMarks} <span className="text-slate-300">/ 500</span></p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-5 group hover:border-emerald-200 transition-all">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-3xl font-black text-slate-900">94%</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t.attendance}</p>
              </div>
            </div>
            <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl flex flex-col justify-center relative overflow-hidden group">
              <div className="relative z-10">
                <button className="w-full py-3 bg-teal-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 hover:bg-teal-400 transition-all">
                  <Download size={16} /> {t.download}
                </button>
              </div>
              <div className="absolute -bottom-6 -right-6 text-white/5 pointer-events-none group-hover:scale-110 transition-transform">
                <FileText size={100} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                  <h3 className="font-black text-slate-900 flex items-center gap-3">
                    <BarChart2 size={20} className="text-teal-500" />
                    {t.subject}-wise Performance
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50/50">
                      <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <th className="py-5 px-8">{t.subject}</th>
                        <th className="py-5 px-6">{t.score}</th>
                        <th className="py-5 px-6">{t.grade}</th>
                        <th className="py-5 px-8 text-right">{t.topper}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {MOCK_RESULTS_DATA.map((res) => {
                        const stats = CLASS_PERFORMANCE_STATS[res.subject] || { highestMark: 0 };
                        const isTopper = res.marks === stats.highestMark;
                        return (
                          <tr key={res.subject} className="group hover:bg-slate-50/30 transition-all">
                            <td className="py-6 px-8">
                              <p className="font-bold text-slate-900 text-sm">{res.subject}</p>
                            </td>
                            <td className="py-6 px-6">
                              <div className="flex flex-col gap-1.5">
                                <div className="flex items-center gap-4">
                                  <span className="text-xl font-black text-slate-900">{res.marks}%</span>
                                  <div className="flex-1 min-w-[100px] max-w-[140px] bg-slate-100 h-2 rounded-full overflow-hidden relative">
                                    <div 
                                      className="absolute inset-y-0 left-0 bg-slate-200/50" 
                                      style={{ width: `${stats.highestMark}%` }}
                                      title={`Class Highest: ${stats.highestMark}%`}
                                    ></div>
                                    <div className="absolute inset-y-0 left-0 bg-teal-500 rounded-full shadow-sm" style={{ width: `${res.marks}%` }}></div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">High Score:</span>
                                  <span className="text-[9px] font-black text-teal-600">{stats.highestMark}%</span>
                                  {isTopper && (
                                    <span className="inline-flex items-center gap-0.5 text-[8px] bg-yellow-400 text-white px-2 py-0.5 rounded-full font-black uppercase shadow-sm">
                                      <Check size={8} /> Topper
                                    </span>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="py-6 px-6">
                              <span className={`px-3 py-1 rounded-xl text-[10px] font-black border ${
                                res.grade === 'A+' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-blue-50 text-blue-700 border-blue-100'
                              }`}>
                                {res.grade}
                              </span>
                            </td>
                            <td className="py-6 px-8 text-right">
                              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border ${
                                isTopper ? 'bg-yellow-50 text-yellow-700 border-yellow-100' : 'bg-slate-50 text-slate-400 border-slate-100'
                              }`}>
                                {isTopper ? <Trophy size={14} fill="currentColor" /> : <Zap size={14} />}
                                <span className="text-[10px] font-black uppercase tracking-widest">
                                  {stats.highestMark}%
                                </span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
                <div className="relative z-10 flex items-center gap-8">
                  <div className="w-20 h-20 bg-teal-500 rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-teal-500/20">
                    <MessageSquare size={36} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-teal-400 uppercase tracking-[0.2em] mb-3">{t.feedback}</h4>
                    <p className="text-xl font-bold leading-relaxed italic">
                      "Mushfiqur has shown exceptional mathematical reasoning this term. His consistent performance in Science subjects is commendable."
                    </p>
                    <p className="mt-4 text-slate-400 font-bold text-sm">— Mr. Anisur Zaman</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
              {/* Class Leaderboard Section */}
              <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                <div className="p-8 border-b border-slate-50">
                  <h3 className="text-sm font-black text-slate-900 flex items-center gap-3">
                    <Crown size={20} className="text-yellow-500" />
                    {t.leaderboard}
                  </h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t.leaderboardSub}</p>
                </div>
                <div className="p-4 space-y-2 max-h-[500px] overflow-y-auto custom-scrollbar">
                  {MOCK_LEADERBOARD.map((item) => (
                    <div 
                      key={item.rank} 
                      className={`flex items-center justify-between p-4 rounded-3xl border transition-all ${
                        item.isCurrentUser 
                        ? 'bg-teal-50 border-teal-200 shadow-sm' 
                        : 'bg-white border-transparent hover:border-slate-100 hover:bg-slate-50/50'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-inner font-black text-[10px] ${
                          item.rank === 1 ? 'bg-yellow-500 text-white shadow-yellow-500/20' :
                          item.rank === 2 ? 'bg-slate-400 text-white shadow-slate-400/20' :
                          item.rank === 3 ? 'bg-amber-600 text-white shadow-amber-600/20' :
                          'bg-slate-100 text-slate-400'
                        }`}>
                          {item.rank <= 3 ? (
                            item.rank === 1 ? <Crown size={14} /> : 
                            item.rank === 2 ? <Medal size={14} /> : 
                            <Award size={14} />
                          ) : item.rank}
                        </div>
                        <div className="flex items-center gap-2">
                           {item.isCurrentUser && <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse"></div>}
                           <p className={`text-xs font-bold ${item.isCurrentUser ? 'text-teal-700' : 'text-slate-700'} truncate max-w-[100px]`}>
                             {item.name}
                           </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-black text-slate-900">{item.gpa}</p>
                        <p className="text-[9px] font-black text-slate-400 uppercase">{item.score.split('/')[0]} pts</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <TrendingUp size={16} className="text-teal-500" />
                  {t.compare}
                </h3>
                <div className="space-y-6">
                  {MOCK_RESULTS_DATA.slice(0, 3).map(res => {
                    const stats = CLASS_PERFORMANCE_STATS[res.subject] || { classAvg: 0 };
                    return (
                      <div key={res.subject}>
                        <div className="flex justify-between items-end mb-2">
                          <p className="text-xs font-bold text-slate-700">{res.subject}</p>
                          <span className="text-[10px] font-black text-slate-400">{res.marks}% vs {stats.classAvg}% Avg</span>
                        </div>
                        <div className="h-4 bg-slate-50 rounded-full relative overflow-hidden border border-slate-100">
                          <div className="absolute top-0 left-0 h-full bg-slate-200" style={{ width: `${stats.classAvg}%` }}></div>
                          <div className="absolute top-0 left-0 h-full bg-teal-500/50" style={{ width: `${res.marks}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl">
                <div className="relative z-10">
                  <Medal size={40} className="mb-6 text-indigo-200" />
                  <h4 className="text-xl font-black mb-2">Academic Goal</h4>
                  <p className="text-indigo-100 text-xs mb-8 opacity-80 leading-relaxed">
                    You are 0.15 GPA away from your goal of 5.00. Focus on Chemistry to close the gap!
                  </p>
                  <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white hover:translate-x-1 transition-all">
                    Set New Goal <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Historical Trends Tab Content */
        <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              {/* GPA Trend Chart */}
              <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm relative overflow-hidden">
                <div className="flex items-center justify-between mb-12">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">{t.historyTitle}</h3>
                    <p className="text-slate-500 font-medium">{t.historySubtitle}</p>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-500 font-black text-xs uppercase bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100">
                    <ArrowUpRight size={16} /> +14% {t.improvement}
                  </div>
                </div>
                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MOCK_HISTORICAL_GPA}>
                      <defs>
                        <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="term" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 800}}
                        dy={15}
                      />
                      <YAxis 
                        domain={[0, 5]} 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 800}}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          borderRadius: '24px', 
                          border: 'none', 
                          boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                          padding: '16px 24px'
                        }}
                        itemStyle={{ fontWeight: 800, color: '#0d9488' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="gpa" 
                        stroke="#0d9488" 
                        strokeWidth={6} 
                        fillOpacity={1} 
                        fill="url(#colorGpa)" 
                        animationDuration={1500}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Historical Term Table */}
              <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50">
                  <h3 className="font-black text-slate-900 flex items-center gap-3">
                    <History size={20} className="text-indigo-500" />
                    Past Academic Terms
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50/50">
                      <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <th className="py-5 px-8">Academic Session</th>
                        <th className="py-5 px-6">Result Status</th>
                        <th className="py-5 px-6">GPA Score</th>
                        <th className="py-5 px-8 text-right">Archive</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {[
                        { term: 'Class 8 (Final Exam 2023)', gpa: 4.75, status: 'Distinction' },
                        { term: 'Class 8 (Mid Term 2023)', gpa: 4.40, status: 'Excellent' },
                        { term: 'Class 7 (Final Exam 2022)', gpa: 4.50, status: 'Distinction' },
                        { term: 'Class 7 (Mid Term 2022)', gpa: 4.25, status: 'Good' },
                      ].map((h, i) => (
                        <tr key={i} className="group hover:bg-slate-50/30 transition-all">
                          <td className="py-6 px-8">
                            <p className="font-bold text-slate-900 text-sm">{h.term}</p>
                          </td>
                          <td className="py-6 px-6">
                            <span className="text-[10px] font-black uppercase text-indigo-500 bg-indigo-50 px-3 py-1 rounded-xl">
                              {h.status}
                            </span>
                          </td>
                          <td className="py-6 px-6">
                            <p className="text-xl font-black text-slate-900">{h.gpa}</p>
                          </td>
                          <td className="py-6 px-8 text-right">
                            <button className="p-2.5 bg-slate-50 text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 rounded-xl transition-all shadow-sm">
                              <Download size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
              {/* Overall Lifetime Stats */}
              <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
                <h3 className="text-[10px] font-black text-teal-400 uppercase tracking-widest mb-8">Academic Portfolio</h3>
                <div className="space-y-8">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">{t.overallAvg}</p>
                    <p className="text-4xl font-black text-white">4.55 <span className="text-xs text-slate-500 font-bold">/ 5.00</span></p>
                  </div>
                  <div className="h-px bg-white/10"></div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">{t.bestTerm}</p>
                    <p className="text-xl font-black text-teal-400">Class 9 (Mid Term)</p>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 text-white/5">
                  <TrendingUp size={160} />
                </div>
              </div>

              {/* Milestones Card */}
              <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Star size={16} className="text-yellow-500" fill="currentColor" />
                  {t.milestones}
                </h3>
                <div className="space-y-6">
                  {[
                    { title: 'Consistency King', desc: 'Maintained 4.5+ GPA for 3 terms', icon: Trophy, color: 'text-amber-500' },
                    { title: 'Math Genius', desc: 'Highest in Math for 2 years', icon: Award, color: 'text-teal-500' },
                    { title: 'Most Improved', desc: 'Class 8 Final Jumper', icon: Zap, color: 'text-indigo-500' },
                  ].map((m, i) => (
                    <div key={i} className="flex gap-4">
                      <div className={`shrink-0 w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center ${m.color}`}>
                        <m.icon size={20} />
                      </div>
                      <div>
                        <h5 className="text-xs font-black text-slate-900">{m.title}</h5>
                        <p className="text-[10px] text-slate-500 font-medium mt-0.5">{m.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-teal-500 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-teal-500/20">
                <div className="relative z-10">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">Next Step</p>
                  <h4 className="text-xl font-black mb-4">Board Exam Prep</h4>
                  <p className="text-xs opacity-90 leading-relaxed mb-6">Your current trend suggests you are on track for a GPA 5.00 in the Board Exams. Keep it up!</p>
                  <button className="w-full py-3 bg-white text-teal-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-teal-50 transition-all">
                    View Projected Result
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsView;
