
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Search, 
  Filter, 
  ChevronRight
} from 'lucide-react';

interface StudentsViewProps {
  user: any;
  lang: 'EN' | 'BN';
}

export const MOCK_STUDENTS = [
  { id: 'S101', name: 'Tanvir Hossain', class: 'Class 10-A', roll: '01', guardian: 'Abul Hossain', phone: '+880 1712-345678', gpa: '5.00', attendance: '98%', avatar: 'https://picsum.photos/seed/s101/200/200' },
  { id: 'S102', name: 'Mushfiqur Rahman', class: 'Class 9-Science', roll: '05', guardian: 'Mizanur Rahman', phone: '+880 1912-876543', gpa: '4.88', attendance: '94%', avatar: 'https://picsum.photos/seed/s102/200/200' },
  { id: 'S103', name: 'Nusrat Jahan', class: 'Class 10-A', roll: '12', guardian: 'Jahanara Begum', phone: '+880 1812-445566', gpa: '3.75', attendance: '82%', avatar: 'https://picsum.photos/seed/s103/200/200' },
  { id: 'S104', name: 'Rakib Ahmed', class: 'Class 10-B', roll: '04', guardian: 'Selim Ahmed', phone: '+880 1612-990011', gpa: '2.50', attendance: '65%', avatar: 'https://picsum.photos/seed/s104/200/200' },
  { id: 'S105', name: 'Sumaya Akter', class: 'Class 9-Commerce', roll: '02', guardian: 'Selina Begum', phone: '+880 1733-112233', gpa: '4.20', attendance: '89%', avatar: 'https://picsum.photos/seed/s105/200/200' },
];

const StudentsView: React.FC<StudentsViewProps> = ({ user, lang }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const t = {
    EN: { 
      title: 'Students Directory', 
      subtitle: 'Manage academic profiles and communication.', 
      search: 'Search students by name or ID...', 
      filter: 'Filter',
      stats: 'Student Metrics'
    },
    BN: { 
      title: 'শিক্ষার্থী তালিকা', 
      subtitle: 'একাডেমিক প্রোফাইল এবং যোগাযোগ পরিচালনা করুন।', 
      search: 'নাম বা আইডি দিয়ে শিক্ষার্থী খুঁজুন...', 
      filter: 'ফিল্টার',
      stats: 'শিক্ষার্থী পরিসংখ্যান'
    }
  }[lang];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 leading-tight">{t.title}</h2>
          <p className="text-slate-500 font-medium mt-1">{t.subtitle}</p>
        </div>
        <div className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-6 hidden lg:flex">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.stats}</p>
            <p className="text-xl font-black text-teal-600">1,245 Students</p>
          </div>
          <div className="w-px h-8 bg-slate-100"></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Batch</p>
            <p className="text-xl font-black text-indigo-600">24 Sections</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden min-h-[600px]">
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
           <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text"
                placeholder={t.search}
                className="pl-12 pr-6 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 transition-all w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
           <button className="px-6 py-3.5 bg-slate-50 text-slate-600 rounded-2xl border border-slate-100 hover:bg-slate-100 transition-all flex items-center gap-2 text-sm font-black uppercase tracking-widest">
              <Filter size={18} />
              {t.filter}
           </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50">
              <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="py-5 px-8">Roll / ID</th>
                <th className="py-5 px-6">Student Information</th>
                <th className="py-5 px-6 hidden md:table-cell">Batch / Class</th>
                <th className="py-5 px-6">Avg GPA</th>
                <th className="py-5 px-6 hidden md:table-cell">Attendance</th>
                <th className="py-5 px-8 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_STUDENTS.filter(s => 
                s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                s.id.toLowerCase().includes(searchTerm.toLowerCase())
              ).map((student) => (
                <tr 
                  key={student.id} 
                  onClick={() => navigate(`/students/${student.id}`)}
                  className="hover:bg-slate-50/50 transition-all cursor-pointer group"
                >
                  <td className="py-6 px-8">
                    <p className="text-sm font-black text-slate-400">{student.roll}</p>
                    <p className="text-[10px] text-slate-300 font-bold uppercase">{student.id}</p>
                  </td>
                  <td className="py-6 px-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl overflow-hidden ring-2 ring-white shadow-sm transition-transform group-hover:scale-110">
                        <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm group-hover:text-teal-600 transition-colors">{student.name}</h4>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{student.guardian}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-6 px-6 hidden md:table-cell">
                    <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-xl">{student.class}</span>
                  </td>
                  <td className="py-6 px-6">
                    <div className="flex items-center gap-2">
                       <span className="text-sm font-black text-slate-900">{student.gpa}</span>
                       <div className="w-1.5 h-1.5 rounded-full bg-teal-500"></div>
                    </div>
                  </td>
                  <td className="py-6 px-6 hidden md:table-cell">
                    <div className="flex flex-col gap-1">
                       <div className="w-24 bg-slate-100 h-1 rounded-full overflow-hidden">
                          <div className="bg-teal-500 h-full rounded-full" style={{ width: student.attendance }}></div>
                       </div>
                       <p className="text-[9px] font-black text-slate-400 uppercase">{student.attendance} Present</p>
                    </div>
                  </td>
                  <td className="py-6 px-8 text-right">
                     <button className="p-3 bg-slate-50 text-slate-300 group-hover:bg-slate-900 group-hover:text-white rounded-2xl transition-all shadow-sm">
                        <ChevronRight size={18} />
                     </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentsView;
