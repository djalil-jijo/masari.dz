"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import RecommendationsView from '@/components/recommendations/RecommendationsView';
import ComparisonTool from '@/components/recommendations/ComparisonTool';
import StudentProfile from '@/components/dashboard/StudentProfile';
import TestResults from '@/components/dashboard/TestResults';
import StrengthsAnalysis from '@/components/dashboard/StrengthsAnalysis';
import SkillDevelopmentPlan from '@/components/dashboard/SkillDevelopmentPlan';
import StudentVisualAnalytics from '@/components/dashboard/StudentVisualAnalytics';
import {
  Home,
  Compass,
  FileCheck,
  Calendar,
  Award,
  Zap,
  BarChart3,
  BookOpen,
  LogOut,
  Bell,
  Menu,
  X,
  Search,
  ChevronDown,
  GraduationCap,
  Sparkles,
  ChevronLeft,
  School,
  CheckCircle2,
  Clock,
  UserCheck,
} from 'lucide-react';
import Link from 'next/link';
import { getCurrentUser, clearSession } from '@/lib/auth';
import { UserData } from '@/lib/data/mockUsers';

type PupilTab =
  | 'home'
  | 'assessments'
  | 'wishes'
  | 'results'
  | 'strengths'
  | 'comparison'
  | 'sessions'
  | 'profile';

const NAV_ITEMS: { id: PupilTab; label: string; icon: React.ReactNode }[] = [
  { id: 'home',        label: 'الرئيسية المدرسية',     icon: <Home size={18} /> },
  { id: 'assessments', label: 'مقاييس التوجيه المدرسي', icon: <Compass size={18} /> },
  { id: 'wishes',      label: 'بطاقة رغبات التوجيه',   icon: <FileCheck size={18} /> },
  { id: 'results',     label: 'نتائجي والتوصيات',      icon: <Award size={18} /> },
  { id: 'strengths',   label: 'مهاراتي الأكاديمية',    icon: <Zap size={18} /> },
  { id: 'comparison',  label: 'مقارنة الشعب والتخصصات', icon: <BarChart3 size={18} /> },
  { id: 'sessions',    label: 'مواعيدي مع المستشار',   icon: <Calendar size={18} /> },
  { id: 'profile',     label: 'ملف التلميذ المدرسي',   icon: <School size={18} /> },
];

