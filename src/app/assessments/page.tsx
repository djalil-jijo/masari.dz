import React from 'react';
import { Compass, ArrowLeft, Clock, BarChart, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function AssessmentCenter() {
  const tests = [
    {
      id: "holland",
      title: "مقياس هولاند للميول المهنية",
      desc: "اكتشف بيئات العمل التي تناسب شخصيتك ونوع الميول المهنية الغالب عليك.",
      icon: <Compass className="text-primary-600" size={32} />,
      time: "10-15 دقيقة",
      questions: 30,
      color: "bg-primary-50",
      href: "/assessments/holland"
    }
  ];

  return (
    <div className="min-h-screen bg-transparent font-arabic py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-12 glass-morphism p-8 rounded-[2.5rem] border border-white/40 shadow-xl">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-900 font-black hover:text-primary-600 transition-colors mb-6 group">
            <ArrowLeft size={18} className="group-hover:translate-x-1 transition-transform" />
            <span>العودة للرئيسية</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-black text-primary-950 mb-4">مركز المقاييس</h1>
          <p className="text-slate-900 text-lg font-bold">
            مقياس هولاند لمساعدتك على اكتشاف ميولك المهنية وتحديد المسار الأنسب لك.
          </p>
        </div>

        {/* Holland assessment only */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {tests.map((test) => (
            <div key={test.id} className="glass-morphism p-8 border border-white/40 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between rounded-[2.5rem]">
              <div>
                <div className={`w-16 h-16 ${test.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-black/5`}>
                  {test.icon}
                </div>
                <h3 className="text-2xl font-black text-primary-950 mb-4">{test.title}</h3>
                <p className="text-slate-900 text-sm leading-relaxed mb-6 font-bold">
                  {test.desc}
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-6 text-sm font-black text-slate-900">
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>{test.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart size={16} />
                    <span>{test.questions} سؤالاً</span>
                  </div>
                </div>

                <Link
                  href={test.href}
                  className="block w-full text-center py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-2xl transition-colors flex items-center justify-center gap-2"
                >
                  ابدأ مقياس هولاند الآن
                  <ChevronLeft size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Info Card */}
        <div className="max-w-4xl mx-auto mt-12 p-8 bg-primary-600 rounded-3xl text-white relative overflow-hidden shadow-xl shadow-primary-600/20">
          <div className="relative z-10">
            <h4 className="text-xl font-bold mb-3">لماذا مقياس هولاند مهم؟</h4>
            <p className="text-primary-100 leading-relaxed max-w-2xl">
              يساعدك المقياس على فهم ميولك المهنية واكتشاف بيئات العمل والتخصصات التي قد تتوافق مع اهتماماتك.
            </p>
          </div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary-400/20 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
}
