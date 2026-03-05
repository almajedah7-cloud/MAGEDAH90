/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Users, 
  ShieldCheck, 
  Briefcase, 
  ChevronLeft, 
  Save, 
  FileText, 
  BarChart3,
  CheckCircle2,
  AlertCircle,
  Download
} from 'lucide-react';

// --- Types ---

type Role = 'teacher' | 'admin' | 'vice_principal' | 'principal' | null;

interface EvaluationItem {
  id: number;
  label: string;
  indicator?: string;
  weight: number;
  achieved?: number | string;
  percentage?: string | number;
  evidence?: string;
}

// --- Constants & Data ---

const TEACHER_ITEMS: EvaluationItem[] = [
  { id: 1, label: "اداء الواجبات الوظيفية", weight: 0.1 },
  { id: 2, label: "التفاعل مع المجتمع المحلي", weight: 0.1 },
  { id: 3, label: "التفاعل مع أولياء الأمور", weight: 0.1 },
  { id: 4, label: "التنوع في استراتيجيات التدريس", weight: 0.1 },
  { id: 5, label: "تحسين نتائج المتعلمين", weight: 0.1 },
  { id: 6, label: "إعداد وتنفيذ خطة التعلم", weight: 0.1 },
  { id: 7, label: "توظيف تقنيات ووسائل التعلم", weight: 0.1 },
  { id: 8, label: "تهيئة البيئة التعليمية", weight: 0.05 },
  { id: 9, label: "الإدارة الصفية", weight: 0.05 },
  { id: 10, label: "تحليل نتائج المتعلمين وتشخيص مستوياتهم", weight: 0.1 },
];

const ADMIN_ITEMS: EvaluationItem[] = [
  { id: 1, label: "الانضباط الوظيفي", indicator: "الالتزام بالدوام", weight: 5 },
  { id: 2, label: "تنظيم الملفات", indicator: "أرشفة إلكترونية", weight: 5 },
  { id: 3, label: "خدمة المستفيدين", indicator: "سرعة الإنجاز", weight: 5 },
  { id: 4, label: "الدعم الإداري", indicator: "دعم المعلمات", weight: 5 },
  { id: 5, label: "التطوير", indicator: "دورات إدارية", weight: 5 },
];

const VICE_PRINCIPAL_ITEMS: EvaluationItem[] = [
  { id: 1, label: "متابعة الانضباط", indicator: "ضبط السلوك المدرسي", weight: 5 },
  { id: 2, label: "الإشراف الأكاديمي", indicator: "متابعة التحصيل", weight: 5 },
  { id: 3, label: "الخطط التشغيلية", indicator: "تنفيذ الخطة", weight: 5 },
  { id: 4, label: "إدارة الأزمات", indicator: "سرعة المعالجة", weight: 5 },
  { id: 5, label: "التقارير", indicator: "رفع تقارير دقيقة", weight: 5 },
];

const PRINCIPAL_ITEMS: EvaluationItem[] = [
  { id: 1, label: "القيادة المدرسية", indicator: "وضوح الرؤية", weight: 5 },
  { id: 2, label: "الإشراف التربوي", indicator: "متابعة الأداء", weight: 5 },
  { id: 3, label: "الشراكة المجتمعية", indicator: "تفعيل أولياء الأمور", weight: 5 },
  { id: 4, label: "التحول الرقمي", indicator: "تطبيق أدوات تقنية", weight: 5 },
];

// --- Components ---

