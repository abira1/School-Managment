
import React, { useState } from 'react';
import { 
  Bell, 
  Calendar, 
  ChevronRight, 
  User as UserIcon, 
  Search, 
  Filter, 
  Plus, 
  X, 
  Check, 
  Megaphone, 
  Flag, 
  Clock, 
  ArrowRight,
  Send,
  CalendarDays,
  Tag
} from 'lucide-react';
import { User, UserRole, Notice } from '../types';

const MOCK_NOTICES: Notice[] = [
  { id: '1', title: 'Winter Vacation Announcement', content: 'The school will remain closed from December 20 to January 2 for winter vacation. Classes will resume on January 3, 2025. All hostels will be vacated by the evening of Dec 19.', date: '2024-10-18', author: 'Principal Office', isUrgent: true },
  { id: '2', title: 'Annual Cultural Fest 2024', content: 'Students interested in participating in the annual fest are requested to register their names with their respective class teachers by next Monday. Auditions for the drama team will held in the auditorium.', date: '2024-10-15', author: 'Cultural Committee', isUrgent: false },
  { id: '3', title: 'Science Lab Renovation', content: 'The Physics lab will be closed for renovation this weekend. Please collect all your personal belongings before Friday evening. Temporary arrangements are made in Room 402.', date: '2024-10-12', author: 'Admin Support', isUrgent: false },
  { id: '4', title: 'Parent-Teacher Meeting', content: 'The scheduled PTM for Class 9 and 10 will take place this Saturday from 10:00 AM to 1:00 PM. Parents are requested to bring student progress reports.', date: '2024-10-10', author: 'Academic Dept', isUrgent: true },
];

const CATEGORIES = ['All', 'Academic', 'Events', 'Holiday', 'Administrative'];

