"use client";

import React from "react";
import {
  Compass,
  Users,
  BarChart3,
  BookOpen,
  FileText,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Clock,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Award,
  Layers,
  HelpCircle,
  Video,
  UserCheck,
  Search,
  Sparkles,
} from "lucide-react";

interface GuidanceCounselorHomeProps {
  onNavigate: (tab: string) => void;
  counselorName?: string;
}

export default function GuidanceCounselorHome({
  onNavigate,
  counselorName = "أ. كمال طاهري",
}: GuidanceCounselorHomeProps) {
  return (
    <div dir="rtl" className="space-y-6 p-4 md:p-6 w-full max-w-7xl mx-auto font-arabic">

      {/* ── 1. Hero Banner: فضاء مستشار التوجيه والإرشاد المدرسي والمهني ── */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#e8dcff] via-[#f0e8ff] to-[#f7f2ff] border border-purple-200/50 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between shadow-sm">
        
        {/* Decorative elements */}
        <div className="absolute top-4 right-4 text-purple-400 font-bold text-xl select-none">🧭</div>
        <div className="absolute bottom-4 right-24 text-purple-300 font-bold text-sm select-none">✦</div>

        {/* Text Section (Right in RTL) */}
        <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-right gap-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100/90 border border-purple-200 text-purple-900 text-xs font-bold mb-1">
            <Compass size={14} className="text-purple-700" />
            <span>فضاء مستشار التوجيه والإرشاد المدرسي والمهني</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#2e1d68] leading-tight">
            مرحباً بك، {counselorName}
          </h1>
          <p className="text-[#482885] text-sm sm:text-base font-bold leading-relaxed mt-1">
            منظومة رقمية شاملة لإدارة بطاقات رغبات التلاميذ، مقاييس الميول والشعب الدراسية،
            <br className="hidden sm:inline" />
            ومرافقة التلاميذ في بناء مشروعهم الأكاديمي والمهني للمستقبل.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-3">
            <button
              onClick={() => onNavigate("scales-bank")}
              className="inline-flex items-center gap-2 bg-[#38266f] hover:bg-[#281a54] text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              <Compass size={16} />
              <span>بنك مقاييس التوجيه والميول</span>
            </button>
            <button
              onClick={() => onNavigate("orientation-wishes")}
              className="inline-flex items-center gap-2 bg-white hover:bg-purple-50 text-[#38266f] border border-purple-200 text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <FileText size={16} />
              <span>بطاقات رغبات التلاميذ</span>
            </button>
          </div>
        </div>

        {/* Visual Illustration: Orientation, Streams & Students */}
        <div className="relative z-10 mt-6 md:mt-0 flex-shrink-0 flex items-center justify-center">
          <div className="relative w-72 h-44 flex items-end justify-center">
            
            {/* Guidance Compass & Wishlist Sheet */}
            <div className="absolute top-1 left-2 w-24 h-32 bg-white rounded-2xl border-2 border-purple-300 shadow-xl p-3 flex flex-col justify-between transform -rotate-6">
              <div className="flex items-center justify-between border-b border-purple-100 pb-1.5">
                <span className="text-[10px] font-black text-[#2e1d68]">بطاقة التوجيه</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                  <span>1. علوم تجريبية</span>
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  <span>2. رياضيات</span>
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                  <span>3. تقني رياضي</span>
                </div>
              </div>
              <div className="w-full py-1 bg-purple-50 rounded-lg text-center text-[9px] font-black text-purple-700 border border-purple-200">
                مقياس هولاند: R-I-C ✓
              </div>
            </div>

            {/* Students Illustrated Group */}
            <div className="relative z-10 mr-1 flex flex-col items-center">
              <div className="w-10 h-10 bg-[#3d271d] rounded-full overflow-hidden relative shadow-sm">
                <div className="absolute bottom-0 left-1 w-8 h-7 bg-[#fcd5b8] rounded-full"></div>
              </div>
              <div className="w-12 h-14 bg-[#2b4c7e] rounded-t-xl relative shadow-md mt-0.5">
                <div className="absolute top-1 left-1.5 w-1.5 h-8 bg-[#1f3559] rounded-full"></div>
                <div className="absolute top-1 right-1.5 w-1.5 h-8 bg-[#1f3559] rounded-full"></div>
              </div>
            </div>

            <div className="relative z-20 flex flex-col items-center">
              <div className="w-11 h-11 bg-[#54301d] rounded-full overflow-hidden relative shadow-sm">
                <div className="absolute bottom-0 left-1 w-9 h-8 bg-[#fcd5b8] rounded-full"></div>
                <div className="absolute top-0 left-1 w-9 h-3.5 bg-[#54301d] rounded-b-lg"></div>
              </div>
              <div className="w-13 h-14 bg-[#39588f] rounded-t-xl relative shadow-md mt-0.5 flex flex-col items-center">
                <div className="w-6 h-3 bg-white rounded-b-md flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#21375e] rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="relative z-10 ml-1 flex flex-col items-center">
              <div className="w-10 h-10 bg-[#352219] rounded-full overflow-hidden relative shadow-sm">
                <div className="absolute bottom-0 left-1 w-8 h-7 bg-[#fcd5b8] rounded-full"></div>
                <div className="absolute top-4 left-2 w-3.5 h-3.5 border-2 border-slate-700 rounded-full"></div>
                <div className="absolute top-4 right-2 w-3.5 h-3.5 border-2 border-slate-700 rounded-full"></div>
              </div>
              <div className="w-12 h-14 bg-[#2c4e82] rounded-t-xl relative shadow-md mt-0.5 flex items-center justify-center">
                <div className="w-7 h-5 bg-amber-400 border border-amber-600 rounded-sm shadow-sm mt-3"></div>
              </div>
            </div>

            <div className="absolute bottom-0 w-full h-1 bg-purple-200/80 rounded-full"></div>
          </div>
        </div>

      </div>

      {/* ── 2. Quick Key Metrics for Guidance Counselor ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "بطاقات الرغبات المستلمة",
            value: "142",
            sub: "تلميذ مسجل بالطور الثانوي",
            color: "bg-blue-500",
            icon: FileText,
            trend: "+14 هذا الأسبوع",
          },
          {
            label: "مقاييس الميول المنجزة",
            value: "128",
            sub: "مقياس هولاند والاستعدادات",
            color: "bg-purple-600",
            icon: Compass,
            trend: "90% نسبة الإنجاز",
          },
          {
            label: "مقابلات التوجيه المجدولة",
            value: "24",
            sub: "جلسات مع التلاميذ والأولياء",
            color: "bg-amber-500",
            icon: Calendar,
            trend: "6 اليوم",
          },
          {
            label: "دقة مطابقة التوجيه",
            value: "94%",
            sub: "توافق الرغبات مع النتائج",
            color: "bg-emerald-500",
            icon: CheckCircle2,
            trend: "مؤشر ممتاز",
          },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs hover:border-purple-200 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-11 h-11 ${stat.color} text-white rounded-2xl flex items-center justify-center shadow-md shadow-purple-900/10`}>
                  <Icon size={20} />
                </div>
                <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                  {stat.trend}
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-[#2e1d68] mb-0.5">
                {stat.value}
              </div>
              <div className="text-xs font-black text-slate-800">{stat.label}</div>
              <div className="text-[11px] text-slate-500 font-bold mt-0.5">{stat.sub}</div>
            </div>
          );
        })}
      </div>

      {/* ── 3. Quick Action Buttons Row ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "بطاقات رغبات التلاميذ", icon: FileText, tab: "orientation-wishes" },
          { label: "بنك مقاييس الميول والشعب", icon: Compass, tab: "scales-bank" },
          { label: "مواعيد مقابلات التوجيه", icon: Calendar, tab: "counseling-sessions" },
          { label: "تقارير وإحصائيات الشعب", icon: BarChart3, tab: "reports" },
        ].map((action, idx) => {
          const Icon = action.icon;
          return (
            <button
              key={idx}
              onClick={() => onNavigate(action.tab)}
              className="bg-white rounded-2xl border border-purple-100 p-3.5 flex items-center justify-between shadow-xs hover:shadow-md hover:border-purple-300 transition-all active:scale-95 group cursor-pointer"
            >
              <div className="w-7 h-7 rounded-full bg-purple-50 group-hover:bg-purple-100 flex items-center justify-center text-purple-700">
                <ChevronLeft className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-[#2e1d68] text-right flex-1 px-3">
                {action.label}
              </span>
              <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-700 flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
            </button>
          );
        })}
      </div>

      {/* ── 4. بنك مقاييس التوجيه والميول المدرسية ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="w-6 h-6 text-purple-700" />
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#2e1d68]">
                بنك مقاييس التوجيه المدرسي والمهني
              </h2>
              <p className="text-xs text-gray-500 font-bold">
                مقاييس معتمدة لتحديد الميول الدراسية، القدرات، واختيار الشعب الأكاديمية
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate("scales-bank")}
            className="text-xs sm:text-sm text-purple-700 hover:text-purple-900 font-bold flex items-center gap-1 cursor-pointer"
          >
            <span>استعراض الكل</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Two parallel boxes for Vocational & Guidance Scales */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Box 1: مقاييس الميول والشعب الدراسية */}
          <div className="bg-white rounded-3xl border border-purple-100 overflow-hidden shadow-xs">
            <div className="bg-[#38266f] px-5 py-3.5 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-300" />
                <h3 className="font-bold text-sm sm:text-base">مقاييس الميول واختيار الشعب</h3>
              </div>
              <span className="text-xs font-bold text-purple-200">للأطوار: متوسط / ثانوي</span>
            </div>

            <div className="p-4">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { title: "مقياس هولاند (RIASEC)", sub: "الميول الدراسية والمهنية", badge: "أساسي" },
                  { title: "مقياس الميول الأكاديمية", sub: "تحديد شعب البكالوريا", badge: "شعب الثانوي" },
                  { title: "مقياس اتخاذ القرار", sub: "النضج والوعي التوجيهي", badge: "إرشادي" },
                ].map((scale, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#faf7ff] border border-purple-100 flex flex-col items-center justify-between text-center min-h-[140px] hover:shadow-xs transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 mb-2 font-bold text-lg">
                      🧭
                    </div>
                    <h4 className="text-xs sm:text-sm font-black text-[#2e1d68] leading-tight">
                      {scale.title}
                    </h4>
                    <span className="text-[10px] text-gray-500 font-bold mt-1">
                      {scale.sub}
                    </span>
                    <span className="mt-2 text-[10px] font-black text-purple-800 bg-purple-100 px-2.5 py-0.5 rounded-full">
                      {scale.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Box 2: مقاييس القدرات والاستعدادات الأكاديمية */}
          <div className="bg-white rounded-3xl border border-purple-100 overflow-hidden shadow-xs">
            <div className="bg-[#2c1d58] px-5 py-3.5 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-300" />
                <h3 className="font-bold text-sm sm:text-base">مقاييس القدرات والاستعدادات الأكاديمية</h3>
              </div>
              <span className="text-xs font-bold text-amber-200">الاستشراف الجامعي</span>
            </div>

            <div className="p-4">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { title: "مقياس القدرات العامة", sub: "الاستدلال المنطقي واللغوي", badge: "قدرات" },
                  { title: "مقياس الاستعداد العلمي", sub: "الرياضيات والتجريبي", badge: "علمي" },
                  { title: "مقياس التوجيه الجامعي", sub: "لتلاميذ السنة 3 ثانوي", badge: "بكالوريا" },
                ].map((scale, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#fefcf8] border border-amber-100 flex flex-col items-center justify-between text-center min-h-[140px] hover:shadow-xs transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 mb-2 font-bold text-lg">
                      🎓
                    </div>
                    <h4 className="text-xs sm:text-sm font-black text-[#522c10] leading-tight">
                      {scale.title}
                    </h4>
                    <span className="text-[10px] text-gray-500 font-bold mt-1">
                      {scale.sub}
                    </span>
                    <span className="mt-2 text-[10px] font-black text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                      {scale.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── 5. بطاقات الرغبات ومواعيد المقابلات القادمة ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        
        {/* Right: أحدث بطاقات الرغبات المودعة */}
        <div className="bg-white rounded-3xl border border-purple-100 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-700" />
              <h3 className="font-bold text-sm sm:text-base text-[#2e1d68]">
                أحدث بطاقات الرغبات المودعة
              </h3>
            </div>
            <button
              onClick={() => onNavigate("orientation-wishes")}
              className="text-xs text-purple-600 hover:text-purple-800 font-bold cursor-pointer"
            >
              عرض الكل
            </button>
          </div>

          <div className="space-y-3">
            {[
              { student: "أحمد بوعلام", grade: "1 ثانوي جذع مشترك", choice1: "علوم تجريبية", match: "موافق للميول 96%" },
              { student: "سارة بن علي", grade: "1 ثانوي جذع مشترك", choice1: "آداب وفلسفة", match: "موافق للميول 91%" },
              { student: "الياس منصوري", grade: "1 ثانوي جذع مشترك", choice1: "تقني رياضي (هندسة)", match: "موافق للميول 88%" },
              { student: "نريمان قاسمي", grade: "3 ثانوي علوم تجريبية", choice1: "العلوم الطبية", match: "توجيه جامعي 95%" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-2xl bg-purple-50/40 hover:bg-purple-50/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
                    🎒
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-[#2e1d68]">
                      {item.student}
                    </span>
                    <span className="text-[11px] text-gray-500 font-bold">
                      {item.grade} • الرغبة 1: <strong className="text-purple-700">{item.choice1}</strong>
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                  {item.match}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Left: مقابلات التوجيه المدرسي وجلسات الأولياء */}
        <div className="bg-white rounded-3xl border border-purple-100 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-700" />
              <h3 className="font-bold text-sm sm:text-base text-[#2e1d68]">
                مقابلات التوجيه المبرمجة
              </h3>
            </div>
            <button
              onClick={() => onNavigate("counseling-sessions")}
              className="text-xs text-purple-600 hover:text-purple-800 font-bold cursor-pointer"
            >
              جدول المواعيد
            </button>
          </div>

          <div className="space-y-3">
            {[
              { student: "أحمد بوعلام وولي أمره", time: "اليوم 10:30", topic: "حسم الاختيار بين الرياضيات والعلوم التجريبية" },
              { student: "أمينة دراوي", time: "اليوم 14:00", topic: "مراجعة نتائج مقياس هولاند واستكشاف شعبة التسيير" },
              { student: "يوسف مرواني", time: "غداً 09:30", topic: "مقابلة بناء المشروع المهني والأكاديمي" },
            ].map((session, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-2xl bg-[#faf7ff] border border-purple-100/60 hover:border-purple-200 transition-colors"
              >
                <div>
                  <span className="block text-xs sm:text-sm font-black text-[#2e1d68]">
                    {session.student}
                  </span>
                  <span className="text-[11px] text-gray-500 font-bold">
                    {session.topic}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-purple-700 bg-purple-100 px-2.5 py-1 rounded-xl shrink-0">
                  {session.time}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
