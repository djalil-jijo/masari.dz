"use client";

import React from "react";
import {
  Brain,
  Users,
  Activity,
  Heart,
  Calendar,
  FileText,
  ShieldCheck,
  Smile,
  AlertCircle,
  Clock,
  ChevronLeft,
  BookOpen,
  Award,
  Video,
  UserCheck,
  ClipboardList,
} from "lucide-react";

interface SchoolSpecialistHomeProps {
  onNavigate: (tab: string) => void;
  specialistName?: string;
}

export default function SchoolSpecialistHome({
  onNavigate,
  specialistName = "د. خولة بلعيد",
}: SchoolSpecialistHomeProps) {
  return (
    <div dir="rtl" className="space-y-6 p-4 md:p-6 w-full max-w-7xl mx-auto font-arabic">

      {/* ── 1. Hero Banner: وحدة الصحة النفسية المدرسية ومرافقة التلاميذ ── */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#e9dbff] via-[#f1e8ff] to-[#f8f4ff] border border-purple-200/50 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between shadow-sm">
        
        {/* Decorative brain / wellness badge */}
        <div className="absolute top-4 right-4 text-purple-400 font-bold text-2xl select-none">🧠</div>
        <div className="absolute bottom-4 right-24 text-purple-300 font-bold text-sm select-none">♥</div>

        {/* Text Section (Right in RTL) */}
        <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-right gap-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100/90 border border-purple-200 text-purple-900 text-xs font-bold mb-1">
            <Brain size={14} className="text-purple-700" />
            <span>وحدة الصحة النفسية المدرسية ورعاية التلاميذ (UDS)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#2e1d68] leading-tight">
            مرحباً بك، {specialistName}
          </h1>
          <h2 className="text-lg sm:text-xl font-black text-[#512c8e]">
            أخصائية نفسية في الصحة المدرسية
          </h2>
          <p className="text-[#513689] text-sm sm:text-base font-bold leading-relaxed mt-1">
            فضاء متخصص للفحص والتشخيص النفسي، دراسة الحالات المدرسية،
            <br className="hidden sm:inline" />
            وتطبيق المقاييس النفسية المكيّفة لضمان تكيف انفعالي وسلوكي سليم للتلاميذ.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-3">
            <button
              onClick={() => onNavigate("psych-scales")}
              className="inline-flex items-center gap-2 bg-[#3f2079] hover:bg-[#2e155c] text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              <Heart size={16} />
              <span>بنك المقاييس النفسية المدرسية</span>
            </button>
            <button
              onClick={() => onNavigate("cases")}
              className="inline-flex items-center gap-2 bg-white hover:bg-purple-50 text-[#38266f] border border-purple-200 text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <Users size={16} />
              <span>سجل الحالات والمتابعة</span>
            </button>
          </div>
        </div>

        {/* Therapy & Clinic Room Illustration */}
        <div className="relative z-10 mt-6 md:mt-0 flex-shrink-0 flex items-center justify-center">
          <div className="relative w-64 sm:w-72 h-44 flex items-end justify-center">
            
            {/* Listening & Support Notepad */}
            <div className="absolute top-2 left-2 w-22 h-30 bg-white rounded-2xl border-2 border-purple-300 shadow-xl p-2.5 flex flex-col justify-between transform -rotate-3">
              <div className="flex items-center justify-between border-b border-purple-100 pb-1">
                <span className="text-[10px] font-black text-purple-900">ملف المتابعة</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              </div>
              <div className="space-y-1 text-[9px] font-bold text-gray-700">
                <p>• مقياس القلق: متوسط</p>
                <p>• التكيف المدرسي: 82%</p>
                <p>• جلسة دعم أسبوعية</p>
              </div>
              <div className="w-full py-0.5 bg-emerald-50 rounded text-center text-[9px] font-bold text-emerald-700">
                حالة في تحسن مستمر ✓
              </div>
            </div>

            {/* Armchair & Plant */}
            <div className="relative z-10 mr-4 flex flex-col items-center">
              <div className="w-18 h-18 bg-[#634898] rounded-2xl relative shadow-md flex items-center justify-center text-white text-2xl">
                🛋️
              </div>
            </div>

            {/* Student listener avatar */}
            <div className="relative z-20 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-[#fcd5b8] border-2 border-purple-300 shadow-sm flex items-center justify-center text-xl">
                👧
              </div>
              <div className="w-14 h-12 bg-[#8c67c7] rounded-t-xl mt-0.5 shadow-sm"></div>
            </div>

            <div className="absolute bottom-0 w-full h-1 bg-purple-200/80 rounded-full"></div>
          </div>
        </div>

      </div>

      {/* ── 2. Key Metrics for School Mental Health Specialist ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "حالات المتابعة النشطة",
            value: "38",
            sub: "تلميذ يحظى برعاية فردية",
            color: "bg-purple-600",
            icon: Users,
            trend: "متابعة مستمرة",
          },
          {
            label: "المقاييس النفسية المطبقة",
            value: "76",
            sub: "مقياس تشخيصي ومكيّف",
            color: "bg-blue-600",
            icon: Brain,
            trend: "+8 هذا الأسبوع",
          },
          {
            label: "جلسات الاستماع والدعم",
            value: "42",
            sub: "جلسة إكلينيكية مدرسية",
            color: "bg-amber-500",
            icon: Calendar,
            trend: "5 اليوم",
          },
          {
            label: "مؤشر التكيف المدرسي",
            value: "89%",
            sub: "نسبة التحسن في السلوك والاندماج",
            color: "bg-emerald-500",
            icon: Smile,
            trend: "تحسن إيجابي",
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
          { label: "سجل حالات الدعم النفسي", icon: Users, tab: "cases" },
          { label: "بنك المقاييس النفسية المدرسية", icon: Brain, tab: "psych-scales" },
          { label: "جدول جلسات الاستماع والمقابلة", icon: Calendar, tab: "listening-sessions" },
          { label: "الملفات والتقارير النفسية (سرية)", icon: FileText, tab: "psych-files" },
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

      {/* ── 4. بنك المقاييس النفسية المدرسية ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-purple-700" />
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#2e1d68]">
                بنك المقاييس النفسية في الوسط المدرسي
              </h2>
              <p className="text-xs text-gray-500 font-bold">
                أدوات ومقاييس مقننة ومكيّفة للتشخيص النفسي ومتابعة التوافق والانفعال لدى المتمدرسين
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate("psych-scales")}
            className="text-xs sm:text-sm text-purple-700 hover:text-purple-900 font-bold flex items-center gap-1 cursor-pointer"
          >
            <span>عرض بنك المقاييس</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Psychological Scales Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Box 1: مقاييس التكيف والانفعال المدرسي */}
          <div className="bg-white rounded-3xl border border-purple-100 overflow-hidden shadow-xs">
            <div className="bg-[#38266f] px-5 py-3.5 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <Smile className="w-5 h-5 text-purple-300" />
                <h3 className="font-bold text-sm sm:text-base">مقاييس التكيف والانفعال المدرسي</h3>
              </div>
              <span className="text-xs font-bold text-purple-200">الصحة الانفعالية</span>
            </div>

            <div className="p-4">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { title: "مقياس التكيف المدرسي", sub: "الاندماج والعلاقات بالثانوية", badge: "تكيف" },
                  { title: "مقياس القلق الامتحاني", sub: "الخوف والتوتر من الامتحانات", badge: "انفعالي" },
                  { title: "مقياس تقدير الذات", sub: "الصورة الإيجابية لدى المراهق", badge: "شخصية" },
                ].map((scale, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#faf7ff] border border-purple-100 flex flex-col items-center justify-between text-center min-h-[140px] hover:shadow-xs transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 mb-2 font-bold text-lg">
                      🧠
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

          {/* Box 2: الفحص السلوكي وصعوبات التعلم */}
          <div className="bg-white rounded-3xl border border-purple-100 overflow-hidden shadow-xs">
            <div className="bg-[#264b6e] px-5 py-3.5 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-teal-300" />
                <h3 className="font-bold text-sm sm:text-base">الفحص السلوكي ومرافقة الصعوبات</h3>
              </div>
              <span className="text-xs font-bold text-teal-200">دعم تربوي وعيادي</span>
            </div>

            <div className="p-4">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { title: "مقياس تشتت الانتباه", sub: "مؤشرات التركيز وصعوبات التعلم", badge: "نمائي" },
                  { title: "مقياس السلوك التوافقي", sub: "الانضباط والتفاعل الصفي", badge: "سلوكي" },
                  { title: "استمارة المقابلة الإكلينيكية", sub: "دليل الملاحظة ودراسة الحالة", badge: "تشخيص" },
                ].map((scale, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#f7fcfe] border border-blue-100 flex flex-col items-center justify-between text-center min-h-[140px] hover:shadow-xs transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 mb-2 font-bold text-lg">
                      📋
                    </div>
                    <h4 className="text-xs sm:text-sm font-black text-[#103252] leading-tight">
                      {scale.title}
                    </h4>
                    <span className="text-[10px] text-gray-500 font-bold mt-1">
                      {scale.sub}
                    </span>
                    <span className="mt-2 text-[10px] font-black text-blue-800 bg-blue-100 px-2.5 py-0.5 rounded-full">
                      {scale.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── 5. الحالات المتابعة وجلسات الاستماع النفسي ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        
        {/* Right: حالات المتابعة النفسية النشطة */}
        <div className="bg-white rounded-3xl border border-purple-100 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-700" />
              <h3 className="font-bold text-sm sm:text-base text-[#2e1d68]">
                سجل المتابعة النفسية النشطة
              </h3>
            </div>
            <button
              onClick={() => onNavigate("cases")}
              className="text-xs text-purple-600 hover:text-purple-800 font-bold cursor-pointer"
            >
              عرض السجل
            </button>
          </div>

          <div className="space-y-3">
            {[
              { student: "سارة بن علي", caseType: "قلق امتحاني وضغط دراسي", status: "جلسة متابعة أسبوعية", progress: "تحسن 85%" },
              { student: "يانيس بوزيد", caseType: "صعوبات تكيف واندماج صفي", status: "استكمال مقياس التكيف", progress: "قيد الملاحظة" },
              { student: "مروان حداد", caseType: "تشتت الانتباه وضعف التركيز", status: "إعداد خطة دعم سلوكي", progress: "جلسة ثالثة" },
              { student: "إيمان شريف", caseType: "تدني تقدير الذات والانعزال", status: "متابعة انفعالية فردية", progress: "تحسن ملحوظ" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-2xl bg-purple-50/40 hover:bg-purple-50/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
                    👧
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-[#2e1d68]">
                      {item.student}
                    </span>
                    <span className="text-[11px] text-gray-500 font-bold">
                      {item.caseType} • <span className="text-purple-700">{item.status}</span>
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                  {item.progress}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Left: مواعيد جلسات الاستماع والدعم النفسي */}
        <div className="bg-white rounded-3xl border border-purple-100 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-700" />
              <h3 className="font-bold text-sm sm:text-base text-[#2e1d68]">
                جلسات الاستماع والدعم الفردي
              </h3>
            </div>
            <button
              onClick={() => onNavigate("listening-sessions")}
              className="text-xs text-purple-600 hover:text-purple-800 font-bold cursor-pointer"
            >
              المواعيد
            </button>
          </div>

          <div className="space-y-3">
            {[
              { student: "سارة بن علي", time: "اليوم 11:00", note: "جلسة استرخاء وتفريغ انفعالي للقلق الامتحاني" },
              { student: "يانيس بوزيد", time: "اليوم 13:30", note: "مناقشة نتائج مقياس التكيف المدرسي وخطة المرافقة" },
              { student: "مروان حداد", time: "غداً 10:00", note: "جلسة تنظيم عادات الدراسة وإدارة التشتت" },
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
                    {session.note}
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
