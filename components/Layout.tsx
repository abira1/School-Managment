
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CreditCard, 
  Bell, 
  BookOpen, 
  LogOut,
  Users,
  Settings,
  GraduationCap,
  Globe,
  ClipboardList,
  Sparkles,
  UserCircle,
  FileText,
  School,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';
import { User, UserRole } from '../types';

interface LayoutProps {
  children: React.Node;
  user: User;
  lang: 'EN' | 'BN';
}

const Layout: React.FC<LayoutProps> = ({ children, user, lang }) => {
  const isStudent = user.role === UserRole.STUDENT;
  const isTeacher = user.role === UserRole.TEACHER;
  const isAdmin = user.role === UserRole.ADMIN;
  const location = useLocation();

  const t = {
    EN: {
      dashboard: 'Home',
      students: 'Students',
      fees: isStudent ? 'Fees' : 'Fees',
      notices: 'Notices',
      learning: 'Learning',
      settings: 'Settings',
      gradebook: 'Grades',
      results: 'Results',
      tutor: 'Tutor',
      profile: 'Profile',
      logout: 'Sign Out',
      mgmt: 'Management',
      classes: 'Classes',
      attendance: 'Presence'
    },
    BN: {
      dashboard: 'হোম',
      students: 'শিক্ষার্থী',
      fees: isStudent ? 'ফি' : 'ফি',
      notices: 'নোটিশ',
      learning: 'লার্নিং',
      settings: 'সেটিংস',
      gradebook: 'গ্রেড',
      results: 'ফলাফল',
      tutor: 'টিউটর',
      profile: 'প্রোফাইল',
      logout: 'লগ আউট',
      mgmt: 'ম্যানেজমেন্ট',
      classes: 'ক্লাস',
      attendance: 'উপস্থিতি'
    }
  }[lang];

  const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
    <NavLink 
      to={to}
      className={({ isActive }) => `
        flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
        ${isActive 
          ? (isStudent ? 'bg-teal-500 text-white shadow-md' : 'bg-slate-800 text-white shadow-md') 
          : 'text-slate-600 hover:bg-slate-100'}
      `}
    >
      <Icon size={20} />
      <span className="font-medium text-sm">{label}</span>
    </NavLink>
  );

  const MobileBottomNavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => {
    const isActive = location.pathname === to;
    return (
      <NavLink 
        to={to}
        className={`flex flex-col items-center justify-center flex-1 gap-1 py-2 transition-all duration-300 relative ${
          isActive 
            ? (isStudent ? 'text-teal-600 scale-110' : 'text-slate-900 scale-110') 
            : 'text-slate-400'
        }`}
      >
        <div className={`p-1.5 rounded-xl transition-colors ${isActive ? (isStudent ? 'bg-teal-50' : 'bg-slate-100') : ''}`}>
          <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
        </div>
        <span className="text-[10px] font-black uppercase tracking-tighter leading-none">{label}</span>
        {isActive && (
          <div className={`absolute -top-1 w-8 h-1 rounded-full ${isStudent ? 'bg-teal-500' : 'bg-slate-900'} animate-in slide-in-from-top-1`} />
        )}
      </NavLink>
    );
  };

  return (
    <div className={`min-h-screen flex flex-col md:flex-row ${isStudent ? 'student-theme' : 'admin-theme'} bg-[#F9FAFB]`}>
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col sticky top-0 h-screen hidden md:flex">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isStudent ? 'bg-teal-500' : 'bg-slate-900'} text-white`}>
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-none">Toiral</h1>
              <p className="text-[10px] text-slate-500 font-medium tracking-widest uppercase">{t.mgmt}</p>
            </div>
          </div>

          <nav className="space-y-1">
            <NavItem to="/" icon={LayoutDashboard} label={t.dashboard} />
            {isStudent && <NavItem to="/profile" icon={UserCircle} label={t.profile} />}
            {isStudent && <NavItem to="/tutor" icon={Sparkles} label={t.tutor} />}
            {isStudent && <NavItem to="/results" icon={FileText} label={t.results} />}
            {(isAdmin || isTeacher) && <NavItem to="/students" icon={Users} label={t.students} />}
            {(isAdmin || isTeacher) && <NavItem to="/attendance" icon={CheckCircle2} label={t.attendance} />}
            {isAdmin && <NavItem to="/classes" icon={School} label={t.classes} />}
            {(isAdmin || isTeacher) && <NavItem to="/gradebook" icon={ClipboardList} label={t.gradebook} />}
            <NavItem to="/fees" icon={CreditCard} label={t.fees} />
            <NavItem to="/notices" icon={Bell} label={t.notices} />
            {isStudent && <NavItem to="/learning" icon={BookOpen} label={t.learning} />}
            {isAdmin && <NavItem to="/settings" icon={Settings} label={t.settings} />}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-100">
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white" />
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
              <p className="text-[10px] text-slate-500 font-medium uppercase">{user.role}</p>
            </div>
          </div>
          <button className="w-full mt-4 flex items-center justify-center gap-2 text-slate-400 hover:text-red-500 transition-colors text-sm py-2">
            <LogOut size={16} />
            <span>{t.logout}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Responsive Header */}
        <header className="h-16 bg-white/80 backdrop-blur-lg border-b border-slate-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-40 transition-all">
          <div className="flex items-center gap-3">
            {/* Mobile Brand / Profile Trigger */}
            <div className="md:hidden flex items-center gap-3">
               <NavLink to="/profile" className="w-10 h-10 rounded-xl bg-slate-100 overflow-hidden ring-2 ring-white shadow-sm block">
                 <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
               </NavLink>
               <div>
                 <h1 className="text-sm font-black text-slate-900 leading-none">Toiral</h1>
                 <p className="text-[9px] text-teal-600 font-black uppercase tracking-widest mt-0.5">{user.class || user.role}</p>
               </div>
            </div>
            
            <div className="hidden md:block">
              <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest">
                {new Date().toLocaleDateString(lang === 'BN' ? 'bn-BD' : 'en-BD', { weekday: 'long', day: 'numeric', month: 'long' })}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-full text-[10px] font-black text-slate-500 uppercase">
              <Globe size={12} />
              {lang}
            </div>
            <button className="p-2.5 text-slate-400 bg-white border border-slate-100 rounded-xl hover:bg-slate-50 shadow-sm transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white shadow-sm"></span>
            </button>
            <div className="h-8 w-px bg-slate-200 hidden md:block"></div>
            <div className="hidden md:flex items-center gap-2">
               <span className="text-xs font-black text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">ID: {user.id}</span>
            </div>
            {/* Admin/Teacher Hamburger for mobile if needed, but we used bottom nav */}
          </div>
        </header>

        {/* Dynamic Viewport */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full pb-24 md:pb-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar - Only for Students initially to give app-like feel */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-white/90 backdrop-blur-xl border-t border-slate-100 flex items-center px-4 pb-2 z-50 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
        {isStudent ? (
          <>
            <MobileBottomNavItem to="/" icon={LayoutDashboard} label={t.dashboard} />
            <MobileBottomNavItem to="/learning" icon={BookOpen} label={t.learning} />
            <MobileBottomNavItem to="/tutor" icon={Sparkles} label={t.tutor} />
            <MobileBottomNavItem to="/results" icon={FileText} label={t.results} />
            <MobileBottomNavItem to="/notices" icon={Bell} label={t.notices} />
          </>
        ) : (
          <>
            <MobileBottomNavItem to="/" icon={LayoutDashboard} label={t.dashboard} />
            <MobileBottomNavItem to="/students" icon={Users} label={t.students} />
            <MobileBottomNavItem to="/attendance" icon={CheckCircle2} label={t.attendance} />
            <MobileBottomNavItem to="/gradebook" icon={ClipboardList} label={t.gradebook} />
            <MobileBottomNavItem to="/notices" icon={Bell} label={t.notices} />
          </>
        )}
      </nav>
    </div>
  );
};

export default Layout;
