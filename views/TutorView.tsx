
import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  BookOpen, 
  Zap, 
  HelpCircle, 
  Lightbulb, 
  ArrowRight,
  UserCircle,
  Bot,
  RefreshCw,
  MessageSquare,
  ShieldCheck,
  Info
} from 'lucide-react';
import { User } from '../types';
import { getAITutorResponse } from '../services/geminiService';

interface TutorViewProps {
  user: User;
  lang: 'EN' | 'BN';
}

const TutorView: React.FC<TutorViewProps> = ({ user, lang }) => {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const t = {
    EN: {
      title: 'Toiral AI Tutor',
      subtitle: 'Premium learning assistance, always online.',
      placeholder: 'Ask about your lessons...',
      thinking: 'Analyzing your query...',
      welcome: 'Assalamu Alaikum! I am your Toiral AI Tutor. How can I assist your learning today?',
      samples: [
        'Explain Newton\'s laws simply.',
        'Help me with quadratic equations.',
        'Summary of "Haimanti" by Tagore.',
        'Create a 7-day study plan.'
      ],
      history: 'Recent Conversations',
      help: 'Capabilities',
      clear: 'Clear Chat',
      disclaimer: 'Toiral AI provides educational assistance. Always verify with textbooks.'
    },
    BN: {
      title: 'তোইরাল এআই টিউটর',
      subtitle: 'প্রিমিয়াম লার্নিং অ্যাসিস্ট্যান্স, সর্বদা অনলাইন।',
      placeholder: 'আপনার পাঠ সম্পর্কে জিজ্ঞাসা করুন...',
      thinking: 'আপনার প্রশ্ন বিশ্লেষণ করছি...',
      welcome: 'আসসালামু আলাইকুম! আমি আপনার তোইরাল এআই টিউটর। আজ আমি আপনার পড়াশোনায় কীভাবে সাহায্য করতে পারি?',
      samples: [
        'নিউটনের সূত্রগুলো সহজভাবে বোঝাও।',
        'দ্বিঘাত সমীকরণ সমাধানে সাহায্য করো।',
        'রবীন্দ্রনাথের "হৈমন্তী"র সারসংক্ষেপ।',
        '৭ দিনের একটি স্টাডি প্ল্যান দাও।'
      ],
      history: 'সাম্প্রতিক কথোপকথন',
      help: 'আমি যেভাবে সাহায্য করি',
      clear: 'চ্যাট মুছুন',
      disclaimer: 'তোইরাল এআই শিক্ষামূলক সহায়তা দেয়। সর্বদা পাঠ্যবইয়ের সাথে যাচাই করুন।'
    }
  }[lang];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || isLoading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: textToSend }]);
    setIsLoading(true);

    const context = `Student Name: ${user.name}, Class: ${user.class}, Subject: Academic Assistant, Language: ${lang}`;
    const response = await getAITutorResponse(textToSend, context);
    
    setMessages(prev => [...prev, { role: 'ai', content: response || "I'm sorry, I couldn't process that. Please try again." }]);
    setIsLoading(false);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-6 animate-in fade-in duration-500">
      {/* Refined Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-teal-400 shadow-xl shadow-slate-900/10 transition-transform hover:scale-105">
            <Sparkles size={24} className="animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 leading-tight">{t.title}</h2>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{t.subtitle}</p>
          </div>
        </div>
        <button 
          onClick={() => setMessages([])}
          className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-rose-500 font-black text-[10px] uppercase tracking-[0.2em] transition-all"
        >
          <RefreshCw size={14} /> {t.clear}
        </button>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-hidden">
        {/* Chat Interface - Centered focus on mobile */}
        <div className="lg:col-span-8 flex flex-col bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
          
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <svg width="100%" height="100%">
              <pattern id="minimalGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#0d9488" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#minimalGrid)" />
            </svg>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 relative z-10 custom-scrollbar">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto py-12">
                <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center text-teal-500 mb-8 border border-slate-100 shadow-inner">
                  <Bot size={40} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">{t.welcome}</h3>
                <p className="text-slate-400 text-sm font-medium mb-10">{t.disclaimer}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                  {t.samples.map((sample, i) => (
                    <button 
                      key={i}
                      onClick={() => handleSendMessage(sample)}
                      className="p-4 bg-white hover:bg-teal-50 hover:border-teal-200 border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 text-left transition-all flex items-center justify-between group shadow-sm"
                    >
                      <span className="truncate pr-2">{sample}</span>
                      <ArrowRight size={14} className="text-slate-300 group-hover:text-teal-500 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((msg, i) => (
                  <div 
                    key={i} 
                    className={`flex items-end gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in slide-in-from-bottom-2 duration-300`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                      msg.role === 'user' ? 'bg-teal-500 text-white' : 'bg-slate-900 text-teal-400'
                    }`}>
                      {msg.role === 'user' ? <UserCircle size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`max-w-[85%] md:max-w-[75%] px-6 py-4 rounded-[1.75rem] shadow-sm text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-teal-500 text-white rounded-br-none' 
                        : 'bg-slate-50 text-slate-700 border border-slate-100 rounded-bl-none font-medium'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {isLoading && (
              <div className="flex items-end gap-3 animate-pulse">
                <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-teal-400">
                  <Bot size={16} />
                </div>
                <div className="bg-slate-50 border border-slate-100 px-6 py-4 rounded-[1.75rem] rounded-bl-none">
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Minimal Input Area */}
          <div className="p-4 md:p-6 bg-white border-t border-slate-50 relative z-10">
            <div className="relative max-w-4xl mx-auto flex items-center gap-3">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={t.placeholder}
                className="flex-1 bg-slate-50 border border-slate-100 rounded-[1.5rem] py-4 pl-6 pr-6 text-sm text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all font-medium"
              />
              <button 
                onClick={() => handleSendMessage()}
                disabled={!input.trim() || isLoading}
                className="w-12 h-12 bg-slate-900 text-white rounded-[1.25rem] flex items-center justify-center hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-lg active:scale-95 shrink-0"
              >
                <Send size={18} />
              </button>
            </div>
            <p className="text-center text-[9px] text-slate-300 font-black uppercase tracking-[0.25em] mt-4">
              Designed for Academic Excellence • 24/7 Assistance
            </p>
          </div>
        </div>

        {/* Informational Sidebar - Responsive hiding on small screens */}
        <div className="hidden lg:block lg:col-span-4 space-y-6 overflow-y-auto custom-scrollbar pr-1">
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-slate-900/20">
            <div className="relative z-10">
              <h3 className="text-sm font-black text-teal-400 uppercase tracking-widest mb-8 flex items-center gap-3">
                <HelpCircle size={18} />
                {t.help}
              </h3>
              <div className="space-y-8">
                {[
                  { title: 'Concept Mastery', desc: 'Complex textbook topics explained in simple language.', icon: BookOpen },
                  { title: 'Problem Solving', desc: 'Step-by-step guidance on math and science equations.', icon: Lightbulb },
                  { title: 'Study Planning', desc: 'Customized exam preparation schedules.', icon: Zap }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group cursor-default">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-teal-500 group-hover:text-white transition-all">
                      <item.icon size={18} className="text-teal-400 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black mb-1 uppercase tracking-wider">{item.title}</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl"></div>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
            <h3 className="text-slate-900 font-black text-[10px] uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <ShieldCheck size={14} className="text-teal-500" />
              Guidelines
            </h3>
            <ul className="space-y-4">
              {[
                'Ask specific chapter-based questions.',
                'Request examples for better clarity.',
                'Toggle Bengali/English as needed.',
                'Compare results with teacher notes.'
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-[11px] font-bold text-slate-500 leading-relaxed group">
                  <div className="w-1 h-4 bg-teal-500/20 rounded-full group-hover:bg-teal-500 transition-colors shrink-0"></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 bg-teal-50 rounded-[2rem] border border-teal-100/50 flex items-start gap-4">
             <Info size={20} className="text-teal-600 shrink-0 mt-0.5" />
             <p className="text-[10px] font-bold text-teal-700 leading-relaxed">
               Your conversation history is cleared after each session to protect your privacy.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorView;