export default function App() {
  const [role, setRole] = useState<Role>(null);
  const [items, setItems] = useState<EvaluationItem[]>([]);
  const [basicData, setBasicData] = useState({
    name: '',
    id: '',
    department: '',
    year: '2025-2026'
  });

  const handleRoleSelect = (selectedRole: Role) => {
    setRole(selectedRole);
    switch (selectedRole) {
      case 'teacher': setItems(TEACHER_ITEMS.map(i => ({ ...i, achieved: '', evidence: '' }))); break;
      case 'admin': setItems(ADMIN_ITEMS.map(i => ({ ...i, achieved: '', evidence: '' }))); break;
      case 'vice_principal': setItems(VICE_PRINCIPAL_ITEMS.map(i => ({ ...i, achieved: '', evidence: '' }))); break;
      case 'principal': setItems(PRINCIPAL_ITEMS.map(i => ({ ...i, achieved: '', evidence: '' }))); break;
      default: setItems([]);
    }
  };

  const updateItem = (id: number, field: keyof EvaluationItem, value: any) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const totalScore = useMemo(() => {
    return items.reduce((acc, item) => {
      const val = parseFloat(item.achieved?.toString() || '0');
      return acc + (isNaN(val) ? 0 : val);
    }, 0);
  }, [items]);

  const maxScore = useMemo(() => {
    return items.reduce((acc, item) => acc + item.weight, 0);
  }, [items]);

  const percentage = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;

  return (
    <div className="min-h-screen bg-yellow-50 text-[#1A1A1A] font-sans selection:bg-purple-100">
      {/* Header */}
      <header className="bg-white border-b border-purple-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center text-purple-200 shadow-lg shadow-purple-200">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight text-purple-900">نظام تقييم الأداء</h1>
              <p className="text-xs text-purple-400 font-medium">وزارة التعليم - المملكة العربية السعودية</p>
            </div>
          </div>
          
          {role && (
            <button 
              onClick={() => setRole(null)}
              className="flex items-center gap-2 text-sm font-medium text-purple-600 hover:text-purple-900 transition-colors bg-purple-50 px-3 py-1.5 rounded-lg"
            >
              <ChevronLeft size={18} className="rotate-180" />
              تغيير الدور
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {!role ? (
            <motion.div 
              key="role-selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
            >
              <RoleCard 
                title="المعلمات" 
                icon={<Users className="text-purple-400" size={32} />} 
                description="تقييم الأداء التعليمي والتربوي"
                onClick={() => handleRoleSelect('teacher')}
                colorClass="purple"
              />
              <RoleCard 
                title="الإداريات" 
                icon={<Briefcase className="text-purple-400" size={32} />} 
                description="تقييم الانضباط والدعم الإداري"
                onClick={() => handleRoleSelect('admin')}
                colorClass="violet"
              />
              <RoleCard 
                title="الوكيلات" 
                icon={<ShieldCheck className="text-purple-400" size={32} />} 
                description="تقييم الإشراف والخطط التشغيلية"
                onClick={() => handleRoleSelect('vice_principal')}
                colorClass="indigo"
              />
              <RoleCard 
                title="المديرة" 
                icon={<User className="text-purple-400" size={32} />} 
                description="تقييم القيادة المدرسية والتحول الرقمي"
                onClick={() => handleRoleSelect('principal')}
                colorClass="fuchsia"
              />
            </motion.div>
          ) : (
            <motion.div 
              key="evaluation-form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              {/* Basic Info Section */}
              <section className="bg-gradient-to-br from-zinc-50 to-zinc-200 rounded-2xl p-6 shadow-sm border border-purple-100">
                <div className="flex items-center gap-2 mb-6 border-b border-purple-50 pb-4">
                  <FileText className="text-purple-400" size={20} />
                  <h2 className="font-bold text-lg text-purple-900">البيانات الأساسية</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <InputField 
                    label="الاسم الكامل" 
                    value={basicData.name} 
                    onChange={(v) => setBasicData(prev => ({ ...prev, name: v }))} 
                    placeholder="أدخل الاسم..."
                  />
                  <InputField 
                    label="الرقم الوظيفي" 
                    value={basicData.id} 
                    onChange={(v) => setBasicData(prev => ({ ...prev, id: v }))} 
                    placeholder="000000"
                  />
                  <InputField 
                    label="القسم / التخصص" 
                    value={basicData.department} 
                    onChange={(v) => setBasicData(prev => ({ ...prev, department: v }))} 
                    placeholder="مثلاً: الرياضيات"
                  />
                  <InputField 
                    label="العام الدراسي" 
                    value={basicData.year} 
                    onChange={(v) => setBasicData(prev => ({ ...prev, year: v }))} 
                    disabled
                  />
                </div>
              </section>

              {/* Evaluation Table */}
              <section className="bg-gradient-to-br from-zinc-50 to-zinc-200 rounded-2xl shadow-sm border border-purple-100 overflow-hidden">
                <div className="p-6 border-b border-purple-50 flex items-center justify-between bg-purple-50/30">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="text-purple-400" size={20} />
                    <h2 className="font-bold text-lg text-purple-900">بنود التقييم</h2>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-left">
                      <span className="text-xs text-purple-400 block uppercase tracking-wider font-bold">إجمالي الدرجة</span>
                      <span className="text-xl font-black text-purple-600">{totalScore.toFixed(2)} / {maxScore}</span>
                    </div>
                    <div className="w-px h-10 bg-purple-100"></div>
                    <div className="text-left">
                      <span className="text-xs text-purple-400 block uppercase tracking-wider font-bold">النسبة المئوية</span>
                      <span className="text-xl font-black text-violet-600">{percentage.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-right border-collapse">
                    <thead>
                      <tr className="bg-purple-50/50 text-purple-500 text-xs font-bold uppercase tracking-wider">
                        <th className="px-6 py-4 border-b border-purple-100 w-16">#</th>
                        <th className="px-6 py-4 border-b border-purple-100">بند الأداء</th>
                        {role !== 'teacher' && <th className="px-6 py-4 border-b border-purple-100">المؤشر</th>}
                        <th className="px-6 py-4 border-b border-purple-100 w-32 text-center">الدرجة المستحقة</th>
                        <th className="px-6 py-4 border-b border-purple-100 w-32 text-center">الدرجة المحققة</th>
                        <th className="px-6 py-4 border-b border-purple-100">رابط الشاهد</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-50">
                      {items.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-purple-50/30 transition-colors group">
                          <td className="px-6 py-4 text-purple-300 font-mono text-sm">{idx + 1}</td>
                          <td className="px-6 py-4 font-medium text-purple-900">{item.label}</td>
                          {role !== 'teacher' && <td className="px-6 py-4 text-purple-400 text-sm italic">{item.indicator}</td>}
                          <td className="px-6 py-4 text-center font-bold text-purple-600 bg-purple-50/20">{item.weight}</td>
                          <td className="px-6 py-4">
                            <input 
                              type="number" 
                              step="0.01"
                              max={item.weight}
                              min="0"
                              value={item.achieved}
                              onChange={(e) => updateItem(item.id, 'achieved', e.target.value)}
                              className="w-full text-center bg-zinc-50/50 border border-purple-200 rounded-lg py-2 focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none transition-all font-bold text-purple-600"
                            />
                          </td>
                          <td className="px-6 py-4">
                            <div className="relative">
                              <input 
                                type="url" 
                                value={item.evidence}
                                onChange={(e) => updateItem(item.id, 'evidence', e.target.value)}
                                placeholder="https://..."
                                className="w-full bg-purple-50/50 border border-purple-100 rounded-lg py-2 px-3 text-sm focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none transition-all placeholder:text-purple-200"
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-6 bg-purple-50/30 border-t border-purple-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-purple-400">
                      <AlertCircle size={16} className="text-purple-400" />
                      <span>يرجى التأكد من إرفاق الشواهد لكل بند</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 bg-white border border-purple-200 text-purple-700 px-6 py-2.5 rounded-xl font-bold hover:bg-purple-50 transition-all active:scale-95">
                      <Download size={18} className="text-purple-400" />
                      تصدير PDF
                    </button>
                    <button className="flex items-center gap-2 bg-purple-600 text-white px-8 py-2.5 rounded-xl font-bold hover:bg-purple-700 shadow-lg shadow-purple-200 transition-all active:scale-95">
                      <Save size={18} className="text-purple-200" />
                      حفظ التقييم
                    </button>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-auto py-8 text-center border-t border-purple-50 bg-white">
        <div className="flex flex-col items-center gap-2">
          <p className="text-purple-900 font-bold text-lg">تصميم أ.ماجدة الزهراني</p>
          <p className="text-purple-300 text-xs">© {new Date().getFullYear()} نظام تقييم الأداء المدرسي الذكي</p>
        </div>
      </footer>
    </div>
  );
}

// --- Sub-components ---

function RoleCard({ title, icon, description, onClick, colorClass }: { title: string, icon: React.ReactNode, description: string, onClick: () => void, colorClass: string }) {
  return (
    <button 
      onClick={onClick}
      className={`bg-gradient-to-br from-zinc-50 to-zinc-200 p-8 rounded-3xl border border-purple-100 shadow-sm hover:shadow-xl hover:border-purple-500/30 transition-all group text-right flex flex-col items-start gap-4 active:scale-95`}
    >
      <div className={`p-4 bg-purple-50 rounded-2xl group-hover:bg-purple-100 transition-colors`}>
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold text-purple-900 mb-1">{title}</h3>
        <p className="text-sm text-purple-400 leading-relaxed">{description}</p>
      </div>
      <div className="mt-4 w-full flex justify-end">
        <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-all">
          <ChevronLeft size={20} />
        </div>
      </div>
    </button>
  );
}

function InputField({ label, value, onChange, placeholder, disabled = false }: { label: string, value: string, onChange?: (v: string) => void, placeholder?: string, disabled?: boolean }) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold text-purple-400 uppercase tracking-wider block px-1">{label}</label>
      <input 
        type="text" 
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full bg-purple-50/50 border border-purple-100 rounded-xl py-3 px-4 outline-none transition-all ${disabled ? 'opacity-60 cursor-not-allowed' : 'focus:bg-white focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500'}`}
      />
    </div>
  );
}
