"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Home, Users, BarChart3, Video, Mail, Settings, LogOut, Bell, Menu, X,
  Search, ChevronDown, ShieldCheck, Calendar, FileText, BookOpen,
} from 'lucide-react';
import SchoolSpecialistHome from '@/components/dashboard/SchoolSpecialistHome';
import StudentList from '@/components/dashboard/StudentList';
import ResultAnalysis from '@/components/dashboard/ResultAnalysis';
import CounselorSessions from '@/components/dashboard/CounselorSessions';
import StudentFilesView from '@/components/dashboard/StudentFilesView';
import MessagesView from '@/components/dashboard/MessagesView';
import CounselorSettings from '@/components/dashboard/CounselorSettings';
import CounselorMonitoring from '@/components/dashboard/CounselorMonitoring';
import { getCurrentUser, clearSession } from '@/lib/auth';
import { UserData } from '@/lib/data/mockUsers';

type Tab = 'home' | 'cases' | 'scales' | 'reports' | 'sessions' | 'files' | 'remote' | 'messages' | 'settings';

const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'الرئيسية', icon: <Home size={18} /> },
  { id: 'cases', label: 'سجل الحالات', icon: <Users size={18} /> },
  { id: 'scales', label: 'المقاييس النفسية', icon: <BookOpen size={18} /> },
  { id: 'sessions', label: 'جلسات الاستماع', icon: <Calendar size={18} /> },
  { id: 'files', label: 'الملفات النفسية', icon: <FileText size={18} /> },
  { id: 'reports', label: 'التقارير والمؤشرات', icon: <BarChart3 size={18} /> },
  { id: 'remote', label: 'الدعم النفسي عن بعد', icon: <Video size={18} /> },
  { id: 'messages', label: 'الرسائل والتواصل', icon: <Mail size={18} /> },
  { id: 'settings', label: 'إعدادات الحساب', icon: <Settings size={18} /> },
];