const NoticeBoard: React.FC<{ user: User; lang: 'EN' | 'BN' }> = ({ user, lang }) => {
  const isAdmin = user.role === UserRole.ADMIN;
  const isTeacher = user.role === UserRole.TEACHER;
  const canPost = isAdmin || isTeacher;

  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newNotice, setNewNotice] = useState({ title: '', content: '', isUrgent: false });

  const t = {
    EN: {
      title: 'Notice Board',
      subtitle: 'Stay updated with the latest news and announcements.',
      search: 'Search announcements...',
      create: 'Create Notice',
      urgent: 'Urgent',
      readMore: 'Read Full Notice',
      back: 'Back to List',
      postedBy: 'Posted by',
      categories: 'Categories',
      cancel: 'Cancel',
      publish: 'Publish Notice',
      titleLabel: 'Announcement Title',
      contentLabel: 'Detailed Description',
      markUrgent: 'Mark as Urgent Notice',
      subscribe: 'Subscribe to SMS Alerts',
      subscribeSub: "Get important urgent notices directly on your guardian's mobile phone via SMS.",
      enable: 'Enable SMS Alerts'
    },
    BN: {
      title: 'নোটিশ বোর্ড',
      subtitle: 'স্কুলের সর্বশেষ সংবাদ এবং ঘোষণাগুলির সাথে আপডেট থাকুন।',
      search: 'ঘোষণা খুঁজুন...',
      create: 'নোটিশ তৈরি করুন',
      urgent: 'জরুরি',
      readMore: 'বিস্তারিত দেখুন',
      back: 'তালিকায় ফিরে যান',
      postedBy: 'পোস্ট করেছেন',
      categories: 'বিভাগসমূহ',
      cancel: 'বাতিল',
      publish: 'নোটিশ প্রকাশ করুন',
      titleLabel: 'ঘোষণার শিরোনাম',
      contentLabel: 'বিস্তারিত বিবরণ',
      markUrgent: 'জরুরি নোটিশ হিসেবে চিহ্নিত করুন',
      subscribe: 'এসএমএস অ্যালার্ট সাবস্ক্রাইব করুন',
      subscribeSub: "গুরুত্বপূর্ণ নোটিশগুলি সরাসরি অভিভাবকের মোবাইলে এসএমএসের মাধ্যমে পান।",
      enable: 'এসএমএস অ্যালার্ট চালু করুন'
    }
  }[lang];

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-16">
      {/* Header with Search & Create */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 leading-tight">{t.title}</h2>
          <p className="text-slate-500 font-medium mt-1">{t.subtitle}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative max-w-sm hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder={t.search} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64 bg-white border border-slate-200 rounded-2xl py-3.5 pl-12 pr-6 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 transition-all shadow-sm"
            />
          </div>
          {canPost && (
            <button 
              onClick={() => setShowCreateModal(true)}
              className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-black text-sm shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition-all flex items-center gap-2"
            >
              <Plus size={18} /> {t.create}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Filters & Sidebar Info */}
        <div className="lg:col-span-3 space-y-8">
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Tag size={16} className="text-teal-500" />
              {t.categories}
            </h3>
            <div className="space-y-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full flex items-center justify-between px-5 py-3 rounded-xl text-xs font-black transition-all ${
                    activeCategory === cat 
                    ? 'bg-slate-900 text-white shadow-lg' 
                    : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                  {activeCategory === cat && <ChevronRight size={14} />}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-orange-500 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-orange-500/20">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Megaphone size={24} />
              </div>
              <h4 className="text-lg font-black mb-2">{t.subscribe}</h4>
              <p className="text-orange-50 text-[10px] mb-8 leading-relaxed font-medium opacity-90">{t.subscribeSub}</p>
              <button className="w-full py-3 bg-white text-orange-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-orange-50 transition-all shadow-lg">
                {t.enable}
              </button>
            </div>
            <Bell size={120} className="absolute -right-4 -bottom-4 text-white/10 rotate-12" />
          </div>
        </div>

        {/* Right: Notices Grid */}
        <div className="lg:col-span-9">
          <div className="space-y-6">
            {MOCK_NOTICES
              .filter(n => n.title.toLowerCase().includes(searchTerm.toLowerCase()))
              .map((notice) => (
              <div 
                key={notice.id} 
                className={`bg-white rounded-[2.5rem] border transition-all hover:shadow-xl group overflow-hidden relative ${
                  notice.isUrgent ? 'border-orange-100' : 'border-slate-100'
                }`}
              >
                {notice.isUrgent && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-orange-500 text-white px-6 py-2 rounded-bl-[1.5rem] text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-sm animate-pulse">
                      <Flag size={12} fill="currentColor" />
                      {t.urgent}
                    </div>
                  </div>
                )}

                <div className="p-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-2xl ${notice.isUrgent ? 'bg-orange-50 text-orange-500' : 'bg-slate-50 text-slate-400'} shadow-sm`}>
                      <CalendarDays size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{new Date(notice.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                        <p className="text-[10px] font-black text-teal-600 uppercase tracking-widest">{notice.author}</p>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-teal-600 transition-colors leading-tight">
                    {notice.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3 font-medium">
                    {notice.content}
                  </p>

                  <div className="flex items-center justify-between pt-8 border-t border-slate-50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                        <UserIcon size={14} />
                      </div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.postedBy}: {notice.author}</span>
                    </div>
                    <button className="flex items-center gap-2 text-[10px] font-black text-teal-600 uppercase tracking-widest hover:gap-3 transition-all">
                      {t.readMore} <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Notice Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="bg-white rounded-[3rem] w-full max-w-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                 <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                    <Megaphone className="text-teal-500" />
                    {t.create}
                 </h3>
                 <button onClick={() => setShowCreateModal(false)} className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all">
                    <X size={20} />
                 </button>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); setShowCreateModal(false); }} className="p-10 space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t.titleLabel}</label>
                    <input 
                       type="text" 
                       required
                       placeholder="e.g. Sports Day Schedule Update"
                       value={newNotice.title}
                       onChange={(e) => setNewNotice({...newNotice, title: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all shadow-inner"
                    />
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t.contentLabel}</label>
                    <textarea 
                       required
                       rows={5}
                       placeholder="Provide all necessary details for students and guardians..."
                       value={newNotice.content}
                       onChange={(e) => setNewNotice({...newNotice, content: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all shadow-inner resize-none"
                    />
                 </div>

                 <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer" onClick={() => setNewNotice({...newNotice, isUrgent: !newNotice.isUrgent})}>
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${newNotice.isUrgent ? 'bg-orange-500 text-white' : 'bg-white border border-slate-200'}`}>
                       {newNotice.isUrgent && <Check size={14} />}
                    </div>
                    <span className="text-xs font-black text-slate-600 uppercase tracking-widest">{t.markUrgent}</span>
                 </div>

                 <div className="pt-6 flex gap-4">
                    <button type="button" onClick={() => setShowCreateModal(false)} className="flex-1 py-4 rounded-2xl font-bold text-slate-500 bg-slate-50 hover:bg-slate-100 transition-all">
                       {t.cancel}
                    </button>
                    <button type="submit" className="flex-1 py-4 rounded-2xl font-black text-white bg-slate-900 shadow-2xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                       <Send size={18} /> {t.publish}
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default NoticeBoard;
