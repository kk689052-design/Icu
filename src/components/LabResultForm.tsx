import React, { useState } from 'react';
import { LabResult } from '../types';
import { X, FlaskConical, Sparkles } from 'lucide-react';

interface LabResultFormProps {
  onSave: (result: Omit<LabResult, 'id'>) => void;
  onCancel: () => void;
}

interface TestPreset {
  testName: string;
  category: LabResult['category'];
  unit: string;
  normalMin?: number;
  normalMax?: number;
}

const PRESETS: TestPreset[] = [
  { testName: 'pH (غازات الشريان)', category: 'ABG', unit: '', normalMin: 7.35, normalMax: 7.45 },
  { testName: 'pCO2 (ثاني أكسيد الكربون)', category: 'ABG', unit: 'ملم زئبقي', normalMin: 35, normalMax: 45 },
  { testName: 'pO2 (الأكسجين الشرياني)', category: 'ABG', unit: 'ملم زئبقي', normalMin: 80, normalMax: 100 },
  { testName: 'HCO3 (البيكربونات الشريانية)', category: 'ABG', unit: 'mEq/L', normalMin: 22, normalMax: 26 },
  { testName: 'Glucose (السكر بالدم)', category: 'BMP', unit: 'ملغ/ديسيلتر', normalMin: 70, normalMax: 140 },
  { testName: 'Potassium (البوتاسيوم)', category: 'BMP', unit: 'mEq/L', normalMin: 3.5, normalMax: 5.0 },
  { testName: 'Sodium (الصوديوم)', category: 'BMP', unit: 'mEq/L', normalMin: 135, normalMax: 145 },
  { testName: 'Serum Creatinine (الكرياتينين)', category: 'BMP', unit: 'ملغ/ديسيلتر', normalMin: 0.6, normalMax: 1.2 },
  { testName: 'WBC (خلايا الدم البيضاء)', category: 'CBC', unit: 'x10^3/µL', normalMin: 4.5, normalMax: 11.0 },
  { testName: 'Hb (الهيموغلوبين)', category: 'CBC', unit: 'g/dL', normalMin: 13.0, normalMax: 17.5 },
  { testName: 'Platelets (الصفائح الدموية)', category: 'CBC', unit: 'x10^3/µL', normalMin: 150, normalMax: 450 },
  { testName: 'INR (نسبة التخثر الدولية)', category: 'Coagulation', unit: '', normalMin: 0.8, normalMax: 1.2 },
  { testName: 'ALT (إنزيم الكبد)', category: 'LFT', unit: 'U/L', normalMin: 7, normalMax: 56 },
  { testName: 'AST (إنزيم الكبد)', category: 'LFT', unit: 'U/L', normalMin: 10, normalMax: 40 }
];

export default function LabResultForm({ onSave, onCancel }: LabResultFormProps) {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [category, setCategory] = useState<LabResult['category']>('ABG');
  const [testName, setTestName] = useState('');
  const [value, setValue] = useState<number | ''>('');
  const [unit, setUnit] = useState('');
  const [normalMin, setNormalMin] = useState<number | ''>('');
  const [normalMax, setNormalMax] = useState<number | ''>('');
  const [notes, setNotes] = useState('');

  const handleApplyPreset = (preset: TestPreset) => {
    setCategory(preset.category);
    setTestName(preset.testName);
    setUnit(preset.unit);
    setNormalMin(preset.normalMin ?? '');
    setNormalMax(preset.normalMax ?? '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testName.trim() || value === '') {
      alert('يرجى كتابة اسم الفحص والنتيجة العددية المحصلة.');
      return;
    }

    onSave({
      date,
      category,
      testName,
      value: Number(value),
      unit,
      normalMin: normalMin !== '' ? Number(normalMin) : undefined,
      normalMax: normalMax !== '' ? Number(normalMax) : undefined,
      notes: notes.trim() || undefined
    });
  };

  return (
    <div id="lab-result-form" className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden max-w-2xl mx-auto my-4 animate-fade-in" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-cyan-700 text-white p-5 flex justify-between items-center">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-white/10 rounded-lg">
            <FlaskConical className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">تسجيل نتائج تحليل مخبري جديدة</h3>
            <p className="text-cyan-100 text-xs mt-0.5">تسجيل الفحوصات الطبية لمقارنتها آلياً بالنطاقات السليمة</p>
          </div>
        </div>
        <button 
          type="button" 
          onClick={onCancel}
          className="text-white/80 hover:text-white p-1 hover:bg-white/12 rounded-lg transition-all"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="p-5 bg-slate-50 border-b border-slate-100">
        <span className="text-[11px] font-semibold text-slate-500 block mb-2 font-sans">قوالب الفحوصات الجاهزة (Presets):</span>
        <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
          {PRESETS.map((p) => (
            <button
              key={p.testName}
              type="button"
              onClick={() => handleApplyPreset(p)}
              className="px-2.5 py-1 text-[10px] bg-white hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 text-slate-600 border border-slate-200/80 rounded-lg font-medium transition-all"
            >
              {p.testName.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">تاريخ التحليلات <span className="text-red-500">*</span></label>
            <input 
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">فئة المختبر / التصنيف <span className="text-red-500">*</span></label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none font-medium text-slate-700"
            >
              <option value="ABG">غازات الدم الشرياني (ABG)</option>
              <option value="CBC">تعداد الدم الشامل (CBC)</option>
              <option value="BMP">لوحة الكلى والشوارد (BMP/Chem)</option>
              <option value="LFT">وظائف الكبد الحيوية (LFT)</option>
              <option value="Coagulation">عوامل وسيولة التخثر (Coag)</option>
              <option value="Other">تصنيفات وتحاليل كيميائية أخرى</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">اسم الفحص المخبري بالإنجليزية أو العربية <span className="text-red-500">*</span></label>
            <input 
              type="text"
              value={testName}
              onChange={(e) => setTestName(e.target.value)}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none"
              placeholder="مثال: pH غازات الدم، Serum Potassium، الهيموغلوبين"
              id="test-name-input"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">النتيجة الحالية المحققة <span className="text-red-500">*</span></label>
            <input 
              type="number"
              step="any"
              value={value}
              onChange={(e) => setValue(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none font-mono"
              placeholder="الرقم العددي (مثال: 7.32 أو 4.2)"
              id="test-val-input"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">وحدة القياس المخبرية</label>
            <input 
              type="text"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none"
              placeholder="مثال: mEq/L، g/dL، ملم زئبقي"
              id="test-unit-input"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">الحد الأدنى الطبيعي (Min Ref)</label>
            <input 
              type="number"
              step="any"
              value={normalMin}
              onChange={(e) => setNormalMin(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none font-mono"
              placeholder="مثال: 3.5"
              id="test-min-input"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">الحد الأقصى الطبيعي (Max Ref)</label>
            <input 
              type="number"
              step="any"
              value={normalMax}
              onChange={(e) => setNormalMax(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none font-mono"
              placeholder="مثال: 5.0"
              id="test-max-input"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">ملاحظات الفحص، الأهمية السريرية</label>
          <input 
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none"
            placeholder="مثال: انخفاض متوقع بسبب الإنسولين الوريدي، أو ارتفاع يستلزم مراجعة الطبيب"
            id="test-notes-input"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-medium text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors shadow flex items-center gap-1.5"
          >
            <Sparkles className="h-3.5 w-3.5" />
            حفظ الفحص والنتيجة
          </button>
        </div>
      </form>
    </div>
  );
}
