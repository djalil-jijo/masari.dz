"use client";

import React, { useState } from 'react';
import { Search, Filter, MoreHorizontal, User, CheckCircle2, Clock, ArrowLeft, School, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

type CategoryFilter = 'ALL' | 'PUPIL' | 'UNIVERSITY';

interface Beneficiary {
  id: number;
  name: string;
  email: string;
  category: 'PUPIL' | 'UNIVERSITY';
  categoryLabel: string;
  institution: string;
  gradeOrLevel: string;
  status: string;
  topInterest: string;
  lastActive: string;
  avatar: string;
}

const beneficiaries: Beneficiary[] = [
  // 🎒 تلاميذ المدارس
  {
    id: 1,
    name: "أحمد بوعلام",
    email: "ahmed@student.com",
    category: "PUPIL",
    categoryLabel: "تلميذ ثانوي",
    institution: "ثانوية الرياضيات بالقبة",
    gradeOrLevel: "3ث - علوم تجريبية",
    status: "مكتمل",
    topInterest: "بحثي (I) وواقعي (R)",
    lastActive: "منذ ساعتين",
    avatar: "🎒",
  },
  {
    id: 2,
    name: "سارة بن علي",
    email: "sara@student.com",
    category: "PUPIL",
    categoryLabel: "تلميذة ثانوية",
    institution: "ثانوية الأمير عبد القادر",
    gradeOrLevel: "2ث - لغات أجنبية",
    status: "مكتمل",
    topInterest: "اجتماعي (S) وفني (A)",
    lastActive: "منذ 3 ساعات",
    avatar: "🎒",
  },
  {
    id: 3,
    name: "الياس منصوري",
    email: "elias@student.com",
    category: "PUPIL",
    categoryLabel: "تلميذ ثانوي",
    institution: "ثانوية العقيد لطفي",
    gradeOrLevel: "1ث - جذع مشترك علوم",
    status: "قيد التنفيذ",
    topInterest: "تقني (R)",
    lastActive: "منذ 5 ساعات",
    avatar: "🎒",
  },

  // 🎓 طلبة الجامعة والباحثين
  {
    id: 4,
    name: "مروة قادري",
    email: "student@masari.com",
    category: "UNIVERSITY",
    categoryLabel: "طالبة جامعية",
    institution: "جامعة الجزائر 2 - كلية العلوم الاجتماعية",
    gradeOrLevel: "ماستر 2 - علم النفس العيادي",
    status: "مكتمل",
    topInterest: "مكتبة المقاييس للبحث العلمي",
    lastActive: "الآن",
    avatar: "👧",
  },
  {
    id: 5,
    name: "يانيس بوزيد",
    email: "yanis@univ.dz",
    category: "UNIVERSITY",
    categoryLabel: "طالب جامعي",
    institution: "جامعة هواري بومدين للعلوم والتكنولوجيا (USTHB)",
    gradeOrLevel: "ماستر 1 - ذكاء اصطناعي",
    status: "مكتمل",
    topInterest: "مقاييس الكفاءات المهنية",
    lastActive: "أمس",
    avatar: "🎓",
  },
  {
    id: 6,
    name: "نريمان قاسمي",
    email: "narimane@univ.dz",
    category: "UNIVERSITY",
    categoryLabel: "طالبة جامعية",
    institution: "جامعة تيبازة",
    gradeOrLevel: "ليسانس 3 - علوم التربية",
    status: "قيد التنفيذ",
    topInterest: "مذكرة تخرج - مقاييس نفسية",
    lastActive: "منذ يومين",
    avatar: "🎓",
  },
];

interface StudentListProps {
  mode?: 'counselor' | 'specialist' | 'school_specialist';
}

export default function StudentList({ mode = 'counselor' }: StudentListProps = {}) {
  const [filter, setFilter] = useState<CategoryFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const filteredBeneficiaries = beneficiaries.filter((item) => {
    let matchesCategory = true;
    if (mode === 'school_specialist') {
      matchesCategory = item.category === 'PUPIL';
    } else if (mode === 'specialist') {
      matchesCategory = true;
    } else {
      matchesCategory = filter === 'ALL' || item.category === filter;
    }
    const matchesSearch = item.name.includes(searchQuery) || item.institution.includes(searchQuery) || item.gradeOrLevel.includes(searchQuery) || item.email.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in font-arabic">
      
      {/* Header with Title and Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900">
            {mode === 'specialist' && 'إدارة العملاء والمستفيدين'}
            {mode === 'school_specialist' && 'سجل حالات الدعم والمتابعة النفسية المدرسية'}
            {mode === 'counselor' && 'سجل رغبات التوجيه والتلاميذ'}
          </h2>
          <p className="text-slate-500 text-sm font-bold mt-0.5">
            {mode === 'specialist' && 'متابعة سجل العملاء وتطبيق المقاييس النفسية ومواعيد الجلسات العيادية'}
            {mode === 'school_specialist' && 'متابعة الحالات الفردية للتلاميذ، الفحص النفسي، وملاحظات التكيف المدرسي'}
            {mode === 'counselor' && 'متابعة رغبات التوجيه للشعب المدرسية، مقاييس هولاند، وبناء المشروع الأكاديمي'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                mode === 'specialist'
                  ? "البحث باسم العميل أو البريد..."
                  : mode === 'school_specialist'
                  ? "البحث باسم التلميذ أو القسم..."
                  : "البحث بالاسم أو الشعبة..."
              }
              className="pr-10 pl-4 py-2 rounded-xl bg-white border border-gray-200 outline-none focus:border-purple-600 transition-all text-xs sm:text-sm w-64 shadow-xs font-bold text-slate-800"
            />
          </div>
        </div>
      </div>

      {/* Distinction Filter Tabs - Only for Counselor */}
      {mode === 'counselor' && (
        <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
          <button
            onClick={() => setFilter('ALL')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              filter === 'ALL'
                ? 'bg-[#38266f] text-white shadow-sm'
                : 'bg-white hover:bg-gray-100 text-gray-600 border border-gray-200'
            }`}
          >
            كافة المسجلين ({beneficiaries.length})
          </button>

          <button
            onClick={() => setFilter('PUPIL')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              filter === 'PUPIL'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white hover:bg-blue-50 text-blue-800 border border-blue-200'
            }`}
          >
            <span>🎒 تلاميذ المدارس (متوسط / ثانوي)</span>
            <span className="bg-blue-100 text-blue-900 text-[10px] px-1.5 py-0.2 rounded-full">
              {beneficiaries.filter((b) => b.category === 'PUPIL').length}
            </span>
          </button>

          <button
            onClick={() => setFilter('UNIVERSITY')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              filter === 'UNIVERSITY'
                ? 'bg-purple-700 text-white shadow-sm'
                : 'bg-white hover:bg-purple-50 text-purple-800 border border-purple-200'
            }`}
          >
            <span>🎓 طلبة الجامعة والباحثين</span>
            <span className="bg-purple-100 text-purple-900 text-[10px] px-1.5 py-0.2 rounded-full">
              {beneficiaries.filter((b) => b.category === 'UNIVERSITY').length}
            </span>
          </button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-3xl border border-gray-200/80 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-gray-50 text-slate-700 text-xs font-black uppercase tracking-wider border-b border-gray-100">
                {mode === 'school_specialist' ? (
                  <>
                    <th className="px-6 py-4">التلميذ</th>
                    <th className="px-6 py-4">القسم والمستوى</th>
                    <th className="px-6 py-4">مؤشر الحالة والمتابعة</th>
                    <th className="px-6 py-4">حالة المقياس النفسي</th>
                    <th className="px-6 py-4">آخر جلسة استماع</th>
                    <th className="px-6 py-4 text-center">الإجراءات</th>
                  </>
                ) : mode === 'specialist' ? (
                  <>
                    <th className="px-6 py-4">المستفيد</th>
                    <th className="px-6 py-4">حالة المقاييس النفسية</th>
                    <th className="px-6 py-4">آخر جلسة / نشاط</th>
                    <th className="px-6 py-4 text-center">الإجراءات</th>
                  </>
                ) : (
                  <>
                    <th className="px-6 py-4">المستفيد</th>
                    <th className="px-6 py-4">نوع المستفيد والتصنيف</th>
                    <th className="px-6 py-4">المؤسسة / المدرسة</th>
                    <th className="px-6 py-4">المستوى / الشعبة</th>
                    <th className="px-6 py-4">حالة مقاييس التوجيه</th>
                    <th className="px-6 py-4">رغبة التوجيه والميول</th>
                    <th className="px-6 py-4 text-center">الإجراءات</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
              {filteredBeneficiaries.map((b, idx) => (
                <motion.tr 
                  key={b.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className="hover:bg-purple-50/40 transition-colors group"
                >
                  {/* Name */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-gray-100 flex items-center justify-center text-lg">
                        {b.avatar}
                      </div>
                      <div>
                        <div className="font-black text-slate-900">{b.name}</div>
                        <div className="text-[11px] text-slate-500 font-bold" dir="ltr">{b.email}</div>
                      </div>
                    </div>
                  </td>

                  {mode === 'school_specialist' && (
                    <>
                      <td className="px-6 py-4 text-xs font-bold text-[#1e2a5e]">
                        {b.gradeOrLevel}
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-purple-900">
                        {b.id === 1 ? 'متابعة قلق امتحاني وتوتر' : b.id === 2 ? 'صعوبات تكيف مدرسي وانطواء' : 'تشتت انتباه وضعف تركيز'}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          b.status === 'مكتمل'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {b.status === 'مكتمل' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                          {b.status === 'مكتمل' ? 'تم تطبيق المقياس' : 'قيد الملاحظة'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-600">
                        {b.lastActive}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button 
                          onClick={() => { setSelectedBeneficiary(b); setIsViewModalOpen(true); }}
                          className="px-3.5 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-bold transition-all cursor-pointer"
                        >
                          عرض ملف الحالة
                        </button>
                      </td>
                    </>
                  )}

                  {mode === 'specialist' && (
                    <>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          b.status === 'مكتمل'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {b.status === 'مكتمل' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                          {b.status === 'مكتمل' ? 'تم تطبيق المقاييس' : 'قيد التطبيق'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-600">
                        {b.lastActive}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button 
                          onClick={() => { setSelectedBeneficiary(b); setIsViewModalOpen(true); }}
                          className="px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-bold transition-all cursor-pointer"
                        >
                          عرض الملف
                        </button>
                      </td>
                    </>
                  )}

                  {mode === 'counselor' && (
                    <>
                      <td className="px-6 py-4">
                        {b.category === 'PUPIL' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-50 text-blue-700 border border-blue-200">
                            🎒 تلميذ مدرسي
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black bg-purple-50 text-purple-700 border border-purple-200">
                            🎓 طالب جامعي
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-gray-700">
                        {b.institution}
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-[#1e2a5e]">
                        {b.gradeOrLevel}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          b.status === 'مكتمل'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {b.status === 'مكتمل' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                          {b.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-purple-900">
                        {b.topInterest}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button 
                          onClick={() => { setSelectedBeneficiary(b); setIsViewModalOpen(true); }}
                          className="px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-bold transition-all cursor-pointer"
                        >
                          عرض بطاقة التوجيه
                        </button>
                      </td>
                    </>
                  )}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Details */}
      {isViewModalOpen && selectedBeneficiary && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-gray-100 p-6 text-right">
             <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
               <h3 className="text-lg font-black text-slate-900">
                 {mode === 'school_specialist'
                   ? 'ملف المتابعة النفسية للتلميذ'
                   : mode === 'specialist'
                   ? 'الملف العيادي للمستفيد'
                   : (selectedBeneficiary.category === 'PUPIL' ? 'بطاقة التوجيه المدرسي للتلميذ' : 'ملف الطالب الجامعي')}
               </h3>
               <span className="text-2xl">{selectedBeneficiary.avatar}</span>
             </div>

             <div className="p-4 bg-gray-50 rounded-2xl font-bold text-xs space-y-2.5 mb-6 text-gray-700">
               <p><span className="text-gray-400">الاسم:</span> {selectedBeneficiary.name}</p>
               <p><span className="text-gray-400">البريد الإلكتروني:</span> {selectedBeneficiary.email}</p>
               {mode === 'school_specialist' ? (
                 <>
                   <p><span className="text-gray-400">القسم / المستوى:</span> {selectedBeneficiary.gradeOrLevel}</p>
                   <p><span className="text-gray-400">المؤسسة:</span> {selectedBeneficiary.institution}</p>
                   <p><span className="text-gray-400">المقياس النفسي المطبق:</span> مقياس التكيف المدرسي والقلق</p>
                   <p><span className="text-gray-400">حالة المتابعة:</span> {selectedBeneficiary.status === 'مكتمل' ? 'فحص مكتمل - جلسة استماع دورية' : 'قيد الملاحظة والدعم'}</p>
                 </>
               ) : mode === 'specialist' ? (
                 <>
                   <p><span className="text-gray-400">حالة المقاييس النفسية:</span> {selectedBeneficiary.status === 'مكتمل' ? 'مكتملة ومحللة' : 'قيد المتابعة'}</p>
                   <p><span className="text-gray-400">آخر موعد / جلسة:</span> {selectedBeneficiary.lastActive}</p>
                 </>
               ) : (
                 <>
                   <p><span className="text-gray-400">التصنيف:</span> {selectedBeneficiary.categoryLabel}</p>
                   <p><span className="text-gray-400">المؤسسة:</span> {selectedBeneficiary.institution}</p>
                   <p><span className="text-gray-400">المستوى:</span> {selectedBeneficiary.gradeOrLevel}</p>
                   <p><span className="text-gray-400">رغبة التوجيه والميول:</span> {selectedBeneficiary.topInterest}</p>
                 </>
               )}
             </div>

             <button 
               onClick={() => setIsViewModalOpen(false)}
               className="w-full py-2.5 bg-[#38266f] text-white rounded-xl font-bold hover:bg-[#2d1e58] transition-colors shadow-xs text-xs cursor-pointer"
             >
               إغلاق الملف
             </button>
          </div>
        </div>
      )}

    </div>
  );
}
