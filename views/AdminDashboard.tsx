
import React from 'react';
import { 
  BarChart3, 
  Users, 
  UserSquare2, 
  Wallet, 
  Plus, 
  ArrowUpRight, 
  FileText,
  ShieldCheck
} from 'lucide-react';
import { User } from '../types';

const AdminDashboard: React.FC<{ admin: User }> = ({ admin }) => {
  const quickActions = [
    { label: 'Register Student', icon: Plus, color: 'bg-teal-50 text-teal-600' },
    { label: 'Add Teacher', icon: Plus, color: 'bg-blue-50 text-blue-600' },
    { label: 'System Audit', icon: ShieldCheck, color: 'bg-slate-100 text-slate-700' },
    { label: 'New Notice', icon: FileText, color: 'bg-orange-50 text-orange-600' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">System Control</h2>
          <p className="text-slate-500 text-sm">Managing Toiral School's infrastructure and operations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="font-bold text-slate-800 text-sm uppercase tracking-widest border-l-4 border-slate-900 pl-3">Quick Control</h3>
          <div className="grid grid-cols-1 gap-3">
            {quickActions.map((action, i) => (
              <button key={i} className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl hover:border-slate-300 hover:shadow-sm transition-all text-left">
                <div className={`p-2.5 rounded-xl ${action.color}`}>
                  <action.icon size={18} />
                </div>
                <span className="font-bold text-slate-700 text-sm">{action.label}</span>
              </button>
            ))}
          </div>

          <div className="bg-slate-900 rounded-3xl p-6 text-white overflow-hidden relative">
            <h4 className="font-bold mb-1">Fee Collection</h4>
            <p className="text-xs text-slate-400 mb-6">Current Month: October</p>
            <div className="space-y-4 relative z-10">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400">Total Collected</span>
                  <span className="font-bold text-teal-400">৳ 12,45,000</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-500 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <p className="text-[10px] text-slate-500">75% of target reached. ৳ 4,12,000 pending.</p>
            </div>
            <div className="absolute -bottom-4 -right-4 text-slate-800 opacity-30">
              <Wallet size={120} />
            </div>
          </div>
        </div>

        {/* Dashboard Analytics & Recent Logs */}
        <div className="lg:col-span-3 space-y-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Users size={20} />
                  </div>
                  <span className="flex items-center gap-1 text-green-500 text-[10px] font-bold">
                    +12% <ArrowUpRight size={10} />
                  </span>
                </div>
                <p className="text-2xl font-black text-slate-900">1,245</p>
                <p className="text-xs font-bold text-slate-400 uppercase mt-1">Total Students</p>
             </div>
             <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <UserSquare2 size={20} />
                  </div>
                  <span className="flex items-center gap-1 text-slate-400 text-[10px] font-bold">
                    Steady
                  </span>
                </div>
                <p className="text-2xl font-black text-slate-900">86</p>
                <p className="text-xs font-bold text-slate-400 uppercase mt-1">Total Teachers</p>
             </div>
             <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-teal-50 text-teal-600 rounded-lg">
                    <BarChart3 size={20} />
                  </div>
                  <span className="flex items-center gap-1 text-green-500 text-[10px] font-bold">
                    +4% <ArrowUpRight size={10} />
                  </span>
                </div>
                <p className="text-2xl font-black text-slate-900">8.42</p>
                <p className="text-xs font-bold text-slate-400 uppercase mt-1">School Avg GPA</p>
             </div>
           </div>

           <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                 <h3 className="font-bold text-slate-800">Recent System Activity</h3>
                 <button className="text-xs font-semibold text-slate-400 hover:text-slate-900 transition-colors">View All Logs</button>
              </div>
              <div className="space-y-4">
                {[
                  { user: 'Admin', action: 'Created new batch Class 11-B', time: '10 mins ago' },
                  { user: 'Mr. Anisur', action: 'Published Grade 10 results', time: '1 hour ago' },
                  { user: 'System', action: 'Monthly backup completed', time: '2 hours ago' },
                  { user: 'Accountant', action: 'Generated 500 fee receipts', time: 'Yesterday' }
                ].map((log, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50/50 border border-slate-50 transition-all hover:border-slate-200">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                      {log.user.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-slate-800 font-medium">
                        <span className="font-bold">{log.user}</span> {log.action}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{log.time}</p>
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
