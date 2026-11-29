"use client";

import React from 'react';
import { Compass, BarChart2, Calendar, Brain, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TestResults({
  userHolland,
  mode = 'professional',
}: {
  userHolland: string[];
  mode?: 'professional' | 'psychological';
}) {
  const isPsychological = mode === 'psychological';

  const items = isPsychological
    ? [
        {
          title: "مقياس تقدير الذات",
          icon: <Heart size={24} className="text-primary-600" />,
          score: "82%",
          desc: "يقيس مستوى الثقة بالنفس وتقدير الذات في الجوانب الشخصية والأكاديمية.",
          date: "2026-04-03",
          status: "مكتمل",
        },
        {
          title: "مقياس التوافق النفسي",
          icon: <Brain size={24} className="text-primary-600" />,
          score: "--",
          desc: "يقيس مستوى الاتزان الانفعالي والقدرة على التكيف مع الضغوط اليومية.",
          date: "2026-04-03",
          status: "قيد التنفيذ",
        },
      ]
    : [
        {
          title: "مقياس هولاند للميول",
          icon: <Compass size={24} className="text-primary-600" />,
          score: userHolland.join("-"),
          desc: "يعرض هذا المقياس نمط ميولك المهنية لمساعدتك على استكشاف المسارات المناسبة.",
          date: "2026-04-03",
          status: "مكتمل",
        },
      ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <h2 className="text-3xl font-bold text-primary-950 mb-2">
            {isPsychological ? 'نتائج المقاييس النفسية' : 'نتيجة مقياس هولاند'}
          </h2>
          <p className="text-slate-700 font-medium">
            {isPsychological ? 'ملخص نتائج المقاييس النفسية المطبقة' : 'ملخص نتيجة مقياس الميول المهنية'}
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl font-bold text-sm hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 active:scale-95">
          <BarChart2 size={18} />
          <span className="whitespace-nowrap">تحميل التقرير</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-3xl glass-morphism border border-white/40 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between h-full"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                    item.status === 'مكتمل'
                      ? 'bg-green-100 text-green-600'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {item.status}
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary-950 mb-2">{item.title}</h3>
              <p className="text-slate-700 text-sm leading-relaxed mb-6 font-medium">{item.desc}</p>
            </div>

            <div className="pt-6 border-t border-indigo-100/10 flex items-center justify-between mt-auto">
              <div>
                <span className="text-xs text-slate-600 font-bold block mb-1">النتيجة:</span>
                <span className="text-lg font-bold text-primary-600">{item.score || "--"}</span>
              </div>
              <div className="text-left">
                <span className="text-xs text-slate-600 font-bold block mb-1">التاريخ:</span>
                <div className="flex items-center gap-1 text-primary-950 text-xs font-bold">
                  <Calendar size={12} className="text-primary-600" />
                  {item.date}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
