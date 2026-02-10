
import React, { useState } from 'react';
import { 
  CreditCard, 
  Download, 
  Search, 
  ArrowLeft, 
  Plus, 
  Info, 
  TrendingUp, 
  Receipt,
  AlertCircle,
  CheckCircle2,
  Users,
  Calendar,
  Send,
  MoreVertical,
  DollarSign,
  ChevronRight,
  Filter
} from 'lucide-react';
import { User, UserRole } from '../types';

const MOCK_STUDENTS_FEES = [
  { id: 'S101', name: 'Tanvir Hossain', roll: '01', totalDue: 3500, status: 'Due' },
  { id: 'S102', name: 'Mushfiqur Rahman', roll: '05', totalDue: 0, status: 'Paid' },
  { id: 'S103', name: 'Nusrat Jahan', roll: '12', totalDue: 7000, status: 'Overdue' },
  { id: 'S104', name: 'Rakib Ahmed', roll: '04', totalDue: 3500, status: 'Due' },
  { id: 'S105', name: 'Sumaya Akter', roll: '02', totalDue: 0, status: 'Paid' },
  { id: 'S106', name: 'Arif Islam', roll: '06', totalDue: 10500, status: 'Overdue' },
];

const MOCK_MONTHLY_FEES = [
  { month: 'January', amount: 3500, status: 'Paid', date: '2024-01-10', method: 'bKash' },
  { month: 'February', amount: 3500, status: 'Paid', date: '2024-02-05', method: 'Cash' },
  { month: 'March', amount: 3500, status: 'Paid', date: '2024-03-12', method: 'Nagad' },
  { month: 'April', amount: 3500, status: 'Due', date: '-', method: '-' },
  { month: 'May', amount: 3500, status: 'Due', date: '-', method: '-' },
];