export default function PupilDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<PupilTab>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  // Authentication Guard: Dedicated exclusively to SCHOOL PUPILS (التلاميذ)
  useEffect(() => {
    const user = getCurrentUser();
    const role = localStorage.getItem('userRole');

    if (!user) {
      router.push('/login?unauthorized=true');
    } else if (role === 'UNIVERSITY_STUDENT' || role === 'STUDENT') {
      // Redirect university students to the University Research Library dashboard
      router.push('/dashboard');
    } else if (role !== 'PUPIL') {
      router.push('/login?unauthorized=true');
    } else {
      setCurrentUser(user);
      setIsLoadingAuth(false);
    }
  }, [router]);

  const [userHolland] = useState<string[]>(['R', 'I', 'E']);
  const [userAbilities] = useState<string[]>(['M', 'L', 'S']);
  const [userPersonality] = useState<any>({ extroversion: 70, control: 85, openness: 80 });

  const handleLogout = () => {
    clearSession();
    router.push('/login');
  };

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen bg-[#f4f7fc] flex flex-col items-center justify-center font-arabic" dir="rtl">
        <div className="w-16 h-16 rounded-full border-4 border-indigo-200 border-t-[#1e3a8a] animate-spin mb-4"></div>
        <p className="text-[#1e3a8a] font-bold text-base">جاري التحقق من بيانات حساب التلميذ المدرسي...</p>
        <p className="text-gray-500 text-xs mt-1">فضاء مخصص لتلاميذ الطورين المتوسط والثانوي</p>
      </div>
    );
  }

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <aside
      className={`${
        mobile
          ? 'fixed inset-y-0 right-0 z-50 w-72 shadow-2xl animate-slide-in-right p-3'
          : 'hidden lg:block w-64 flex-shrink-0'
      }`}
      dir="rtl"
    >
      <div className="bg-[#1e2a5e] rounded-3xl p-3 flex flex-col justify-between shadow-lg h-full min-h-[640px]">
        {/* Mobile close */}
        {mobile && (
          <div className="flex justify-end p-2">
            <button onClick={() => setIsSidebarOpen(false)} className="text-white/70 hover:text-white">
              <X size={20} />
            </button>
          </div>
        )}

        {/* Institution Badge */}
        <div className="px-3 py-3 border-b border-white/10 mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center text-sm font-bold">
              🏫
            </div>
            <div className="overflow-hidden">
              <span className="block text-white text-xs font-bold truncate">ثانوية الرياضيات بالقبة</span>
              <span className="text-blue-300 text-[10px] block truncate">السنة 3 ثانوي - علوم تجريبية</span>
            </div>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all text-right cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-blue-200/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                <span className={isActive ? 'text-white' : 'text-blue-300'}>
                  {item.icon}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Counselor Contact Card */}
        <div className="pt-4 border-t border-white/10 px-2 pb-2">
          <div className="p-3 bg-blue-950/60 rounded-2xl border border-blue-400/20 mb-3 text-center">
            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-300 mx-auto mb-1">
              <UserCheck size={16} />
            </div>
            <p className="text-[11px] font-bold text-white">مستشار التوجيه المتابع</p>
            <p className="text-[10px] text-blue-300">د. خولة بلعيد</p>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-red-300 hover:bg-red-500/10 text-xs font-bold transition-colors cursor-pointer"
          >
            <span>تسجيل الخروج</span>
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#f4f7fc] font-arabic flex flex-col" dir="rtl">
      
      {/* ── Top Header ── */}
      <header className="h-20 bg-white border-b border-blue-100/70 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        
        {/* Right side: Logo & Pupil Tag */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-blue-900 hover:text-blue-700 lg:hidden"
            aria-label="القائمة"
          >
            <Menu size={24} />
          </button>

          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex flex-col text-right">
              <span className="text-2xl font-black text-[#1e2a5e] tracking-tight group-hover:opacity-90">
                Masari
              </span>
              <span className="text-[10px] text-blue-600 font-bold -mt-1">
                فضاء التوجيه المدرسي للتلاميذ
              </span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-800 font-black text-xl shadow-xs">
              🎒
            </div>
          </Link>
        </div>

        {/* Center: Search pill */}
        <div className="hidden sm:flex items-center justify-between bg-white border border-blue-200/80 rounded-full px-5 py-2.5 w-72 md:w-96 shadow-xs hover:border-blue-300 transition-colors">
          <input
            type="text"
            placeholder="البحث في مقاييس التوجيه والشعب..."
            className="bg-transparent text-sm text-[#1e2a5e] placeholder:text-gray-400 outline-none flex-1 text-right font-medium"
          />
          <Search size={18} className="text-blue-700 mr-2 shrink-0" />
        </div>

        {/* Left side: Avatar + Pupil Identity */}
        <div className="flex items-center gap-4">
          <button className="relative p-2 text-gray-600 hover:text-blue-700 transition-colors">
            <Bell size={21} />
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center">
              1
            </span>
          </button>

          <div className="h-6 w-[1px] bg-gray-200 hidden sm:block"></div>

          {/* Pupil User Profile */}
          <div 
            onClick={() => setActiveTab('profile')}
            className="flex items-center gap-2.5 cursor-pointer hover:opacity-85 transition-opacity"
            title="الملف المدرسي للتلميذ"
          >
            <ChevronDown size={14} className="text-gray-500" />
            <div className="text-right hidden sm:block">
              <p className="text-xs font-black text-[#1e2a5e] leading-tight">
                {currentUser?.name || 'أحمد بوعلام'}
              </p>
              <p className="text-[11px] text-blue-700 font-bold">
                تلميذ (3 ثانوي - علوم)
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-blue-300 overflow-hidden flex items-center justify-center shadow-xs">
              <span className="text-lg">🎒</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Layout ── */}
      <div className="flex-1 flex px-4 md:px-8 py-6 gap-6 max-w-[1550px] mx-auto w-full">
        
        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          {activeTab === 'home' && (
            <div className="space-y-6">
              
              {/* 1. Pupil Hero Banner */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-100 via-indigo-50 to-blue-50 border border-blue-200/60 p-6 md:p-8 shadow-sm">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
                  <div className="space-y-3 text-right max-w-xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
                      <span>🎒 فضاء التلميذ المدرسي</span>
                    </div>
                    <h1 className="text-2xl md:text-4xl font-black text-[#1e2a5e] leading-tight">
                      مرحباً بك يا {currentUser?.name || 'أحمد'} في مسارك الدراسي
                    </h1>
                    <p className="text-gray-700 text-sm md:text-base font-bold leading-relaxed">
                      هذا الفضاء مخصص لمساعدتك في اكتشاف ميولك الدراسية، واختيار الشعبة الأنسب، والتنسيق المباشر مع مستشار التوجيه بثانويتك.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <button
                        onClick={() => setActiveTab('assessments')}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-md transition-all cursor-pointer flex items-center gap-2"
                      >
                        <span>بدء مقياس الميول الدراسية</span>
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        onClick={() => setActiveTab('wishes')}
                        className="bg-white hover:bg-gray-50 text-blue-900 border border-blue-200 font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-xs transition-all cursor-pointer flex items-center gap-2"
                      >
                        <span>تعبئة بطاقة الرغبات</span>
                        <FileCheck size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Pupil Graphic */}
                  <div className="w-48 h-40 bg-white/80 rounded-2xl border border-blue-200 p-4 shadow-sm flex flex-col justify-between text-center shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 mx-auto text-xl">
                      🎯
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-gray-500">الشعبة الحالية</span>
                      <span className="text-xs font-black text-blue-950">3 ثانوي - علوم تجريبية</span>
                    </div>
                    <div className="text-[10px] text-emerald-700 font-bold bg-emerald-50 py-1 rounded-lg">
                      جاهز للتوجيه الجامعي ✓
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Pupil 4 Core Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    title: "مقياس الميول (RIASEC)",
                    desc: "اكتشف نمط شخصيتك المهنية والشعب الأنسب لك",
                    icon: Compass,
                    tab: 'assessments' as PupilTab,
                    color: "bg-blue-50 text-blue-700 border-blue-200",
                    badge: "مكتمل ✓",
                  },
                  {
                    title: "اختبار القدرات العقلية",
                    desc: "قياس التفكير المنطقي، الرياضي، والمكاني",
                    icon: Sparkles,
                    tab: 'assessments' as PupilTab,
                    color: "bg-purple-50 text-purple-700 border-purple-200",
                    badge: "مكتمل ✓",
                  },
                  {
                    title: "بطاقة رغبات التوجيه",
                    desc: "ترتيب التخصصات والشعب لمجلس التوجيه",
                    icon: FileCheck,
                    tab: 'wishes' as PupilTab,
                    color: "bg-amber-50 text-amber-700 border-amber-200",
                    badge: "قيد المراجعة",
                  },
                  {
                    title: "جلسة الإرشاد المدرسي",
                    desc: "موعدك القادم مع مستشار التوجيه بالثانوية",
                    icon: Calendar,
                    tab: 'sessions' as PupilTab,
                    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
                    badge: "الأحد 16 نوفمبر",
                  },
                ].map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={idx}
                      onClick={() => setActiveTab(card.tab)}
                      className={`p-5 rounded-3xl border ${card.color} bg-white shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700">
                          {card.badge}
                        </span>
                        <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center">
                          <Icon size={20} />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-black text-sm text-[#1e2a5e] mb-1">{card.title}</h3>
                        <p className="text-xs text-gray-600 font-medium leading-relaxed">{card.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 3. Orientation Summary & Next Steps */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Proposed Streams for the pupil */}
                <div className="bg-white rounded-3xl border border-blue-100 p-6 shadow-xs">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="text-blue-700" size={20} />
                      <h3 className="font-black text-sm text-[#1e2a5e]">الشعب والتخصصات الأكثر توافقاً معك</h3>
                    </div>
                    <span className="text-xs text-blue-700 font-bold">بناءً على نتائجك</span>
                  </div>

                  <div className="space-y-3">
                    {[
                      { name: "العلوم الطبية والصيدلة", match: "94%", tag: "توافق ممتاز" },
                      { name: "هندسة البرمجيات والذكاء الاصطناعي", match: "89%", tag: "توافق عالي" },
                      { name: "المدارس العليا للأساتذة (علمي)", match: "82%", tag: "توافق جيد" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-blue-50/50 border border-blue-100">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={16} className="text-blue-600" />
                          <span className="text-xs font-bold text-gray-800">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-blue-700">{item.match}</span>
                          <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-bold">{item.tag}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Counselor Notes */}
                <div className="bg-white rounded-3xl border border-blue-100 p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                      <Clock className="text-blue-700" size={20} />
                      <h3 className="font-black text-sm text-[#1e2a5e]">ملاحظات وتوجيهات مستشار الثانوية</h3>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 mb-4">
                      <p className="text-xs text-amber-900 font-bold leading-relaxed">
                        "أظهرت نتائج التلميذ أحمد تفوقاً ملحوظاً في التفكير المنطقي والميول الاستكشافية (I) والواقعية (R). نوصي بالتركيز على الشعب العلمية والتقنية في مرحلة ما بعد البكالوريا."
                      </p>
                      <span className="block text-[11px] text-amber-800 font-black mt-2 text-left">
                        - د. خولة بلعيد (مستشارة التوجيه المدرسي)
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('results')}
                    className="w-full py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-black transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>عرض التقرير التوجيهي المدرسي الكامل</span>
                    <ChevronLeft size={16} />
                  </button>
                </div>

              </div>
            </div>
          )}

          {activeTab === 'assessments' && (
            <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-sm">
              <h2 className="text-xl font-black text-[#1e2a5e] mb-2">مقاييس التوجيه المدرسي للتلميذ</h2>
              <p className="text-gray-500 text-xs font-bold mb-6">اختبارات مكيّفة للوسط المدرسي لتحديد الميول والقدرات</p>
              <TestResults userHolland={userHolland} userAbilities={userAbilities} userPersonality={userPersonality} />
            </div>
          )}

          {activeTab === 'results' && (
            <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-sm">
              <h2 className="text-xl font-black text-[#1e2a5e] mb-2">تقرير التوجيه المدرسي النهائي</h2>
              <p className="text-gray-500 text-xs font-bold mb-6">التوصيات الأكاديمية والشعب الدراسية المقترحة لمجلس الأساتذة</p>
              <RecommendationsView userHolland={userHolland} userAbilities={userAbilities} userPersonality={userPersonality} />
            </div>
          )}

          {activeTab === 'strengths' && (
            <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-sm">
              <StrengthsAnalysis />
            </div>
          )}

          {activeTab === 'comparison' && (
            <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-sm">
              <ComparisonTool userHolland={userHolland} userAbilities={userAbilities} />
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-sm">
              <StudentProfile />
            </div>
          )}

          {activeTab === 'wishes' && (
            <div className="bg-white rounded-3xl p-8 border border-blue-100 shadow-sm space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <h2 className="text-xl font-black text-[#1e2a5e]">بطاقة رغبات التوجيه المدرسي</h2>
                <p className="text-xs text-gray-500 font-bold">تعبئة الرغبات وتأكيدها للمرور إلى مجلس التوجيه المدرسي</p>
              </div>

              <div className="space-y-4 max-w-xl">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الرغبة الأولى:</label>
                  <select className="w-full p-3 rounded-xl border border-gray-200 text-sm font-bold text-gray-800">
                    <option>علوم تجريبية (الخيار الأنسب وفق المقاييس)</option>
                    <option>رياضيات</option>
                    <option>تقني رياضي (هندسة كهربائية/ميكانيكية)</option>
                    <option>تسيير واقتصاد</option>
                    <option>لغات أجنبية</option>
                    <option>آداب وفلسفة</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الرغبة الثانية:</label>
                  <select className="w-full p-3 rounded-xl border border-gray-200 text-sm font-bold text-gray-800">
                    <option>رياضيات</option>
                    <option>علوم تجريبية</option>
                    <option>تقني رياضي</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">ملاحظة التلميذ أو ولي الأمر:</label>
                  <textarea
                    rows={3}
                    placeholder="اكتب أي ملاحظة أو طموح مستقبلي تود مشاركته مع المستشار..."
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm font-bold text-gray-800"
                    defaultValue="أرغب في التخصص في مجالات الطب أو البرمجيات والذكاء الاصطناعي."
                  />
                </div>
                <button
                  type="button"
                  onClick={() => alert('تم إرسال بطاقة الرغبات إلى مستشار التوجيه بالثانوية بنجاح')}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-8 py-3 rounded-full cursor-pointer shadow-md"
                >
                  حفظ وتأكيد إرسال بطاقة الرغبات
                </button>
              </div>
            </div>
          )}

          {activeTab === 'sessions' && (
            <div className="bg-white rounded-3xl p-8 border border-blue-100 shadow-sm space-y-4">
              <h2 className="text-xl font-black text-[#1e2a5e]">مواعيدي مع مستشار التوجيه بالثانوية</h2>
              <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 flex items-center justify-between">
                <div>
                  <p className="text-sm font-black text-blue-950">جلسة مناقشة نتائج مقياس الميول والرغبات</p>
                  <p className="text-xs text-gray-500 font-bold mt-1">الأحد 16 نوفمبر 2026 • الساعة 10:00 صباحاً • مكتب التوجيه بالثانوية</p>
                </div>
                <span className="text-xs font-bold bg-blue-600 text-white px-3 py-1 rounded-full">مؤكد</span>
              </div>
            </div>
          )}
        </main>

        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          >
            <div onClick={(e) => e.stopPropagation()}>
              <Sidebar mobile />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
