
import React from 'react';
import { 
  Settings, 
  Palette, 
  ShieldCheck, 
  Bell, 
  Database, 
  Smartphone,
  ChevronRight
} from 'lucide-react';

interface SettingsViewProps {
  user: any;
  lang: 'EN' | 'BN';
}

const SettingsView: React.FC<SettingsViewProps> = ({ user, lang }) => {
  const t = {
    EN: { title: 'System Settings', sub: 'Control school identity and platform behavior.', school: 'School Branding', notifications: 'Notification Logs', privacy: 'Privacy & Security' },
    BN: { title: 'সিস্টেম সেটিংস', sub: 'স্কুলের পরিচয় এবং প্ল্যাটফর্মের আচরণ নিয়ন্ত্রণ করুন।', school: 'স্কুল ব্র্যান্ডিং', notifications: 'নোটিফিকেশন লগ', privacy: 'গোপনীয়তা এবং নিরাপত্তা' }
  }[lang];

  const SettingRow = ({ icon: Icon, label, desc, color }: any) => (
    <div className="flex items-center justify-between p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:border-slate-300 transition-all cursor-pointer group">
       <div className="flex items-center gap-5">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${color} text-white shadow-lg`}>
             <Icon size={24} />
          </div>
          <div>
             <h4 className="font-bold text-slate-900">{label}</h4>
             <p className="text-xs text-slate-400 font-medium">{desc}</p>
          </div>
       </div>
       <ChevronRight size={20} className="text-slate-300 group-hover:text-slate-900 transition-colors" />
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto space-y-10">
       <div className="text-center">
          <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center mx-auto mb-4">
             <Settings size={32} />
          </div>
          <h2 className="text-3xl font-black text-slate-900">{t.title}</h2>
          <p className="text-slate-500 mt-2 font-medium">{t.sub}</p>
       </div>

       <div className="space-y-4">
          <SettingRow 
            icon={Palette} 
            label={t.school} 
            desc="Logo, themes, and official name." 
            color="bg-teal-500" 
          />
          <SettingRow 
            icon={Smartphone} 
            label="App Configuration" 
            desc="Control student app features and limits." 
            color="bg-indigo-500" 
          />
          <SettingRow 
            icon={Bell} 
            label={t.notifications} 
            desc="Manage automated SMS and Email alerts." 
            color="bg-orange-500" 
          />
          <SettingRow 
            icon={Database} 
            label="Backup & Restore" 
            desc="Historical data export and system state." 
            color="bg-slate-700" 
          />
          <SettingRow 
            icon={ShieldCheck} 
            label={t.privacy} 
            desc="Encryption and role permission audits." 
            color="bg-emerald-500" 
          />
       </div>

       <div className="p-8 bg-blue-50 border border-blue-100 rounded-[2rem] text-center">
          <p className="text-sm font-bold text-blue-900 mb-2">Technical Support Contact</p>
          <p className="text-xs text-blue-700 leading-relaxed mb-6">Need custom features or running into issues? Our technical support team is available 24/7 for Toiral Schools.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-600/20">
             Open Support Ticket
          </button>
       </div>
    </div>
  );
};

export default SettingsView;