const FeeManagement: React.FC<{ user: User, lang: 'EN' | 'BN' }> = ({ user, lang }) => {
  const isStudent = user.role === UserRole.STUDENT;
  const isAdminOrTeacher = user.role === UserRole.TEACHER || user.role === UserRole.ADMIN;
  
  const [activeStudentId, setActiveStudentId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'due' | 'paid'>('all');

  const t = {
    EN: {
      title: isStudent ? 'Your Payments' : 'Fee Collection Control',
      sub: isStudent ? 'Track your tuition and extra charges.' : 'Manage class-wide billing and student accounts.',
      search: 'Search student by Name or ID...',
      collect: 'Manage Fees',
      paid: 'Complete',
      due: 'Pending',
      overdue: 'Overdue',
      history: 'Billing History',
      profile: 'Financial Profile',
      updateStatus: 'Update Payment Status',
      generate: 'Generate Receipt',
      back: 'Back to List',
      summary: 'Collection Summary',
      totalCollected: 'Total Collected',
      totalPending: 'Total Pending',
      payNow: 'Pay Online',
      markPaid: 'Mark as Paid',
      remind: 'Send Reminder',
      status: 'Status',
      all: 'All Students',
      onlyDue: 'Due Only',
      onlyPaid: 'Paid Only'
    },
    BN: {
      title: isStudent ? 'আপনার পেমেন্ট' : 'ফি কালেকশন কন্ট্রোল',
      sub: isStudent ? 'আপনার টিউশন এবং অতিরিক্ত চার্জ ট্র্যাক করুন।' : 'ক্লাস-ভিত্তিক বিলিং এবং শিক্ষার্থীদের অ্যাকাউন্ট পরিচালনা করুন।',
      search: 'নাম বা আইডি দিয়ে খুঁজুন...',
      collect: 'ফি পরিচালনা',
      paid: 'সম্পূর্ণ',
      due: 'বকেয়া',
      overdue: 'অতিরিক্ত বকেয়া',
      history: 'বিলিং ইতিহাস',
      profile: 'ফিনান্সিয়াল প্রোফাইল',
      updateStatus: 'পেমেন্ট স্ট্যাটাস আপডেট',
      generate: 'রশিদ তৈরি করুন',
      back: 'তালিকায় ফিরে যান',
      summary: 'কালেকশন সামারি',
      totalCollected: 'মোট সংগৃহীত',
      totalPending: 'মোট বকেয়া',
      payNow: 'অনলাইনে পে করুন',
      markPaid: 'পরিশোধিত হিসেবে চিহ্নিত করুন',
      remind: 'রিমাইন্ডার পাঠান',
      status: 'অবস্থা',
      all: 'সব শিক্ষার্থী',
      onlyDue: 'শুধু বকেয়া',
      onlyPaid: 'শুধু পরিশোধিত'
    }
  }[lang];

  const activeStudent = MOCK_STUDENTS_FEES.find(s => s.id === activeStudentId);

  // --- STUDENT VIEW ---
  if (isStudent) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h2 className="text-3xl font-black text-slate-900">{t.title}</h2>
            <p className="text-slate-500 text-sm font-medium">{t.sub}</p>
          </div>
          <button className="bg-teal-500 text-white px-8 py-4 rounded-[1.5rem] font-black text-sm shadow-xl shadow-teal-500/20 hover:scale-105 transition-all flex items-center gap-2">
            <CreditCard size={20} /> {t.payNow}
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-slate-50 flex items-center gap-3">
                 <div className="p-2 bg-slate-50 text-slate-400 rounded-xl"><Calendar size={20}/></div>
                 <h3 className="font-bold text-slate-900">{t.history}</h3>
              </div>
              <table className="w-full text-left">
                 <thead className="bg-slate-50/50">
                    <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                       <th className="py-5 px-8">Month</th>
                       <th className="py-5 px-6">Amount</th>
                       <th className="py-5 px-6">Status</th>
                       <th className="py-5 px-8 text-right">Receipt</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-50">
                    {MOCK_MONTHLY_FEES.map((fee, i) => (
                       <tr key={i} className="hover:bg-slate-50/30">
                          <td className="py-6 px-8">
                             <p className="font-bold text-slate-900 text-sm">{fee.month}</p>
                             <p className="text-[10px] text-slate-400 font-bold uppercase">{fee.date !== '-' ? `Paid on ${fee.date}` : 'Unpaid'}</p>
                          </td>
                          <td className="py-6 px-6 font-black text-slate-700">৳ {fee.amount.toLocaleString()}</td>
                          <td className="py-6 px-6">
                             <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                fee.status === 'Paid' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-orange-50 text-orange-600 border border-orange-100'
                             }`}>
                                {fee.status === 'Paid' ? t.paid : t.due}
                             </span>
                          </td>
                          <td className="py-6 px-8 text-right">
                             {fee.status === 'Paid' ? (
                                <button className="p-2 bg-slate-50 text-slate-400 hover:text-teal-500 hover:bg-teal-50 rounded-xl transition-all"><Download size={18} /></button>
                             ) : (
                                <button className="text-teal-600 font-black text-xs uppercase hover:underline">{t.payNow}</button>
                             )}
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
           <div className="space-y-6">
              <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl">
                 <TrendingUp size={48} className="text-teal-500/20 absolute -right-4 -bottom-4" />
                 <h3 className="text-lg font-black mb-6 text-teal-400">{t.summary}</h3>
                 <div className="space-y-4 relative z-10">
                    <div className="p-5 bg-white/5 border border-white/10 rounded-2xl">
                       <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Already Paid (2024)</p>
                       <p className="text-2xl font-black text-emerald-400">৳ 10,500</p>
                    </div>
                    <div className="p-5 bg-white/5 border border-white/10 rounded-2xl">
                       <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Outstanding Balance</p>
                       <p className="text-2xl font-black text-orange-400">৳ 7,000</p>
                    </div>
                 </div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                    <Info size={16} className="text-blue-500" /> Need Assistance?
                 </h4>
                 <p className="text-xs text-slate-500 leading-relaxed mb-6">If you have questions about your fee structure or payment methods, please visit the accounts office during school hours.</p>
                 <button className="w-full py-3 bg-slate-50 text-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-100 hover:bg-slate-100">Contact Accounts</button>
              </div>
           </div>
        </div>
      </div>
    );
  }

  // --- TEACHER/ADMIN VIEW ---
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {activeStudentId && activeStudent ? (
        // Detailed Financial Profile View
        <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
           <div className="flex items-center justify-between">
              <button 
                onClick={() => setActiveStudentId(null)} 
                className="flex items-center gap-2 text-slate-400 hover:text-slate-900 font-bold text-[10px] uppercase tracking-widest transition-colors"
              >
                <ArrowLeft size={16} /> {t.back}
              </button>
              <div className="flex gap-2">
                 <button className="p-2 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all shadow-sm"><Receipt size={18}/></button>
                 <button className="p-2 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-rose-500 transition-all shadow-sm"><AlertCircle size={18}/></button>
              </div>
           </div>

           <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                 <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-teal-500 rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-teal-500/20"><Users size={36} /></div>
                    <div>
                       <h3 className="text-4xl font-black">{activeStudent.name}</h3>
                       <div className="flex gap-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-2">
                          <span>Roll: {activeStudent.roll}</span>
                          <span className="w-1 h-1 bg-slate-700 rounded-full mt-1.5"></span>
                          <span>ID: {activeStudent.id}</span>
                          <span className="w-1 h-1 bg-slate-700 rounded-full mt-1.5"></span>
                          <span>Class 9 Science</span>
                       </div>
                    </div>
                 </div>
                 <div className="flex items-center gap-8 bg-white/5 border border-white/10 p-6 rounded-[2rem] backdrop-blur">
                    <div className="text-center">
                       <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{t.totalPending}</p>
                       <p className="text-3xl font-black text-orange-400">৳ {activeStudent.totalDue.toLocaleString()}</p>
                    </div>
                    <div className="w-px h-12 bg-white/10"></div>
                    <div className="text-center">
                       <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{t.status}</p>
                       <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                          activeStudent.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-orange-500/10 text-orange-400'
                       }`}>
                          {activeStudent.status === 'Paid' ? t.paid : t.due}
                       </span>
                    </div>
                 </div>
              </div>
              <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                 <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                    <h4 className="font-black text-slate-900 flex items-center gap-3"><Receipt size={20} className="text-teal-500" />{t.history}</h4>
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all">
                       <Plus size={14} /> Add Misc Charge
                    </button>
                 </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead className="bg-slate-50/50">
                          <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                             <th className="py-5 px-8">Billing Period</th>
                             <th className="py-5 px-6">Fee Type</th>
                             <th className="py-5 px-6">Amount</th>
                             <th className="py-5 px-8 text-right">Payment Status</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-slate-50">
                          {MOCK_MONTHLY_FEES.map((fee, i) => (
                            <tr key={i} className="hover:bg-slate-50/30 group">
                               <td className="py-6 px-8">
                                  <p className="font-bold text-slate-900 text-sm">{fee.month}</p>
                                  <p className="text-[10px] text-slate-400 font-bold uppercase">{fee.status === 'Paid' ? `Received: ${fee.date}` : 'Awaiting Payment'}</p>
                               </td>
                               <td className="py-6 px-6">
                                  <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">Tuition Fee</span>
                               </td>
                               <td className="py-6 px-6 font-black text-slate-900 text-sm">৳ {fee.amount.toLocaleString()}</td>
                               <td className="py-6 px-8 text-right">
                                  {fee.status === 'Paid' ? (
                                     <div className="flex items-center justify-end gap-3">
                                        <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[9px] font-black uppercase border border-emerald-100">
                                           <CheckCircle2 size={12} /> {t.paid}
                                        </div>
                                        <button className="p-2 text-slate-300 hover:text-slate-900 transition-colors"><MoreVertical size={16} /></button>
                                     </div>
                                  ) : (
                                     <button className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase shadow-lg shadow-slate-900/10 hover:bg-slate-800 transition-all">
                                        {t.markPaid}
                                     </button>
                                  )}
                               </td>
                            </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                 <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2"><DollarSign size={18} className="text-teal-500" /> Payment Controls</h4>
                    <div className="space-y-4">
                       <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Select Payment Method</p>
                          <select className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs font-black text-slate-700 focus:outline-none">
                             <option>Cash Collection</option>
                             <option>bKash Merchant</option>
                             <option>Bank Deposit</option>
                          </select>
                       </div>
                       <button className="w-full py-4 bg-teal-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-teal-500/20 hover:bg-teal-600 transition-all flex items-center justify-center gap-2">
                          <Receipt size={16} /> {t.generate}
                       </button>
                       <button className="w-full py-4 bg-white text-rose-500 border border-rose-100 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-50 transition-all flex items-center justify-center gap-2">
                          <Send size={16} /> {t.remind}
                       </button>
                    </div>
                 </div>

                 <div className="bg-blue-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-blue-600/20">
                    <div className="relative z-10">
                       <h4 className="font-bold mb-2">Automated Billing</h4>
                       <p className="text-blue-100 text-[10px] mb-6 leading-relaxed opacity-80">This student is enrolled in the Monthly SMS Notification service. Reminders are sent on the 5th of every month.</p>
                       <button className="bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all">
                          Configure Alerts
                       </button>
                    </div>
                    <AlertCircle size={80} className="absolute -right-4 -bottom-4 text-white opacity-10" />
                 </div>
              </div>
           </div>
        </div>
      ) : (
        // Teacher/Admin Main Student List View
        <div className="space-y-8">
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                 <h2 className="text-3xl font-black text-slate-900">{t.title}</h2>
                 <p className="text-slate-500 text-sm font-medium">{t.sub}</p>
              </div>
              <div className="flex gap-4">
                 <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
                    <div>
                       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.totalCollected}</p>
                       <p className="text-xl font-black text-teal-600">৳ 12.4L</p>
                    </div>
                    <div className="w-px h-10 bg-slate-100"></div>
                    <div>
                       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.totalPending}</p>
                       <p className="text-xl font-black text-orange-500">৳ 2.1L</p>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-slate-50 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                 <div className="flex items-center gap-3 p-1 bg-slate-100 rounded-2xl w-fit">
                    <button 
                       onClick={() => setActiveTab('all')}
                       className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                       {t.all}
                    </button>
                    <button 
                       onClick={() => setActiveTab('due')}
                       className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'due' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                       {t.onlyDue}
                    </button>
                 </div>
                 <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                       type="text" 
                       placeholder={t.search} 
                       value={searchTerm} 
                       onChange={(e) => setSearchTerm(e.target.value)} 
                       className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-12 pr-6 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 transition-all" 
                    />
                 </div>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-slate-50/50">
                       <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          <th className="py-5 px-8">Roll / ID</th>
                          <th className="py-5 px-6">Student Information</th>
                          <th className="py-5 px-6">Outstanding Due</th>
                          <th className="py-5 px-6">Payment Status</th>
                          <th className="py-5 px-8 text-right">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                       {MOCK_STUDENTS_FEES
                        .filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()))
                        .filter(s => {
                           if (activeTab === 'due') return s.status !== 'Paid';
                           if (activeTab === 'paid') return s.status === 'Paid';
                           return true;
                        })
                        .map((student) => (
                          <tr key={student.id} className="hover:bg-slate-50/30 group transition-all">
                             <td className="py-6 px-8">
                                <p className="font-black text-slate-400 text-sm">{student.roll}</p>
                                <p className="text-[10px] text-slate-300 font-bold uppercase">{student.id}</p>
                             </td>
                             <td className="py-6 px-6">
                                <div className="flex items-center gap-4">
                                   <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-slate-400 text-xs group-hover:bg-white shadow-sm transition-all">
                                      {student.name.charAt(0)}
                                   </div>
                                   <div>
                                      <p className="font-bold text-slate-900 text-sm">{student.name}</p>
                                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Class 9 Science</p>
                                   </div>
                                </div>
                             </td>
                             <td className="py-6 px-6 font-black text-slate-900 text-sm">
                                ৳ {student.totalDue.toLocaleString()}
                             </td>
                             <td className="py-6 px-6">
                                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                   student.status === 'Paid' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                   student.status === 'Overdue' ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-orange-50 text-orange-600 border border-orange-100'
                                }`}>
                                   {student.status === 'Paid' ? <CheckCircle2 size={12} /> : <div className={`w-1.5 h-1.5 rounded-full ${student.status === 'Overdue' ? 'bg-rose-500' : 'bg-orange-500'} animate-pulse`} />}
                                   {student.status === 'Paid' ? t.paid : student.status === 'Overdue' ? t.overdue : t.due}
                                </div>
                             </td>
                             <td className="py-6 px-8 text-right">
                                <button 
                                   onClick={() => setActiveStudentId(student.id)} 
                                   className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-slate-900/10 hover:bg-slate-800 transition-all flex items-center gap-2 ml-auto"
                                >
                                   {t.collect}
                                   <ChevronRight size={14} />
                                </button>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default FeeManagement;
