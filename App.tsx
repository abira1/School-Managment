
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import StudentDashboard from './views/StudentDashboard';
import TeacherDashboard from './views/TeacherDashboard';
import AdminDashboard from './views/AdminDashboard';
import FeeManagement from './views/FeeManagement';
import NoticeBoard from './views/NoticeBoard';
import StudentsView from './views/StudentsView';
import LearningHub from './views/LearningHub';
import SettingsView from './views/SettingsView';
import Gradebook from './views/Gradebook';
import ResultsView from './views/ResultsView';
import TutorView from './views/TutorView';
import ProfileView from './views/ProfileView';
import ClassManagement from './views/ClassManagement';
import StudentDetailView from './views/StudentDetailView';
import AttendanceView from './views/AttendanceView';
import { UserRole, User } from './types';

const MOCK_USER: User = {
  id: 'S102',
  name: 'Mushfiqur Rahman',
  email: 'mushfiq@toiral.edu',
  role: UserRole.STUDENT,
  class: 'Class 9 (Science)',
  roll: '05',
  avatar: 'https://picsum.photos/seed/student/200/200'
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USER);
  const [lang, setLang] = useState<'EN' | 'BN'>('EN');

  const cycleRole = () => {
    const roles = [UserRole.STUDENT, UserRole.TEACHER, UserRole.ADMIN];
    const nextIdx = (roles.indexOf(currentUser.role) + 1) % roles.length;
    const nextRole = roles[nextIdx];
    
    const baseInfo = {
      [UserRole.STUDENT]: { name: 'Mushfiqur Rahman', id: 'S102', avatar: 'https://picsum.photos/seed/student/200/200', class: 'Class 9 (Science)', roll: '05' },
      [UserRole.TEACHER]: { name: 'Mr. Anisur Zaman', id: 'T401', avatar: 'https://picsum.photos/seed/teacher/200/200' },
      [UserRole.ADMIN]: { name: 'Super Admin', id: 'A001', avatar: 'https://picsum.photos/seed/admin/200/200' }
    };

    setCurrentUser({
      ...currentUser,
      role: nextRole,
      ...baseInfo[nextRole]
    });
  };

  return (
    <HashRouter>
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        <button 
          onClick={() => setLang(l => l === 'EN' ? 'BN' : 'EN')}
          className="bg-white/80 backdrop-blur shadow-lg border border-slate-200 px-4 py-2 rounded-full text-xs font-bold hover:bg-white transition-all text-slate-700"
        >
          {lang === 'EN' ? 'বাংলা' : 'English'}
        </button>
        <button 
          onClick={cycleRole}
          className="bg-white/80 backdrop-blur shadow-lg border border-slate-200 px-4 py-2 rounded-full text-xs font-semibold hover:bg-white transition-all flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
          Role: {currentUser.role}
        </button>
      </div>

      <Layout user={currentUser} lang={lang}>
        <Routes>
          <Route path="/" element={
            currentUser.role === UserRole.STUDENT ? <StudentDashboard student={currentUser} lang={lang} /> :
            currentUser.role === UserRole.TEACHER ? <TeacherDashboard teacher={currentUser} lang={lang} /> :
            <AdminDashboard admin={currentUser} lang={lang} />
          } />
          <Route path="/students" element={<StudentsView user={currentUser} lang={lang} />} />
          <Route path="/students/:id" element={<StudentDetailView lang={lang} />} />
          <Route path="/classes" element={<ClassManagement user={currentUser} lang={lang} />} />
          <Route path="/attendance" element={<AttendanceView user={currentUser} lang={lang} />} />
          <Route path="/learning" element={<LearningHub user={currentUser} lang={lang} />} />
          <Route path="/fees" element={<FeeManagement user={currentUser} lang={lang} />} />
          <Route path="/notices" element={<NoticeBoard user={currentUser} lang={lang} />} />
          <Route path="/settings" element={<SettingsView user={currentUser} lang={lang} />} />
          <Route path="/gradebook" element={<Gradebook user={currentUser} lang={lang} />} />
          <Route path="/results" element={<ResultsView user={currentUser} lang={lang} />} />
          <Route path="/tutor" element={<TutorView user={currentUser} lang={lang} />} />
          <Route path="/profile" element={<ProfileView student={currentUser} lang={lang} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