export default function SchoolSpecialistDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || localStorage.getItem('userRole') !== 'SCHOOL_SPECIALIST' || user.role !== 'SCHOOL_SPECIALIST') {
      router.push('/login?unauthorized=true');
      return;
    }
    setCurrentUser(user);
    setIsLoadingAuth(false);
  }, [router]);

  const logout = () => {
    clearSession();
    router.push('/login');
  };

  const navigate = (tab: string) => {
    setActiveTab(tab as Tab);
    setIsSidebarOpen(false);
  };

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen bg-[#f7f5fd] flex flex-col items-center justify-center font-arabic" dir="rtl">
        <div className="w-16 h-16 rounded-full border-4 border-purple-200 border-t-[#38266f] animate-spin mb-4" />
        <p className="text-[#2e1d68] font-bold text-base">جاري التحقق من حساب الأخصائية النفسية المدرسية...</p>
        <p className="text-gray-500 text-xs mt-1">بروفايل أخصائي الصحة النفسية المدرسية (UDS)</p>
      </div>
    );
  }

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <aside className={mobile ? 'fixed inset-y-0 right-0 z-50 w-72 shadow-2xl p-3' : 'hidden lg:block w-64 flex-shrink-0'} dir="rtl">
      <div className="bg-[#38266f] rounded-3xl p-3 flex flex-col justify-between shadow-lg h-full min-h-[640px]">
        {mobile && (
          <div className="flex justify-end p-2">
            <button onClick={() => setIsSidebarOpen(false)} aria-label="إغلاق القائمة" className="text-white/70 hover:text-white">
              <X size={20} />
            </button>
          </div>
        )}
        <nav className="space-y-1.5 pt-2">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all text-right cursor-pointer ${active ? 'bg-[#513c90] text-white shadow-sm' : 'text-purple-200/90 hover:bg-white/10 hover:text-white'
                  }`}
              >
                <span>{item.label}</span>
                <span className={active ? 'text-white' : 'text-purple-300'}>{item.icon}</span>
              </button>
            );
          })}
          <button onClick={logout} className="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold text-red-300 hover:bg-red-500/10 mt-2 cursor-pointer">
            <span>تسجيل الخروج</span>
            <LogOut size={18} />
          </button>
        </nav>
        <div className="pt-4 px-2 pb-2">
          <div className="bg-[#fef9ee] rounded-2xl p-4 text-center border border-amber-200/60 flex flex-col items-center">
            <div className="w-11 h-11 rounded-2xl bg-[#ede8fc] flex items-center justify-center text-xl mb-2">🧠</div>
            <h4 className="text-xs font-black text-[#2e1d68]">الصحة النفسية المدرسية</h4>
            <p className="text-[10px] text-gray-600 font-bold mt-0.5">وحدة الكشف والمتابعة (UDS)</p>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#f7f5fd] font-arabic flex flex-col" dir="rtl">
      <header className="h-20 bg-white border-b border-purple-100/60 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <div className="flex items-center gap-3">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-purple-900 lg:hidden" aria-label="القائمة"><Menu size={24} /></button>
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex flex-col text-right">
              <span className="text-2xl font-black text-[#2e1d68]">Masari</span>
              <span className="text-[10px] text-purple-600 font-bold -mt-1">مقاييس . دعم . توجيه أفضل</span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-purple-100/80 flex items-center justify-center text-xl">🎒</div>
          </Link>
        </div>
        <div className="hidden sm:flex items-center bg-white border border-purple-200/80 rounded-full px-5 py-2.5 w-72 md:w-96 shadow-xs">
          <input type="search" placeholder="... البحث عن حالة أو مقياس نفسي" className="bg-transparent text-sm text-[#2e1d68] placeholder:text-gray-400 outline-none flex-1 text-right" />
          <Search size={18} className="text-purple-700 mr-2" />
        </div>
        <div className="flex items-center gap-4">
          <button aria-label="الإشعارات" className="relative p-2 text-gray-600">
            <Bell size={21} />
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center">2</span>
          </button>
          <div className="h-6 w-px bg-gray-200 hidden sm:block" />
          <button onClick={() => setActiveTab('settings')} className="flex items-center gap-2.5 hover:opacity-85 cursor-pointer" title="إعدادات الحساب">
            <ChevronDown size={14} className="text-gray-500" />
            <span className="text-right hidden sm:block">
              <span className="block text-xs font-black text-[#2e1d68]">{currentUser?.name || 'د. خولة بلعيد'}</span>
              <span className="block text-[11px] text-purple-600 font-bold">{currentUser?.title || 'أخصائية نفسية في الصحة المدرسية'}</span>
            </span>
            <span className="w-10 h-10 rounded-full bg-[#fdecd5] border-2 border-purple-300 flex items-center justify-center text-lg">{currentUser?.avatar || '🧠'}</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex px-4 md:px-8 py-6 gap-6 max-w-[1550px] mx-auto w-full">
        <main className="flex-1 min-w-0">
          {activeTab === 'home' && (
            <SchoolSpecialistHome onNavigate={navigate} specialistName={currentUser?.name || 'د. خولة بلعيد'} />
          )}
          {activeTab === 'cases' && (
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm">
              <StudentList mode="school_specialist" />
            </div>
          )}
          {activeTab === 'scales' && (
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm">
              <ResultAnalysis mode="school_specialist" />
            </div>
          )}
          {activeTab === 'sessions' && (
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm">
              <CounselorSessions />
            </div>
          )}
          {activeTab === 'files' && (
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm">
              <StudentFilesView title="الملفات النفسية للمستفيدين (سرية)" beneficiaryLabel="المستفيد" />
            </div>
          )}
          {activeTab === 'reports' && (
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm">
              <CounselorMonitoring />
            </div>
          )}
          {activeTab === 'messages' && (
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm">
              <MessagesView />
            </div>
          )}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-3xl p-8 border border-purple-100 shadow-sm">
              <div className="flex items-center gap-3 pb-6 border-b border-gray-100">
                <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center text-2xl">{currentUser?.avatar || '🧠'}</div>
                <div>
                  <h3 className="text-xl font-black text-[#2e1d68]">{currentUser?.name || 'د. خولة بلعيد'}</h3>
                  <p className="text-sm font-bold text-purple-600">{currentUser?.title} • {currentUser?.email}</p>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-center justify-between">
                  <div>
                    <span className="block text-xs font-bold text-gray-500">مجال العمل</span>
                    <span className="text-sm font-black text-emerald-700">الصحة النفسية المدرسية (UDS) ✓</span>
                  </div>
                  <ShieldCheck className="text-emerald-600" />
                </div>
                <CounselorSettings />
              </div>
            </div>
          )}
          {activeTab === 'remote' && (
            <div className="bg-white rounded-3xl p-12 border border-purple-100 text-center shadow-sm">
              <h3 className="text-xl font-bold text-[#2e1d68] mb-2">الدعم النفسي عن بعد</h3>
              <p className="text-gray-500 font-bold">مساحة مخصصة لمتابعة المستفيدين وتقديم الدعم النفسي المدرسي.</p>
              <button onClick={() => setActiveTab('home')} className="mt-6 bg-[#38266f] text-white px-6 py-2 rounded-full font-bold text-sm cursor-pointer">
                العودة للرئيسية
              </button>
            </div>
          )}
        </main>
        <Sidebar />
        {isSidebarOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 lg:hidden" onClick={() => setIsSidebarOpen(false)}>
            <div onClick={(event) => event.stopPropagation()}>
              <Sidebar mobile />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
