
import React from 'react';
import { 
  UserCircle, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Droplets, 
  GraduationCap, 
  Hash, 
  Layers, 
  ShieldCheck, 
  Contact,
  CreditCard,
  History,
  Info
} from 'lucide-react';
import { User } from '../types';

interface ProfileViewProps {
  student: User;
  lang: 'EN' | 'BN';
}

const ProfileView: React.FC<ProfileViewProps> = ({ student, lang }) => {
  const t = {
    EN: {
      title: 'My Profile',
      personal: 'Personal Information',
      academic: 'Academic Identity',
      guardian: 'Guardian Details',
      contact: 'Contact Info',
      edit: 'Request Profile Edit',
      id: 'Student ID',
      roll: 'Roll Number',
      class: 'Class',
      section: 'Section',
      dob: 'Date of Birth',
      blood: 'Blood Group',
      admission: 'Admission Year',
      gender: 'Gender',
      address: 'Present Address',
      father: 'Father\'s Name',
      mother: 'Mother\'s Name',
      emergency: 'Emergency Contact'
    },
    BN: {
      title: 'আমার প্রোফাইল',
      personal: 'ব্যক্তিগত তথ্য',
      academic: 'একাডেমিক পরিচয়',
      guardian: 'অভিভাবকের তথ্য',
      contact: 'যোগাযোগের তথ্য',
      edit: 'প্রোফাইল সংশোধনের অনুরোধ',
      id: 'শিক্ষার্থী আইডি',
      roll: 'রোল নম্বর',
      class: 'শ্রেণী',
      section: 'শাখা',
      dob: 'জন্ম তারিখ',
      blood: 'রক্তের গ্রুপ',
      admission: 'ভর্তির বছর',
      gender: 'লিঙ্গ',
      address: 'বর্তমান ঠিকানা',
      father: 'পিতার নাম',
      mother: 'মাতার নাম',
      emergency: 'জরুরি যোগাযোগ'
    }
  }[lang];

  const InfoCard = ({ icon: Icon, label, value, colorClass = "text-slate-400" }: { icon: any, label: string, value: string, colorClass?: string }) => (
    <div className="flex flex-col p-5 bg-white border border-slate-100 rounded-3xl hover:border-teal-100 hover:shadow-sm transition-all group">
      <div className="flex items-center gap-3 mb-3">
        <div className={`p-2 bg-slate-50 rounded-xl ${colorClass} group-hover:scale-110 transition-transform`}>
          <Icon size={16} />
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
      </div>
      <p className="text-sm font-black text-slate-900">{value}</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-700 pb-12">
      <div className="flex flex-col md:flex-row items-center gap-8 bg-slate-900 p-10 rounded-[3rem] text-white relative overflow-hidden shadow-2xl shadow-slate-900/20">
        <div className="relative z-10 shrink-0">
          <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden ring-8 ring-white/10 shadow-2xl">
            <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-teal-500 p-2.5 rounded-2xl border-4 border-slate-900">
             <ShieldCheck size={18} />
          </div>
        </div>
        <div className="relative z-10 text-center md:text-left">
          <h2 className="text-3xl font-black mb-2">{student.name}</h2>
          <p className="text-teal-400 font-bold flex items-center justify-center md:justify-start gap-2">
            <GraduationCap size={18} />
            {student.class}
          </p>
          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">
             <div className="px-4 py-2 bg-white/10 rounded-xl border border-white/10 text-xs font-bold">
                ID: {student.id}
             </div>
             <div className="px-4 py-2 bg-white/10 rounded-xl border border-white/10 text-xs font-bold">
                Roll: {student.roll}
             </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Academic Info */}
          <section>
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
              <Layers size={18} className="text-teal-500" />
              {t.academic}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoCard icon={Hash} label={t.roll} value={student.roll || 'N/A'} colorClass="text-orange-500" />
              <InfoCard icon={Layers} label={t.section} value="Morning (A)" colorClass="text-blue-500" />
              <InfoCard icon={Calendar} label={t.admission} value="2022" colorClass="text-indigo-500" />
              <InfoCard icon={History} label="Academic Status" value="Active" colorClass="text-emerald-500" />
            </div>
          </section>

          {/* Personal Info */}
          <section>
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
              <UserCircle size={18} className="text-indigo-500" />
              {t.personal}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoCard icon={Calendar} label={t.dob} value="12 June 2008" colorClass="text-rose-500" />
              <InfoCard icon={Droplets} label={t.blood} value="O Positive (O+)" colorClass="text-red-500" />
              <InfoCard icon={Contact} label={t.gender} value="Male" colorClass="text-slate-500" />
              <InfoCard icon={MapPin} label={t.address} value="12/A Dhanmondi, Dhaka-1209" colorClass="text-teal-500" />
            </div>
          </section>

          {/* Guardian Info */}
          <section>
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
              <Contact size={18} className="text-orange-500" />
              {t.guardian}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoCard icon={UserCircle} label={t.father} value="Mizanur Rahman" colorClass="text-slate-600" />
              <InfoCard icon={UserCircle} label={t.mother} value="Selina Begum" colorClass="text-slate-600" />
              <InfoCard icon={Phone} label={t.emergency} value="+880 1712 345678" colorClass="text-teal-600" />
            </div>
          </section>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm text-center">
            <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
               <Info size={32} />
            </div>
            <h4 className="font-black text-slate-900 mb-2">{t.edit}</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-8">Personal information can only be edited by the school admin for security reasons.</p>
            <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10">
               Contact Office
            </button>
          </div>

          <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white relative overflow-hidden shadow-xl shadow-indigo-600/20">
             <div className="relative z-10">
                <CreditCard size={32} className="mb-4 text-indigo-200" />
                <h4 className="font-bold mb-2">Digital ID Card</h4>
                <p className="text-indigo-100 text-xs mb-6">Download your official Toiral digital ID card for school entry.</p>
                <button className="bg-white text-indigo-600 px-6 py-2.5 rounded-xl font-black text-xs hover:bg-indigo-50 transition-all">
                   Download ID
                </button>
             </div>
             <div className="absolute -bottom-6 -right-6 text-white/10">
                <ShieldCheck size={120} />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
