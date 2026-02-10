
import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  MoreHorizontal, 
  CheckCircle, 
  GraduationCap,
  Calendar,
  ChevronDown
} from 'lucide-react';
import { User, UserRole } from '../types';

interface StudentRowProps {
  student: {
    id: string;
    name: string;
    class: string;
    gpa: string;
    attendance: string;
    status: 'Pass' | 'Fail' | 'Ongoing';
  }
}

const StudentRow: React.FC<StudentRowProps> = ({ student }) => (
  <tr className="hover:bg-slate-50 transition-colors border-b border-slate-50 group">
    <td className="py-4 px-2">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400">
          {student.name.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-slate-900 text-sm">{student.name}</p>
          <p className="text-xs text-slate-400">ID: {student.id}</p>
        </div>
      </div>
    </td>
    <td className="py-4 px-2 text-sm text-slate-600 font-medium">{student.class}</td>
    <td className="py-4 px-2">
      <div className="flex items-center gap-1.5">
        <span className="font-bold text-slate-900">{student.gpa}</span>
        <span className="text-[10px] text-slate-400 px-1 py-0.5 bg-slate-100 rounded">AVG</span>
      </div>
    </td>
    <td className="py-4 px-2">
      <div className="w-24 bg-slate-100 h-1.5 rounded-full overflow-hidden">
        <div className="bg-teal-500 h-full rounded-full" style={{ width: student.attendance }}></div>
      </div>
      <p className="text-[10px] text-slate-400 mt-1 font-bold">{student.attendance} Attendance</p>
    </td>
    <td className="py-4 px-2">
      <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md ${
        student.status === 'Pass' ? 'bg-green-100 text-green-600' : 
        student.status === 'Ongoing' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'
      }`}>
        {student.status}
      </span>
    </td>
    <td className="py-4 px-2 text-right">
      <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-white rounded-lg transition-all">
        <MoreHorizontal size={18} />
      </button>
    </td>
  </tr>
);

const TeacherDashboard: React.FC<{ teacher: User }> = ({ teacher }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const stats = [
    { label: 'Total Students', value: '42', icon: Users, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'Average GPA', value: '4.25', icon: GraduationCap, color: 'bg-teal-50 text-teal-600' },
    { label: 'Today Attendance', value: '98%', icon: CheckCircle, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Pending Grades', value: '12', icon: Calendar, color: 'bg-amber-50 text-amber-600' },
  ];

  const MOCK_STUDENTS: any[] = [
    { id: 'S101', name: 'Tanvir Hossain', class: 'Class 10-A', gpa: '5.00', attendance: '95%', status: 'Pass' },
    { id: 'S102', name: 'Mushfiqur Rahman', class: 'Class 9-Science', gpa: '4.88', attendance: '94%', status: 'Pass' },
    { id: 'S103', name: 'Nusrat Jahan', class: 'Class 10-A', gpa: '3.75', attendance: '82%', status: 'Ongoing' },
    { id: 'S104', name: 'Rakib Ahmed', class: 'Class 10-B', gpa: '2.50', attendance: '65%', status: 'Fail' },
    { id: 'S105', name: 'Sumaya Akter', class: 'Class 9-Commerce', gpa: '4.20', attendance: '89%', status: 'Pass' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Academic Overview</h2>
          <p className="text-slate-500 text-sm">Welcome back, {teacher.name}. Managing your subjects for Class 9 & 10.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-slate-800 shadow-lg shadow-slate-900/10 transition-all flex items-center gap-2">
            Publish Results
            <ChevronDown size={16} />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 group hover:border-slate-300 transition-all">
            <div className={`p-3 rounded-2xl ${stat.color} transition-transform group-hover:scale-110`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-xl font-bold text-slate-900 mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Student List Section */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="font-bold text-slate-800">My Students</h3>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text"
                placeholder="Search by name or ID..."
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-200 transition-all w-full md:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-2 bg-slate-50 text-slate-600 rounded-xl border border-slate-100 hover:bg-slate-100 transition-all">
              <Filter size={18} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50">
              <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="py-4 px-6">Student</th>
                <th className="py-4 px-2">Batch/Class</th>
                <th className="py-4 px-2">Performance</th>
                <th className="py-4 px-2">Attendance</th>
                <th className="py-4 px-2">Status</th>
                <th className="py-4 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="px-4">
              {MOCK_STUDENTS.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map((s, i) => (
                <StudentRow key={i} student={s} />
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-slate-50 flex items-center justify-between">
          <p className="text-xs text-slate-400">Showing 5 of 42 students</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-slate-200 rounded-lg text-xs font-semibold hover:bg-slate-50 disabled:opacity-50">Prev</button>
            <button className="px-3 py-1 border border-slate-200 rounded-lg text-xs font-semibold hover:bg-slate-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
