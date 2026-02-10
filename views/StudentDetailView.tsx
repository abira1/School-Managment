
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  UserCircle, 
  MapPin, 
  Phone, 
  Calendar, 
  Droplets, 
  GraduationCap, 
  Hash, 
  Layers, 
  ShieldCheck, 
  Contact,
  CreditCard,
  History,
  Info,
  ArrowLeft,
  PhoneCall,
  FileBarChart,
  ClipboardList
} from 'lucide-react';
import { MOCK_STUDENTS } from './StudentsView';

interface StudentDetailViewProps {
  lang: 'EN' | 'BN';
}

const StudentDetailView: React.FC<StudentDetailViewProps> = ({ lang }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = MOCK_STUDENTS.find(s => s.id === id);

  const t = {
    EN: {
      back: 'Back to Directory',
      profile: 'Student Profile',
      personal: 'Personal Information',
      academic: 'Academic Identity',
      guardian: 'Guardian Details',
      contact: 'Contact Info',
      edit: 'Request Record Edit',
      idLabel: 'Student ID',
      roll: 'Roll Number',
      class: 'Class',
      section: 'Section',
      dob: 'Date of Birth',
      blood: 'Blood Group',
      admission: 'Admission Year',
      gender: 'Gender',
      address: 'Present Address',
      father: "Father's Name",
      mother: "Mother's Name",
      emergency: 'Emergency Contact',
      call: 'Call Guardian',
      history: 'Academic History'
    },
    BN: {
      back: 'তালিকা ফিরে যান',
      profile: 'শিক্ষার্থী প্রোফাইল',
      personal: 'ব্যক্তিগত তথ্য',
      academic: 'একাডেমিক পরিচয়',
      guardian: 'অভিভাবকের তথ্য',
      contact: 'যোগাযোগের তথ্য',
      edit: 'রেকর্ড সংশোধনের অনুরোধ',
      idLabel: 'শিক্ষার্থী আইডি',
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
      emergency: 'জরুরি যোগাযোগ',
      call: 'অভিভাবককে কল দিন',
      history: 'একাডেমিক ইতিহাস'
    }
  }[lang];

  if (!student) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center text-slate-300 mb-6">
          <Info size={40} />
        </div>
        <h3 className="text-2xl font-black text-slate-900 mb-2">Student Not Found</h3>
        <p className="text-slate-500 mb-8">The student profile you're looking for doesn't exist.</p>
        <button 
          onClick={() => navigate('/students')}
          className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl"
        >
          {t.back}
        </button>
      </div>
    );
  }

  const InfoCard = ({ icon: Icon, label, value, colorClass = "text-slate-400" }: { icon: any, label: string, value: string, colorClass?: string }) => (
    <div className="flex flex-col p-6 bg-white border border-slate-100 rounded-[2rem] hover:border-teal-100 hover:shadow-md transition-all group">
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 bg-slate-50 rounded-xl ${colorClass} group-hover:scale-110 transition-transform`}>
          <Icon size={18} />
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
      </div>
      <p className="text-sm font-black text-slate-900">{value}</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in slide-in-from-right-8 duration-500 pb-20">
      {/* Navigation & Title */}
      <div className="flex items-center justify-between">
        <button 
          onClick={() => navigate('/students')}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-900 font-black text-[10px] uppercase tracking-widest transition-colors"
        >
          <ArrowLeft size={16} /> {t.back}
        </button>
        <div className="px-6 py-2 bg-white/50 backdrop-blur-sm border border-slate-100 rounded-full text-[10px] font-black uppercase text-teal-600">
           {t.profile} Audit Mode
        </div>
      </div>

      {/* Profile Banner */}
      <div className="flex flex-col md:flex-row items-center gap-10 bg-slate-900 p-12 rounded-[3.5rem] text-white relative overflow-hidden shadow-2xl shadow-slate-900/30">
        <div className="relative z-10 shrink-0">
          <div className="w-40 h-40 rounded-[3rem] overflow-hidden ring-[12px] ring-white/5 shadow-2xl">
            <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-teal-500 p-3.5 rounded-[1.25rem] border-[6px] border-slate-900 shadow-xl">
             <ShieldCheck size={20} />
          </div>
        </div>
        <div className="relative z-10 text-center md:text-left flex-1">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
             <div>
                <h2 className="text-4xl font-black mb-3">{student.name}</h2>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                   <span className="flex items-center gap-2 text-teal-400 font-bold text-sm bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
                      <GraduationCap size={16} />
                      {student.class}
                   </span>
                   <span className="text-slate-400 font-bold text-sm bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
                      ID: {student.id} • Roll: {student.roll}
                   </span>
                </div>
             </div>
             <div className="flex gap-4 justify-center">
                <div className="bg-white/5 border border-white/10 p-5 rounded-[2rem] text-center min-w-[120px]">
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Attendance</p>
                   <p className="text-2xl font-black text-teal-400">{student.attendance}</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-[2rem] text-center min-w-[120px]">
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">GPA Score</p>
                   <p className="text-2xl font-black text-indigo-400">{student.gpa}</p>
                </div>
             </div>
          </div>
        </div>
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-12">
          {/* Academic Identity */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-indigo-50 text-indigo-500 rounded-2xl shadow-sm">
                 <ClipboardList size={20} />
              </div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-[0.2em]">{t.academic}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <InfoCard icon={Hash} label={t.roll} value={student.roll} colorClass="text-orange-500" />
              <InfoCard icon={Layers} label={t.section} value="Morning (Science-A)" colorClass="text-blue-500" />
              <InfoCard icon={Calendar} label={t.admission} value="Academic Session 2022" colorClass="text-indigo-500" />
              <InfoCard icon={History} label="Current Status" value="Active / Enrolled" colorClass="text-emerald-500" />
            </div>
          </section>

          {/* Personal Information */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-rose-50 text-rose-500 rounded-2xl shadow-sm">
                 <UserCircle size={20} />
              </div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-[0.2em]">{t.personal}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <InfoCard icon={Calendar} label={t.dob} value="12 June 2008" colorClass="text-rose-500" />
              <InfoCard icon={Droplets} label={t.blood} value="O Positive (O+)" colorClass="text-red-500" />
              <InfoCard icon={Contact} label={t.gender} value="Male" colorClass="text-slate-500" />
              <InfoCard icon={MapPin} label={t.address} value="12/A Dhanmondi, Dhaka-1209" colorClass="text-teal-500" />
            </div>
          </section>

          {/* Guardian Details */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-orange-50 text-orange-500 rounded-2xl shadow-sm">
                 <Contact size={20} />
              </div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-[0.2em]">{t.guardian}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <InfoCard icon={UserCircle} label={t.father} value={student.guardian} colorClass="text-slate-600" />
              <InfoCard icon={UserCircle} label={t.mother} value="Selina Begum" colorClass="text-slate-600" />
              <div className="sm:col-span-2 p-6 bg-white border border-slate-100 rounded-[2rem] flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center">
                      <Phone size={20} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.emergency}</p>
                      <p className="text-sm font-black text-slate-900">{student.phone}</p>
                   </div>
                </div>
                <a href={`tel:${student.phone}`} className="flex items-center gap-2 px-6 py-3 bg-teal-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-teal-500/20 hover:scale-105 transition-all">
                   <PhoneCall size={14} /> {t.call}
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* Action Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm text-center">
            <div className="w-20 h-20 bg-slate-50 text-slate-900 rounded-[1.75rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
               <FileBarChart size={36} />
            </div>
            <h4 className="text-lg font-black text-slate-900 mb-3">{t.history}</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-10 px-4">View complete grade history, behavioral reports, and extra-curricular achievements for this student.</p>
            <button className="w-full py-4 bg-slate-900 text-white rounded-[1.5rem] font-black text-sm hover:bg-slate-800 transition-all shadow-2xl shadow-slate-900/20">
               View Full Report
            </button>
          </div>

          <div className="bg-indigo-600 p-10 rounded-[3rem] text-white relative overflow-hidden shadow-2xl shadow-indigo-600/20">
             <div className="relative z-10">
                <CreditCard size={40} className="mb-6 text-indigo-200" />
                <h4 className="text-xl font-black mb-3 leading-tight">Identity Management</h4>
                <p className="text-indigo-100 text-xs mb-10 opacity-80 leading-relaxed">Validate or regenerate the official school digital ID card and library permit for {student.name.split(' ')[0]}.</p>
                <button className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-xl">
                   Manage ID Card
                </button>
             </div>
             <ShieldCheck size={180} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
          </div>

          <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-100/50 flex items-start gap-4">
             <Info size={24} className="text-amber-600 shrink-0 mt-0.5" />
             <div>
                <h5 className="text-[10px] font-black text-amber-700 uppercase tracking-widest mb-1">Administrative Note</h5>
                <p className="text-[11px] font-bold text-amber-900/70 leading-relaxed">
                  Last academic update performed on Oct 12, 2024. All changes to student records are logged in the audit trail.
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetailView;
